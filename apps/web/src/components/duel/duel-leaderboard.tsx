"use client";

import { useState } from "react";
import { Notice, SelectMenu, Skeleton, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { points, type DuelLeaderboardRow } from "@/lib/duel";
import { DuelAvatar } from "./duel-kit";
import { useDuelLeaderboard } from "./duel-queries";

type Period = "week" | "month" | "all";
const DONEMLER: { value: Period; label: string }[] = [
  { value: "week", label: "Haftalık" },
  { value: "month", label: "Aylık" },
  { value: "all", label: "Tüm zamanlar" },
];

/**
 * Düello sıralaması (Doc 59 §8 · Figma 40, W06) — TEK tablo: bütün adaylar, 1'e 1 ve salon birlikte;
 * yalnız dönem seçilir. Sıra, sütun adı ve "bir üst sıraya …" cümlesi sunucudan; istemci hiçbir
 * sıralama hesabı yapmaz.
 */
export function DuelLeaderboard() {
  const [period, setPeriod] = useState<Period>("week");
  const q = useDuelLeaderboard(period);
  const d = q.data;
  const listedeyim = !!d?.top.some((r) => r.isMe);
  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Text variant="title">Düello sıralaması</Text>
          <Text variant="body" tone="soft">
            {period === "all"
              ? "Lig puanı: 1'e 1 ve salon maçlarının toplamı; herkes 1.000'den başlar."
              : `Dönem puanı: ${period === "week" ? "bu hafta" : "bu ay"} maçlardan kazanılan net lig puanı.`}
          </Text>
        </div>
        <SelectMenu
          label="Dönem"
          value={period}
          onChange={setPeriod}
          options={DONEMLER}
          align="end"
        />
      </header>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          {q.isPending ? (
            <div className="flex flex-col gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <Skeleton key={i} className="h-[60px]" radius="card" />
              ))}
            </div>
          ) : q.isError ? (
            <Notice tone="error" title="Sıralama yüklenemedi">
              {q.error.message}
            </Notice>
          ) : d && d.top.length === 0 ? (
            <Text variant="bodySm" tone="soft">
              Bu dönemde henüz tamamlanmış maç yok.
            </Text>
          ) : (
            <ol className="flex flex-col gap-2" aria-label="Sıralama">
              {d?.top.map((r) => (
                <Row key={r.userId} r={r} label={d.pointsLabel} />
              ))}
            </ol>
          )}
        </div>
        {d ? (
          <aside
            aria-label="Senin sıran"
            className="flex min-w-0 flex-col gap-3"
          >
            <Text as="h2" variant="heading">
              Senin sıran
            </Text>
            {d.me ? (
              <ol>
                <Row r={d.me} label={d.pointsLabel} pinned />
              </ol>
            ) : null}
            <Text variant="bodySm" tone="soft">
              {d.me && listedeyim ? `${d.me.rank}. sıradasın · ` : ""}
              {d.nextLine.replace(/\.$/, "")}
              {d.total > 0 ? ` · ${d.total} oyuncu` : ""}
            </Text>
          </aside>
        ) : null}
      </div>
    </div>
  );
}

function Row({
  r,
  label,
  pinned = false,
}: {
  r: DuelLeaderboardRow;
  label: string;
  pinned?: boolean;
}) {
  const top3 = r.rank <= 3;
  const mine = r.isMe || pinned;
  return (
    <li
      className={cn(
        "flex min-h-[60px] items-center gap-3 rounded-card border px-3.5 py-2.5",
        mine || r.rank === 1 ? "border-accent/60" : "border-line",
        mine ? "bg-accent-soft" : "bg-surface",
      )}
    >
      <span
        className={cn(
          "tabular flex h-[30px] min-w-[30px] shrink-0 items-center justify-center rounded-full px-1 text-[14px] font-semibold",
          r.rank === 1
            ? "bg-accent text-on-accent"
            : top3
              ? "bg-accent-soft text-accent-ink"
              : "text-ink-soft",
        )}
      >
        {r.rank}
        <span className="sr-only">. sıra</span>
      </span>
      <DuelAvatar
        name={r.name}
        avatarUrl={r.avatarUrl}
        size={40}
        ring={mine || r.rank === 1 ? "accent" : "none"}
      />
      <div className="min-w-0 flex-1">
        <Text variant="subhead" className="truncate">
          {r.isMe ? "Sen" : r.name}
        </Text>
        <Text variant="bodySm" tone="soft" className="truncate">
          {r.wins} galibiyet{r.winRate == null ? "" : ` · %${r.winRate}`}
        </Text>
      </div>
      <div className="shrink-0 text-right">
        <p className="type-stat tabular text-ink">{points(r.points)}</p>
        <p className="type-body-sm text-ink-subtle">{label}</p>
      </div>
    </li>
  );
}
