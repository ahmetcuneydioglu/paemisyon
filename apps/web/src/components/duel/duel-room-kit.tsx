"use client";

import { ArrowDown, ArrowUp, Crown, UserX } from "lucide-react";
import { CountdownRing, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { points } from "@/lib/duel";
import { DuelAvatar } from "./duel-kit";

/**
 * Salon (3–8 kişi) alan bileşenleri — mobildeki karşılıklarının web eşi (Figma 22–25, W04).
 * Yalnız çizerler: sıra, puan ve hazır bilgisi çağırandan (sunucudan) gelir.
 */

/** Salon skor şeridi: sıram · halka sayaç ve soru sırası · puanım. */
export function RoomScoreboard({
  rank,
  playerCount,
  score,
  seconds,
  fraction,
  urgent,
  index,
  total,
}: {
  rank: number;
  playerCount: number;
  score: number;
  seconds: number;
  fraction: number;
  urgent: boolean;
  index: number;
  total: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="min-w-0 flex-1"
        aria-label={`Sıran ${rank}, ${playerCount} oyuncu içinde`}
      >
        <Text variant="bodySm" tone="soft">
          Sıran
        </Text>
        <p className="flex items-baseline gap-1.5">
          <span className="tabular font-display text-[28px] leading-8 font-semibold text-accent-ink">
            {rank}.
          </span>
          <span className="type-body-sm tabular text-ink-soft">
            / {playerCount}
          </span>
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-center gap-1">
        <CountdownRing
          seconds={seconds}
          fraction={fraction}
          urgent={urgent}
          size={64}
        />
        <Text variant="bodySm" tone="soft" className="tabular">
          Soru {index + 1} / {total}
        </Text>
      </div>
      <div className="min-w-0 flex-1 text-right">
        <Text variant="bodySm" tone="soft">
          Puanın
        </Text>
        <p
          className="type-stat tabular text-ink"
          aria-label={`Puanın ${points(score)}`}
        >
          {points(score)}
        </p>
      </div>
    </div>
  );
}

/** Kim cevapladı şeridi: cevaplayanın avatarı yeşil halka alır; hangi şık olduğu kapanışa kadar görünmez. */
export function AnswerStrip({
  players,
}: {
  players: {
    userId: string;
    name: string;
    avatarUrl: string | null;
    answered: boolean;
    left: boolean;
  }[];
}) {
  const active = players.filter((p) => !p.left);
  const done = active.filter((p) => p.answered).length;
  return (
    <div
      className="flex items-center gap-3"
      role="status"
      aria-label={`${active.length} oyuncudan ${done} tanesi cevapladı`}
    >
      <div className="flex flex-1 flex-wrap gap-1.5" aria-hidden>
        {players.map((p) => (
          <DuelAvatar
            key={p.userId}
            name={p.name}
            avatarUrl={p.avatarUrl}
            size={32}
            ring={p.answered ? "success" : "line"}
            className={p.left ? "opacity-40" : undefined}
          />
        ))}
      </div>
      <Text
        variant="bodySm"
        tone="soft"
        className="tabular shrink-0"
        aria-hidden
      >
        {done} / {active.length} cevapladı
      </Text>
    </div>
  );
}

export interface StandingRow {
  userId: string;
  rank: number;
  name: string;
  avatarUrl: string | null;
  isMe: boolean;
  score: number;
  /** Bu soruda kazanılan puan; `null` = boş geçti. Verilmezse sütun çizilmez. */
  gained?: number | null;
  /** Önceki soruya göre sıra değişimi (+ yukarı). */
  move?: number;
  note?: string;
  left?: boolean;
}

/** Sıralama listesi: anlık sıralama (kapanış), salon sonucu (4. ve sonrası). */
export function StandingList({
  rows,
  label = "Sıralama",
}: {
  rows: StandingRow[];
  label?: string;
}) {
  return (
    <ol
      aria-label={label}
      className="overflow-hidden rounded-card border border-line bg-surface"
    >
      {rows.map((r, i) => (
        <li
          key={r.userId}
          className={cn(
            "flex min-h-[52px] items-center gap-3 px-4 py-2",
            i > 0 && "border-t border-line",
            r.isMe && "bg-accent-soft",
            r.left && "opacity-60",
          )}
        >
          <span
            className={cn(
              "type-subhead tabular w-5 shrink-0",
              r.rank <= 3 ? "text-accent-ink" : "text-ink-soft",
            )}
          >
            {r.rank}
          </span>
          <DuelAvatar
            name={r.name}
            avatarUrl={r.avatarUrl}
            size={32}
            ring={r.isMe ? "accent" : "none"}
          />
          <div className="min-w-0 flex-1">
            <Text variant="subhead" className="truncate">
              {r.isMe ? "Sen" : r.name}
            </Text>
            {r.note ? (
              <Text variant="bodySm" tone="soft" className="truncate">
                {r.note}
              </Text>
            ) : null}
          </div>
          {r.move ? (
            <span
              className={r.move > 0 ? "text-success-ink" : "text-danger-ink"}
            >
              {r.move > 0 ? (
                <ArrowUp size={16} aria-hidden />
              ) : (
                <ArrowDown size={16} aria-hidden />
              )}
              <span className="sr-only">
                {r.move > 0
                  ? `${r.move} sıra yükseldi`
                  : `${-r.move} sıra düştü`}
              </span>
            </span>
          ) : null}
          {r.gained !== undefined ? (
            <span
              className={cn(
                "type-body-sm tabular w-12 shrink-0 text-right",
                r.gained ? "text-success-ink" : "text-ink-subtle",
              )}
            >
              {r.gained == null ? "—" : `+${points(r.gained)}`}
              <span className="sr-only">
                {r.gained == null ? " boş geçti" : " bu soruda"}
              </span>
            </span>
          ) : null}
          <span className="tabular w-14 shrink-0 text-right font-display text-[17px] font-semibold text-ink">
            {points(r.score)}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Kürsü: ortada birinci, solunda ikinci, sağında üçüncü. */
export function DuelPodium({
  rows,
}: {
  rows: {
    userId: string;
    placement: number;
    name: string;
    avatarUrl: string | null;
    score: number;
    isMe: boolean;
  }[];
}) {
  const at = (p: number) => rows.find((r) => r.placement === p) ?? null;
  const height: Record<number, string> = { 1: "h-28", 2: "h-20", 3: "h-14" };
  return (
    <ol aria-label="Kürsü" className="flex items-end gap-2">
      {[2, 1, 3].map((place) => {
        const r = at(place);
        if (!r)
          return <li key={`bos-${place}`} aria-hidden className="flex-1" />;
        const first = place === 1;
        return (
          <li
            key={r.userId}
            className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
            aria-label={`${place}. ${r.isMe ? "Sen" : r.name}, ${r.score} puan`}
          >
            {first ? (
              <Crown size={20} aria-hidden className="text-accent-ink" />
            ) : null}
            <DuelAvatar
              name={r.name}
              avatarUrl={r.avatarUrl}
              size={first ? 64 : 48}
              ring={r.isMe || first ? "accent" : "line"}
            />
            <Text variant="subhead" className="max-w-full truncate">
              {r.isMe ? "Sen" : r.name}
            </Text>
            <span className="type-body-sm tabular text-ink-soft">
              {points(r.score)}
            </span>
            <div
              aria-hidden
              className={cn(
                "flex w-full items-start justify-center rounded-t-control pt-2 font-display text-[22px] font-semibold",
                height[place],
                first
                  ? "bg-accent text-on-accent"
                  : "bg-surface-alt text-ink-soft",
              )}
            >
              {place}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Bekleme odası koltuğu. Başkan, kendi dışındaki oyuncuyu salondan çıkarabilir. */
export function LobbySeat({
  player,
  onKick,
}: {
  player: {
    name: string;
    avatarUrl: string | null;
    isHost: boolean;
    isReady: boolean;
    isMe: boolean;
  } | null;
  onKick?: () => void;
}) {
  if (!player)
    return (
      <li className="flex min-h-16 items-center gap-3 rounded-control border border-dashed border-line px-3">
        <span
          aria-hidden
          className="size-10 rounded-full border border-dashed border-line"
        />
        <Text variant="bodySm" tone="subtle">
          Boş
        </Text>
      </li>
    );
  const status = player.isHost
    ? "Başkan"
    : player.isReady
      ? "Hazır"
      : "Hazır değil";
  return (
    <li
      className={cn(
        "flex min-h-16 items-center gap-3 rounded-control border px-3",
        player.isMe
          ? "border-accent/60 bg-accent-soft"
          : "border-line bg-surface",
      )}
    >
      <DuelAvatar
        name={player.name}
        avatarUrl={player.avatarUrl}
        size={40}
        ring={player.isHost || player.isReady ? "success" : "line"}
      />
      <div className="min-w-0 flex-1">
        <Text variant="subhead" className="truncate">
          {player.isMe ? "Sen" : player.name}
        </Text>
        <p
          className={cn(
            "type-body-sm flex items-center gap-1",
            player.isHost
              ? "text-accent-ink"
              : player.isReady
                ? "text-success-ink"
                : "text-ink-soft",
          )}
        >
          {player.isHost ? <Crown size={14} aria-hidden /> : null}
          {status}
        </p>
      </div>
      {onKick ? (
        <button
          type="button"
          onClick={onKick}
          aria-label={`${player.name} oyuncusunu salondan çıkar`}
          className="tk-interactive flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-control text-ink-soft hover:bg-danger-soft hover:text-danger-ink"
        >
          <UserX size={18} aria-hidden />
        </button>
      ) : null}
    </li>
  );
}
