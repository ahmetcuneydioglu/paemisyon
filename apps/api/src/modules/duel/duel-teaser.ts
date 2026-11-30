import { Prisma } from '@prisma/client';
import { gunBaslangici } from '../../common/gun';
import { publicName } from '../../common/kisi-adi';
import type { PrismaService } from '../../infra/prisma/prisma.service';
import { SETTING_KEYS, type SettingsService } from '../../infra/settings/settings.service';
import type { AuthenticatedUser } from '../auth/auth.types';
import {
  DUEL_BOT_COUNTS_DAILY_DEFAULT,
  DUEL_ENABLED_DEFAULT,
  DUEL_FREE_DAILY_LIMIT_DEFAULT,
  DUEL_RULES,
  duelAcik,
} from './duel.config';

/**
 * Bugün ekranındaki Düello kartı (Doc 59 §11). Koç özetinin (`GET /me/coach`) içinde gider: Bugün
 * AYRI bir düello isteği atmaz. Tek sorgu; "çevrimiçiyim" sinyali VERMEZ (Bugün'ü açmak kişiyi
 * düello listesinde çevrimiçi göstermez). Metinler sunucudan: istemci kural bilmez.
 * Düello kapalıysa (bayrak, rol) ya da hedef sınav seçilmemişse `null`.
 */
export interface DuelTeaser {
  rating: number;
  played: number;
  /** "10 soru · 30'ar saniye" */
  subtitle: string;
  /** 'find': rakip bul · 'invite': bekleyen daveti kabul et · 'limit': günlük hak doldu */
  state: 'find' | 'invite' | 'limit';
  /** Alt satır: "12 aday çevrimiçi", "Bugünkü hakkın doldu · yarın yeniden"… */
  line: string;
  onlineCount: number;
  invitation: { id: string; name: string; expiresAt: string; room: boolean } | null;
}

export async function duelTeaser(
  prisma: PrismaService,
  settings: SettingsService,
  user: AuthenticatedUser,
  now: Date = new Date(),
): Promise<DuelTeaser | null> {
  const anahtar = await settings.getBool(SETTING_KEYS.duelEnabled, DUEL_ENABLED_DEFAULT);
  if (!duelAcik(anahtar, user.roles)) return null;
  const limit = user.isPremium
    ? 0
    : await settings.getInt(SETTING_KEYS.duelFreeDailyLimit, DUEL_FREE_DAILY_LIMIT_DEFAULT);
  const botSayilir = await settings.getBool(
    SETTING_KEYS.duelBotCountsDaily,
    DUEL_BOT_COUNTS_DAILY_DEFAULT,
  );
  const esik = new Date(now.getTime() - DUEL_RULES.onlineMs);
  const rows = await prisma.$queryRaw<
    {
      module_id: string | null;
      rating: number | null;
      played: number | null;
      used: number;
      online: number;
      inv_id: string | null;
      inv_name: string | null;
      inv_expires: Date | null;
      inv_room: boolean | null;
    }[]
  >(Prisma.sql`
    SELECT me.preferred_module_id AS module_id,
           s.rating, (s.duels + s.rooms) AS played,
           (SELECT count(*)::int FROM duel_participants p JOIN duel_matches m ON m.id = p.match_id
             WHERE p.user_id = me.id AND m.started_at >= ${gunBaslangici(now)}
               AND (${botSayilir} OR NOT EXISTS (
                 SELECT 1 FROM duel_participants o JOIN duel_bots b ON b.user_id = o.user_id
                 WHERE o.match_id = m.id))) AS used,
           (SELECT count(*)::int FROM users o
             WHERE (o.preferred_module_id = me.preferred_module_id
                    OR EXISTS (SELECT 1 FROM duel_bots b WHERE b.user_id = o.id AND b.enabled))
               AND o.id <> me.id
               AND o.deleted_at IS NULL AND o.status = 'active' AND o.duel_discoverable
               AND o.duel_seen_at >= ${esik}
               AND NOT EXISTS (SELECT 1 FROM user_blocks b
                 WHERE (b.blocker_id = o.id AND b.blocked_id = me.id)
                    OR (b.blocker_id = me.id AND b.blocked_id = o.id))) AS online,
           i.id AS inv_id, f.display_name AS inv_name, i.expires_at AS inv_expires,
           (i.match_id IS NOT NULL) AS inv_room
    FROM users me
    LEFT JOIN duel_stats s ON s.user_id = me.id
    LEFT JOIN LATERAL (
      SELECT id, from_user_id, expires_at, match_id FROM duel_invitations
      WHERE to_user_id = me.id AND status = 'pending' AND expires_at > ${now}
      ORDER BY created_at DESC LIMIT 1) i ON true
    LEFT JOIN users f ON f.id = i.from_user_id
    WHERE me.id = ${user.id}::uuid`);
  const r = rows[0];
  if (!r?.module_id) return null;

  const kalan = limit === 0 ? null : Math.max(0, limit - Number(r.used));
  const online = Number(r.online);
  const invitation =
    r.inv_id && r.inv_expires
      ? {
          id: r.inv_id,
          name: publicName(r.inv_name ?? ''),
          expiresAt: r.inv_expires.toISOString(),
          room: r.inv_room === true,
        }
      : null;
  const state: DuelTeaser['state'] = kalan === 0 ? 'limit' : invitation ? 'invite' : 'find';
  const d = DUEL_RULES.duel;
  return {
    rating: r.rating ?? DUEL_RULES.rating.start,
    played: Number(r.played ?? 0),
    subtitle: `${d.questionCount} soru · ${d.secondsPerQuestion}'${ekSaniye(d.secondsPerQuestion)} saniye`,
    state,
    line:
      state === 'limit'
        ? 'Bugünkü hakkın doldu · yarın yeniden'
        : state === 'invite'
          ? invitation!.room
            ? `${invitation!.name} seni salona çağırıyor`
            : `${invitation!.name} seni düelloya çağırıyor`
          : online > 0
            ? `${online} aday çevrimiçi`
            : 'Aynı sınava hazırlanan adaylarla',
    onlineCount: online,
    invitation,
  };
}

/** Üleştirme eki (kullanılan süreler): 15'er, 20'şer, 30'ar. */
function ekSaniye(n: number): string {
  return ({ 15: 'er', 20: 'şer', 30: 'ar' } as Record<number, string>)[n] ?? 'er';
}
