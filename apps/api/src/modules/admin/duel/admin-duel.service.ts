import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ANONIM_AD } from '../../../common/kisi-adi';
import { PrismaService } from '../../../infra/prisma/prisma.service';
import type { AuthenticatedUser } from '../../auth/auth.types';
import { AuditService } from '../audit.service';

/** Panelin salona verdiği yer tutucu ad: uygunsuz ad kaldırılınca salon bununla görünür. */
export const KALDIRILAN_SALON_ADI = 'Salon';

type Durum = 'open' | 'resolved' | 'dismissed';

/**
 * Düello şikâyetleri paneli (Doc 59 §13). Kuyruk + üç işlem: kapat (çözüldü / yok say), uygunsuz
 * salon adını kaldır, uygunsuz kullanıcı adını sıfırla. Her işlem denetim günlüğüne yazılır.
 */
@Injectable()
export class AdminDuelService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async reportsList(status: Durum = 'open', page = 1) {
    const pageSize = 20;
    const where = { status };
    const [items, total] = await Promise.all([
      this.prisma.duelReport.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
        include: {
          reporter: { select: { email: true } },
          target: { select: { id: true, email: true, displayName: true } },
          match: { select: { id: true, name: true, phase: true, kind: true } },
        },
      }),
      this.prisma.duelReport.count({ where }),
    ]);
    // Aynı hedefe gelen açık şikâyet sayısı: yinelenen şikâyet önceliği gösterir.
    const hedefler = [...new Set(items.map((r) => r.targetUserId).filter((x): x is string => !!x))];
    const sayim = hedefler.length
      ? await this.prisma.duelReport.groupBy({
          by: ['targetUserId'],
          where: { status: 'open', targetUserId: { in: hedefler } },
          _count: { _all: true },
        })
      : [];
    const acik = new Map(sayim.map((s) => [s.targetUserId, s._count._all]));
    return {
      items: items.map((r) => ({
        id: r.id,
        reason: r.reason,
        message: r.message,
        roomName: r.roomName,
        targetName: r.targetName,
        reporterEmail: r.reporter.email,
        status: r.status,
        createdAt: r.createdAt,
        target: r.target
          ? {
              id: r.target.id,
              email: r.target.email,
              displayName: r.target.displayName,
              openReports: acik.get(r.target.id) ?? 0,
            }
          : null,
        match: r.match
          ? { id: r.match.id, name: r.match.name, phase: r.match.phase, kind: r.match.kind }
          : null,
      })),
      total,
      page,
      pageSize,
    };
  }

  private async bul(id: string) {
    const report = await this.prisma.duelReport.findUnique({ where: { id } });
    if (!report) throw new NotFoundException('Şikâyet bulunamadı.');
    return report;
  }

  async setReportStatus(actor: AuthenticatedUser, id: string, status: 'resolved' | 'dismissed') {
    await this.bul(id);
    await this.prisma.duelReport.update({
      where: { id },
      data: { status, resolvedBy: actor.id, resolvedAt: new Date() },
    });
    await this.audit.log(actor, `duel_report.${status}`, 'duel_report', id);
    return { id, status };
  }

  /**
   * Uygunsuz salon adını kaldır: salon yer tutucu adla görünür (`seq` artar; lobideki istemciler
   * bir sonraki yoklamada yeni adı alır) ve bu salonun bütün açık ad şikâyetleri kapanır.
   */
  async clearRoomName(actor: AuthenticatedUser, id: string) {
    const report = await this.bul(id);
    if (!report.matchId) throw new BadRequestException('Bu şikâyetin salonu artık yok.');
    const match = await this.prisma.duelMatch.findUnique({
      where: { id: report.matchId },
      select: { id: true, name: true },
    });
    if (!match) throw new BadRequestException('Bu şikâyetin salonu artık yok.');
    const now = new Date();
    await this.prisma.$transaction([
      this.prisma.duelMatch.update({
        where: { id: match.id },
        data: { name: KALDIRILAN_SALON_ADI, seq: { increment: 1 } },
      }),
      this.prisma.duelReport.updateMany({
        where: { matchId: match.id, reason: 'room_name', status: 'open' },
        data: { status: 'resolved', resolvedBy: actor.id, resolvedAt: now },
      }),
    ]);
    await this.audit.log(actor, 'duel_report.room_name_cleared', 'duel_match', match.id, {
      reportId: id,
      eskiAd: match.name,
    });
    return { id, status: 'resolved' as const };
  }

  /**
   * Uygunsuz kullanıcı adını sıfırla: görünen ad anonim ada döner (kullanıcı profilinden yeni ad
   * girebilir; süzgeç orada da çalışır) ve bu kullanıcının açık ad şikâyetleri kapanır.
   */
  async resetPlayerName(actor: AuthenticatedUser, id: string) {
    const report = await this.bul(id);
    if (!report.targetUserId) throw new BadRequestException('Bu şikâyetin oyuncusu artık yok.');
    const user = await this.prisma.user.findUnique({
      where: { id: report.targetUserId },
      select: { id: true, displayName: true },
    });
    if (!user) throw new BadRequestException('Bu şikâyetin oyuncusu artık yok.');
    const now = new Date();
    await this.prisma.$transaction([
      this.prisma.user.update({ where: { id: user.id }, data: { displayName: ANONIM_AD } }),
      this.prisma.duelReport.updateMany({
        where: { targetUserId: user.id, reason: 'player_name', status: 'open' },
        data: { status: 'resolved', resolvedBy: actor.id, resolvedAt: now },
      }),
    ]);
    await this.audit.log(actor, 'duel_report.player_name_reset', 'user', user.id, {
      reportId: id,
      eskiAd: user.displayName,
    });
    return { id, status: 'resolved' as const };
  }
}
