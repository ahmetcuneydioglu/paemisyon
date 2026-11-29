import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { AppEventsService } from '../notifications/app-events.service';
import { PrismaService } from '../../infra/prisma/prisma.service';
import type { AuthenticatedUser } from '../auth/auth.types';
import { UserSyncService } from '../auth/user-sync.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { AppleRevokeService, type AppleRevokeResult } from './apple-revoke.service';
import { uygunsuzAd } from '../../common/uygunsuz-ad';
import { DuelEngineService } from '../duel/duel-engine.service';

/**
 * Kullanıcı işlemleri: onboarding tamamlama + KVKK hesap silme (Doc 11, Doc 13 S7).
 */
@Injectable()
export class UsersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly userSync: UserSyncService,
    private readonly events: AppEventsService,
    private readonly appleRevoke: AppleRevokeService,
    private readonly duelEngine: DuelEngineService,
  ) {}

  private readonly logger = new Logger(UsersService.name);

  private async moduleOf(userId: string): Promise<string | null> {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { preferredModuleId: true },
    });
    return u?.preferredModuleId ?? null;
  }

  /**
   * Hedef sınav değişti: düellonun eski sınava bağlı bekleyenleri (kuyruk, davet, lobi) kapanır.
   * Profil kaydını ASLA düşürmez — temizlik aksarsa kabul ve eşleşme anındaki sınav denetimi
   * yine de farklı sınavdan iki adayı eşleştirmez.
   */
  private async sinavDegisti(userId: string, onceki: string | null, yeni: string): Promise<void> {
    if (onceki === yeni) return;
    try {
      await this.duelEngine.onModuleChanged(userId);
    } catch (err) {
      this.logger.warn(
        `Sınav değişimi düello temizliği: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  /** Onboarding (Doc 24 Gün 0 — 3 soru): sınav + tarih + günlük hedef; idempotent. */
  async completeOnboarding(
    userId: string,
    dto: {
      moduleId: string;
      targetExamDate?: string | null;
      dailyGoal?: number;
      dailyMinutes?: number;
    },
  ) {
    const module = await this.prisma.examType.findFirst({
      where: { id: dto.moduleId, isActive: true },
    });
    if (!module) throw new BadRequestException('Geçersiz modül.');
    const oncekiModul = await this.moduleOf(userId);

    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        preferredModuleId: dto.moduleId,
        onboardingCompletedAt: new Date(), // tekrar çağrılırsa tarih tazelenir, sorun değil
        dailyGoal: dto.dailyGoal,
        dailyMinutes: dto.dailyMinutes,
        targetExamDate:
          dto.targetExamDate === undefined
            ? undefined
            : dto.targetExamDate === null
              ? null
              : new Date(`${dto.targetExamDate}T00:00:00.000Z`),
      },
      select: { preferredModuleId: true, onboardingCompletedAt: true },
    });
    await this.sinavDegisti(userId, oncekiModul, dto.moduleId);
    void this.events.emit('onboarding_completed', userId, {
      payload: { moduleId: dto.moduleId, dailyGoal: dto.dailyGoal ?? null },
    });
    return {
      onboardingCompleted: true,
      preferredModuleId: user.preferredModuleId,
      preferredModuleName: module.name,
    };
  }

  /** Profil/çalışma tercihleri — hedef sınav değişikliği aktif katalogla doğrulanır. */
  async updateProfile(userId: string, dto: UpdateProfileDto) {
    if (dto.preferredModuleId !== undefined) {
      const module = await this.prisma.examType.findFirst({
        where: { id: dto.preferredModuleId, isActive: true },
        select: { id: true },
      });
      if (!module) throw new BadRequestException('Geçersiz hedef sınav.');
    }
    // Görünen ad sıralamada ve düelloda başkalarına gösterilir (Doc 59 §13).
    if (dto.displayName !== undefined && uygunsuzAd(dto.displayName))
      throw new BadRequestException('Bu ad kullanılamıyor. Başka bir ad dene.');
    const oncekiModul = dto.preferredModuleId !== undefined ? await this.moduleOf(userId) : null;

    const updated = await this.prisma.user.update({
      where: { id: userId },
      data: {
        displayName: dto.displayName?.trim(),
        avatarUrl: dto.avatarUrl,
        preferredModuleId: dto.preferredModuleId,
        dailyGoal: dto.dailyGoal,
        dailyMinutes: dto.dailyMinutes,
        targetExamDate:
          dto.targetExamDate === undefined
            ? undefined
            : dto.targetExamDate === null
              ? null
              : new Date(`${dto.targetExamDate}T00:00:00.000Z`),
      },
      include: { preferredModule: { select: { id: true, name: true } } },
    });
    if (dto.preferredModuleId !== undefined) {
      await this.sinavDegisti(userId, oncekiModul, dto.preferredModuleId);
    }
    return {
      id: updated.id,
      displayName: updated.displayName,
      avatarUrl: updated.avatarUrl,
      preferredModule: updated.preferredModule,
      dailyGoal: updated.dailyGoal,
      dailyMinutes: updated.dailyMinutes,
      targetExamDate: updated.targetExamDate?.toISOString().slice(0, 10) ?? null,
    };
  }

  /**
   * KVKK hesap silme (Doc 9 §5, App Store zorunluluğu).
   * - PII ANONİMLEŞTİRİLİR (e-posta/isim/avatar), satır silinmez → istatistik
   *   bütünlüğü ve abonelik/denetim kayıtları bozulmaz.
   * - Supabase Auth kullanıcısı SİLİNİR (service_role varsa) → tekrar giriş imkânsız.
   * - status=deleted → guard bir daha içeri almaz (anahtar yoksa bile güvenli).
   */
  async deleteAccount(user: AuthenticatedUser, appleAuthorizationCode?: string) {
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        email: `deleted-${user.id}@deleted.paemisyon.local`,
        displayName: 'Silinmiş Kullanıcı',
        avatarUrl: null,
        status: 'deleted',
        deletedAt: new Date(),
        preferredModuleId: null,
      },
    });
    // Haftalık plan cron'u silinmiş hesabı dolaşmasın (F8-A P-D).
    await this.prisma.studyPlan.updateMany({
      where: { userId: user.id, status: 'active' },
      data: { status: 'archived' },
    });
    // Cihaz-dışı erişim kalmasın: entitlement kapat.
    await this.prisma.entitlement.updateMany({
      where: { userId: user.id },
      data: { isPremium: false, validUntil: null, sourceSubscriptionId: null },
    });

    this.userSync.invalidate(user.id); // guard cache — silme anında yansısın

    // Supabase Auth tarafındaki kimliği sil (varsa service_role anahtarı).
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    let authDeleted = false;

    // Apple ile Giriş bağlantısını Apple'da da kes (Yönerge 5.1.1(v)); kimlik silinmeden
    // önce, çünkü hesabın Apple kimliği (sub) Supabase kaydından okunur.
    let appleRevoke: AppleRevokeResult | null = null;
    if (appleAuthorizationCode) {
      const appleSub =
        supabaseUrl && serviceKey ? await this.appleSubOf(supabaseUrl, serviceKey, user.id) : null;
      appleRevoke = await this.appleRevoke.revoke(appleAuthorizationCode, appleSub);
    }

    if (supabaseUrl && serviceKey) {
      try {
        const res = await fetch(`${supabaseUrl}/auth/v1/admin/users/${user.id}`, {
          method: 'DELETE',
          headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
        });
        authDeleted = res.ok;
        if (!res.ok) {
          // eslint-disable-next-line no-console
          console.error('[kvkk] Supabase auth silme başarısız:', res.status, await res.text());
        }
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[kvkk] Supabase auth silme hatası:', e);
      }
    }
    // authDeleted=false olsa bile status=deleted → guard erişimi keser (aşağıda).
    return { deleted: true, authDeleted, appleRevoke };
  }

  /** Supabase kaydındaki Apple kimliği (sub); okunamazsa null (eşleşme denetimi atlanır). */
  private async appleSubOf(supabaseUrl: string, serviceKey: string, userId: string) {
    try {
      const res = await fetch(`${supabaseUrl}/auth/v1/admin/users/${userId}`, {
        headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
      });
      if (!res.ok) return null;
      const body = (await res.json()) as {
        identities?: { provider?: string; id?: string; identity_data?: { sub?: string } }[];
      };
      const apple = body.identities?.find((i) => i.provider === 'apple');
      return apple?.identity_data?.sub ?? apple?.id ?? null;
    } catch {
      return null;
    }
  }
}
