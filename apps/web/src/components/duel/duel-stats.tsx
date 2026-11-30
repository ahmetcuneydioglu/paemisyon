"use client";

import { useQuery } from "@tanstack/react-query";
import { Award, Lock } from "lucide-react";
import {
  Button,
  Card,
  Notice,
  Skeleton,
  StatTile,
  Switch,
  Text,
} from "@/components/ui";
import { apiClient } from "@/lib/api-client";
import { cn } from "@/lib/cn";
import { points, seconds1 } from "@/lib/duel";
import { DuelPlayerRow } from "./duel-kit";
import { useDuelActions, useDuelBlocks, useDuelHub } from "./duel-queries";

interface BadgeItem {
  key: string;
  name: string;
  description: string;
  earned: boolean;
  progress?: number | null;
  threshold?: number | null;
}

/**
 * Düello istatistikleri (Doc 59 · Figma 41): lig, genel/1'e 1/salon sayıları, rozetler, gizlilik ve
 * engellenenler. Sayılar yalnız tamamlanmış maçlardan, sunucu kayıtlarından gelir.
 */
export function DuelStats() {
  const q = useDuelHub();
  const act = useDuelActions();
  const blocks = useDuelBlocks();
  const badges = useQuery({
    queryKey: ["me", "badges"] as const,
    queryFn: () => apiClient<{ items: BadgeItem[] }>("/me/badges"),
    staleTime: 60_000,
  });
  // Düello rozetleri genel katalogdan anahtarla süzülür; kural ve ilerleme sunucuda.
  const rozetler = (badges.data?.items ?? []).filter(
    (b) => b.key.startsWith("duel_") || b.key === "room_champion",
  );
  const bulunabilir = q.data?.settings?.discoverable ?? true;
  const s = q.data?.stats;
  const grid = (title: string, items: [string, string | number | null][]) => (
    <section className="flex flex-col gap-3">
      <Text as="h2" variant="heading">
        {title}
      </Text>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {items.map(([label, value]) => (
          <StatTile key={label} label={label} value={value} />
        ))}
      </div>
    </section>
  );
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-6 md:px-8 md:py-8">
      <Text variant="title">Düello istatistikleri</Text>
      {q.isPending ? (
        <>
          <Skeleton className="h-28" radius="card" />
          <Skeleton className="h-24" radius="card" />
          <Skeleton className="h-24" radius="card" />
        </>
      ) : q.isError || !s ? (
        <Notice tone="error" title="İstatistikler yüklenemedi">
          {q.error?.message}
        </Notice>
      ) : (
        <>
          <Card className="flex flex-col gap-0.5">
            <Text variant="bodySm" tone="soft">
              Lig puanı · 1&apos;e 1 ve salon ortak
            </Text>
            <p className="tabular font-display text-[40px] leading-[1.1] font-semibold text-ink">
              {points(s.rating)}
            </p>
          </Card>
          {grid("Genel", [
            ["Toplam maç", s.duels + s.rooms],
            ["Galibiyet", s.wins + s.roomWins],
            [
              "Kazanma oranı",
              s.duels + s.rooms === 0
                ? null
                : `%${Math.round(((s.wins + s.roomWins) / (s.duels + s.rooms)) * 100)}`,
            ],
            ["Kazanılan XP", s.xpEarned],
            ["Toplam doğru", s.correctTotal],
            [
              "Ortalama süre",
              s.avgAnswerMs == null ? null : seconds1(s.avgAnswerMs),
            ],
          ])}
          {grid("1'e 1", [
            ["Düello", s.duels],
            ["Galibiyet", s.wins],
            ["Mağlubiyet", s.losses],
            ["Beraberlik", s.draws],
            ["Kazanma oranı", s.winRate == null ? null : `%${s.winRate}`],
            ["Mevcut seri", s.currentStreak],
            ["En uzun seri", s.bestStreak],
          ])}
          {grid("Salon", [
            ["Salon", s.rooms],
            ["Birincilik", s.roomWins],
          ])}
          {rozetler.length > 0 ? (
            <section className="flex flex-col gap-3">
              <Text as="h2" variant="heading">
                Rozetler
              </Text>
              <ul className="overflow-hidden rounded-card border border-line bg-surface">
                {rozetler.map((b, i) => (
                  <li
                    key={b.key}
                    className={cn(
                      "flex min-h-[60px] items-center gap-3 px-4 py-3",
                      i > 0 && "border-t border-line",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-10 shrink-0 items-center justify-center rounded-control",
                        b.earned
                          ? "bg-accent-soft text-accent-ink"
                          : "bg-surface-alt text-ink-subtle",
                      )}
                    >
                      {b.earned ? (
                        <Award size={20} strokeWidth={1.75} />
                      ) : (
                        <Lock size={18} strokeWidth={1.75} />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <Text variant="subhead" tone={b.earned ? "ink" : "soft"}>
                        {b.name}
                        <span className="sr-only">
                          {b.earned ? " · kazanıldı" : " · kilitli"}
                        </span>
                      </Text>
                      <Text variant="bodySm" tone="soft">
                        {b.description}
                      </Text>
                    </div>
                    {!b.earned && b.threshold && b.threshold > 1 ? (
                      <span className="type-body-sm tabular shrink-0 text-ink-subtle">
                        {b.progress ?? 0} / {b.threshold}
                      </span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <section className="flex flex-col gap-3">
            <Text as="h2" variant="heading">
              Gizlilik
            </Text>
            <Card className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <Text variant="subhead">Ada göre bulunabileyim</Text>
                <Text variant="bodySm" tone="soft">
                  {bulunabilir
                    ? "Kendi sınavının adayları seni arayıp düelloya çağırabilir. Adın kısaltılmış görünür."
                    : "Yalnız arkadaşların seni görür ve çağırabilir."}
                </Text>
              </div>
              <Switch
                checked={bulunabilir}
                onChange={(v) =>
                  !act.setDiscoverable.isPending &&
                  act.setDiscoverable.mutate(v)
                }
                label="Ada göre bulunabileyim"
              />
            </Card>
            {blocks.data && blocks.data.length > 0 ? (
              <div className="flex flex-col gap-2">
                <Text variant="label" tone="subtle">
                  Engellediğin oyuncular
                </Text>
                <ul className="overflow-hidden rounded-card border border-line bg-surface">
                  {blocks.data.map((b, i) => (
                    <DuelPlayerRow
                      key={b.userId}
                      divider={i > 0}
                      name={b.name}
                      avatarUrl={b.avatarUrl}
                      note="Seni davet edemez, aynı maça düşmezsiniz"
                      action={
                        <Button
                          size="sm"
                          variant="ghost"
                          loading={
                            act.unblock.isPending &&
                            act.unblock.variables === b.userId
                          }
                          onClick={() => act.unblock.mutate(b.userId)}
                        >
                          Engeli kaldır
                        </Button>
                      }
                    />
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
          <Text variant="bodySm" tone="subtle">
            Sayılar yalnız tamamlanmış maçlardan, sunucu kayıtlarından gelir.
          </Text>
        </>
      )}
    </div>
  );
}
