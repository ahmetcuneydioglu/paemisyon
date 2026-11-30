/**
 * Doc 59 — canlıda deneme için kullanılan test hesaplarının düello izini döker / temizler.
 *
 *   npx ts-node --transpile-only scripts/duel-test-izi-temizle.ts <e-posta> [<e-posta> …]            # döküm (salt okuma)
 *   npx ts-node --transpile-only scripts/duel-test-izi-temizle.ts <e-posta> [<e-posta> …] --uygula
 *
 * Temizlik: test hesabının yer aldığı maçlar silinir (katılım, soru, cevap, davet kaydı birlikte),
 * test hesabının düello istatistiği, düello XP olayları ve düello rozetleri silinir. Rakibin o maçtan
 * aldığı lig puanı, maç/galibiyet sayısı ve doğru/cevap toplamları geri alınır; güncel seri kalan
 * maçlardan yeniden hesaplanır (en iyi seri dokunulmaz). Rakip GERÇEK kullanıcıysa betik durur:
 * gerçek bir adayın maç geçmişi betikle silinmez. Tek istisna hesabın sahibinin açık isteğidir:
 * `--izinli <userId>[,<userId>]`.
 */
import { PrismaClient } from '@prisma/client';

const base = process.env.DATABASE_URL!;
const url = base.includes('?') ? `${base}&connection_limit=1` : `${base}?connection_limit=1`;
const p = new PrismaClient({ datasources: { db: { url } } });

const args = process.argv.slice(2);
const uygula = args.includes('--uygula');
const izinliIdx = args.indexOf('--izinli');
/** Maçı silinmesine sahibinin açıkça izin verdiği gerçek hesaplar (virgülle ayrılmış kimlikler). */
const izinli = new Set(izinliIdx >= 0 ? (args[izinliIdx + 1] ?? '').split(',').filter(Boolean) : []);
const epostalar = args.filter((a, i) => !a.startsWith('--') && (izinliIdx < 0 || i !== izinliIdx + 1));

async function main() {
  if (epostalar.length === 0) throw new Error('En az bir test hesabı e-postası verilmeli.');
  const testler = await p.user.findMany({
    where: { email: { in: epostalar } },
    select: { id: true, email: true, displayName: true, duelStats: true },
  });
  if (testler.length !== epostalar.length) throw new Error('Verilen e-postaların hepsi bulunamadı.');
  const testIds = testler.map((t) => t.id);
  const testSet = new Set(testIds);

  const maclar = await p.duelMatch.findMany({
    where: { participants: { some: { userId: { in: testIds } } } },
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      kind: true,
      phase: true,
      createdAt: true,
      rewardedAt: true,
      participants: {
        select: {
          userId: true,
          outcome: true,
          score: true,
          correctCount: true,
          answerMs: true,
          xpAwarded: true,
          ratingDelta: true,
          user: { select: { displayName: true, duelBot: { select: { userId: true } } } },
        },
      },
    },
  });
  const macIds = maclar.map((m) => m.id);

  console.log('— Test hesapları');
  for (const t of testler) {
    const s = t.duelStats;
    console.log(
      `${t.id}  ${t.displayName}  ` +
        (s ? `lig ${s.rating}  maç ${s.duels}  G ${s.wins}  M ${s.losses}  salon ${s.rooms}  düello XP ${s.xpEarned}` : 'istatistik yok'),
    );
  }

  console.log(`\n— Maçlar (${maclar.length})`);
  let gercekRakip = 0;
  for (const m of maclar) {
    const kim = m.participants
      .map((k) => {
        const tur = testSet.has(k.userId) ? 'test' : k.user.duelBot ? 'bot' : 'GERÇEK';
        if (tur === 'GERÇEK' && !izinli.has(k.userId)) gercekRakip++;
        return `${k.user.displayName} [${tur}${tur === 'GERÇEK' ? ' ' + k.userId : ''}] ${k.outcome ?? '-'} ${k.score}p Δ${k.ratingDelta ?? 0}`;
      })
      .join('  |  ');
    console.log(`${m.createdAt.toISOString().slice(0, 16)}  ${m.kind}/${m.phase}  ${kim}`);
  }

  const xp = await p.xpEvent.findMany({
    where: { sourceId: { in: macIds } },
    select: { id: true, userId: true, source: true, amount: true },
  });
  const rozet = await p.userBadge.findMany({
    where: { userId: { in: testIds }, badgeKey: { startsWith: 'duel' } },
    select: { userId: true, badgeKey: true },
  });
  const davet = await p.duelInvitation.count({
    where: { OR: [{ fromUserId: { in: testIds } }, { toUserId: { in: testIds } }] },
  });
  const kuyruk = await p.duelQueue.count({ where: { userId: { in: testIds } } });
  const sikayet = await p.duelReport.count({ where: { matchId: { in: macIds } } });
  const arkadas = await p.friendship.count({
    where: { OR: [{ userAId: { in: testIds } }, { userBId: { in: testIds } }] },
  });
  const testXp = xp.filter((x) => testSet.has(x.userId));
  console.log(
    `\n— Bağlı kayıtlar: XP olayı ${xp.length} (test hesabının ${testXp.length}, toplam ${testXp.reduce((a, x) => a + x.amount, 0)} XP)` +
      `, düello rozeti ${rozet.length} (${rozet.map((r) => r.badgeKey).join(', ') || '-'})` +
      `, davet ${davet}, kuyruk ${kuyruk}, şikâyet ${sikayet}, arkadaşlık ${arkadas} (dokunulmaz)`,
  );

  if (gercekRakip > 0) {
    console.log(`\nDUR: ${gercekRakip} katılım izin verilmemiş gerçek kullanıcıya ait. Bu maçlar betikle silinmez.`);
    if (uygula) throw new Error('Gerçek rakipli maç var; uygulanmadı.');
    return;
  }
  if (!uygula) {
    console.log('\nKuru koşu. Silmek için --uygula.');
    return;
  }

  await p.$transaction(
    async (tx) => {
      // Rakiplerin (bot) o maçlardan aldıkları geri alınır.
      for (const m of maclar) {
        if (!m.rewardedAt) continue;
        for (const k of m.participants) {
          if (testSet.has(k.userId)) continue;
          const cevap = await tx.duelAnswer.count({ where: { matchId: m.id, userId: k.userId } });
          const delta = k.ratingDelta ?? 0;
          await tx.duelStats.update({
            where: { userId: k.userId },
            data: {
              correctTotal: { decrement: k.correctCount },
              answersTotal: { decrement: cevap },
              answerMsTotal: { decrement: k.answerMs },
              xpEarned: { decrement: k.xpAwarded ?? 0 },
              ...(m.kind === 'duel'
                ? {
                    duels: { decrement: 1 },
                    wins: { decrement: k.outcome === 'win' ? 1 : 0 },
                    losses: { decrement: k.outcome === 'loss' ? 1 : 0 },
                    draws: { decrement: k.outcome === 'draw' ? 1 : 0 },
                    rating: { decrement: delta },
                  }
                : {
                    rooms: { decrement: 1 },
                    roomWins: { decrement: k.outcome === 'win' ? 1 : 0 },
                    roomRating: { decrement: delta },
                  }),
            },
          });
        }
      }
      await tx.xpEvent.deleteMany({ where: { sourceId: { in: macIds } } });
      await tx.duelInvitation.deleteMany({
        where: { OR: [{ fromUserId: { in: testIds } }, { toUserId: { in: testIds } }] },
      });
      await tx.duelQueue.deleteMany({ where: { userId: { in: testIds } } });
      await tx.duelMatch.deleteMany({ where: { id: { in: macIds } } });
      await tx.userBadge.deleteMany({
        where: { userId: { in: testIds }, badgeKey: { startsWith: 'duel' } },
      });
      await tx.duelStats.deleteMany({ where: { userId: { in: testIds } } });

      // Rakiplerin güncel serisi kalan 1'e 1 maçlardan yeniden kurulur.
      const rakipler = [
        ...new Set(maclar.flatMap((m) => m.participants.map((k) => k.userId)).filter((id) => !testSet.has(id))),
      ];
      for (const id of rakipler) {
        const son = await tx.duelParticipant.findMany({
          where: { userId: id, match: { kind: 'duel', phase: 'finished' } },
          orderBy: { match: { finishedAt: 'desc' } },
          take: 50,
          select: { outcome: true },
        });
        let seri = 0;
        for (const s of son) {
          if (s.outcome !== 'win') break;
          seri++;
        }
        await tx.duelStats.update({ where: { userId: id }, data: { currentStreak: seri } });
      }
    },
    { timeout: 60_000 },
  );
  console.log(`\nTemizlendi: ${maclar.length} maç, ${xp.length} XP olayı, ${rozet.length} rozet.`);
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => p.$disconnect());
