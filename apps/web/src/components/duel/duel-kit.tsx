"use client";

import { Check, Copy, Share2, WifiOff } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button, CountdownRing, IconButton, Text } from "@/components/ui";
import { cn } from "@/lib/cn";
import { mmss, points, seconds1, signed } from "@/lib/duel";
import type { DuelConnection } from "./use-duel-match";

/**
 * Düello alan bileşenleri (Doc 59/01 §5) — mobildeki `components/domain/duel.tsx`'in web eşi.
 * Hepsi yalnız çizer: puan, sıra, süre ve cümleler çağırandan (yani sunucudan) gelir.
 */

const initials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p.charAt(0).toLocaleUpperCase("tr"))
    .join("") || "?";

export function DuelAvatar({
  name,
  avatarUrl,
  size = 40,
  ring = "none",
  className,
}: {
  name: string;
  avatarUrl?: string | null;
  size?: number;
  /** `accent`: ben · `line`: rakip · `success`: çevrimiçi. */
  ring?: "none" | "accent" | "line" | "success";
  className?: string;
}) {
  const ringClass = {
    none: "",
    accent: "border-2 border-accent",
    line: "border border-line",
    success: "border-2 border-success",
  }[ring];
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-alt font-semibold text-ink",
        ringClass,
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.34)),
      }}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element -- kullanıcı avatarı; boyutu sabit, uzak kaynak çeşitli
        <img
          src={avatarUrl}
          alt=""
          width={size}
          height={size}
          className="size-full object-cover"
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}

export type OpponentStatus = "thinking" | "answered" | "left" | "idle";
const statusText: Record<OpponentStatus, string> = {
  thinking: "düşünüyor",
  answered: "cevapladı",
  left: "ayrıldı",
  idle: "",
};

/** 1'e 1 skor şeridi: ben · halka sayaç ve soru sırası · rakip. */
export function DuelScoreboard({
  me,
  opponent,
  seconds,
  fraction,
  urgent,
  index,
  total,
}: {
  me: { name: string; avatarUrl: string | null; score: number };
  opponent: {
    name: string;
    avatarUrl: string | null;
    score: number;
    status: OpponentStatus;
  };
  seconds: number;
  fraction: number;
  urgent: boolean;
  index: number;
  total: number;
}) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <DuelAvatar
          name={me.name}
          avatarUrl={me.avatarUrl}
          size={44}
          ring="accent"
        />
        <div className="min-w-0">
          <Text variant="bodySm" tone="soft">
            Sen
          </Text>
          <p
            className="type-stat tabular text-ink"
            aria-label={`Senin puanın ${points(me.score)}`}
          >
            {points(me.score)}
          </p>
        </div>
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
      <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3">
        <div className="min-w-0 text-right">
          <Text
            variant="bodySm"
            tone={
              opponent.status === "answered"
                ? "success"
                : opponent.status === "left"
                  ? "danger"
                  : "soft"
            }
            className={
              opponent.status === "idle" ? "truncate" : "whitespace-nowrap"
            }
          >
            {statusText[opponent.status] || opponent.name}
          </Text>
          <p
            className="type-stat tabular text-ink"
            aria-label={`${opponent.name} puanı ${points(opponent.score)}`}
          >
            {points(opponent.score)}
          </p>
        </div>
        <DuelAvatar
          name={opponent.name}
          avatarUrl={opponent.avatarUrl}
          size={44}
          ring="line"
        />
      </div>
    </div>
  );
}

export type RevealResult = "correct" | "wrong" | "blank";
const revealLabel: Record<RevealResult, string> = {
  correct: "Doğru",
  wrong: "Yanlış",
  blank: "Boş",
};

/** Kapanışta bir oyuncunun bu sorudan aldığı puan. */
export function RevealCard({
  who,
  gained,
  result,
  detail,
  mine = false,
}: {
  who: string;
  gained: number;
  result: RevealResult;
  detail?: string;
  mine?: boolean;
}) {
  const tone =
    result === "correct"
      ? "border-success/50 bg-success-soft text-success-ink"
      : mine
        ? "border-danger/50 bg-danger-soft text-danger-ink"
        : "border-line bg-surface text-ink";
  return (
    <div
      className={cn(
        "flex min-w-0 flex-1 flex-col gap-0.5 rounded-control border px-4 py-3",
        tone,
      )}
    >
      <span className="type-body-sm truncate">{who}</span>
      <span className="type-stat tabular">+{points(gained)}</span>
      <span className="type-body-sm">
        {revealLabel[result]}
        {detail ? ` · ${detail}` : ""}
      </span>
    </div>
  );
}

export function RevealPair({
  me,
  opponent,
}: {
  me: { gained: number; result: RevealResult; detail?: string };
  opponent: {
    name: string;
    gained: number;
    result: RevealResult;
    detail?: string;
  };
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
      <RevealCard mine who="Sen" {...me} />
      <RevealCard
        who={opponent.name}
        gained={opponent.gained}
        result={opponent.result}
        detail={opponent.detail}
      />
    </div>
  );
}

/** Maçın altındaki tek satırlık durum; ekran okuyucuya kibarca duyurulur. */
export function DuelStatusLine({
  text,
  check = false,
  tone = "soft",
}: {
  text: string;
  check?: boolean;
  tone?: "soft" | "danger";
}) {
  return (
    <p
      aria-live="polite"
      className={cn(
        "type-body-sm flex min-h-6 items-center justify-center gap-2 text-center",
        tone === "danger" ? "text-danger-ink" : "text-ink-soft",
      )}
    >
      {check ? (
        <Check size={18} aria-hidden className="text-accent-ink" />
      ) : null}
      {text}
    </p>
  );
}

export type StripMark =
  "correct" | "wrong" | "blank" | "current" | "pending" | "unknown";
const markClass: Record<StripMark, string> = {
  correct: "bg-success",
  wrong: "bg-danger",
  blank: "bg-ink-subtle",
  current: "bg-accent",
  pending: "bg-surface-alt",
  unknown: "bg-line",
};

/** Bir oyuncunun soru soru gidişi (masaüstü yardımcı paneli). Renk tek başına değil: özet metni de var. */
export function MatchStrip({
  who,
  marks,
}: {
  who: string;
  marks: StripMark[];
}) {
  const dogru = marks.filter((m) => m === "correct").length;
  const yanlis = marks.filter((m) => m === "wrong").length;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <Text variant="bodySm" tone="soft" className="truncate">
          {who}
        </Text>
        <Text variant="bodySm" tone="subtle" className="tabular shrink-0">
          {dogru} doğru · {yanlis} yanlış
        </Text>
      </div>
      <div className="flex gap-1.5" aria-hidden>
        {marks.map((m, i) => (
          <span
            key={i}
            className={cn("h-2 flex-1 rounded-pill", markClass[m])}
          />
        ))}
      </div>
    </div>
  );
}

/** Davet/salon kodu: büyük okunur kod, kopyala ve (tarayıcı destekliyorsa) paylaş. */
export function DuelCodeBox({
  code,
  hint,
  shareText,
}: {
  code: string;
  hint?: string;
  shareText: string;
}) {
  const [copied, setCopied] = useState(false);
  const pretty =
    code.length > 4 ? `${code.slice(0, 3)} ${code.slice(3)}` : code;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* pano izni yok: kod zaten ekranda yazılı */
    }
  };
  const canShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";
  return (
    <div className="flex items-center gap-3 rounded-card border border-accent/40 bg-surface px-4 py-3">
      <div className="min-w-0 flex-1">
        <Text variant="bodySm" tone="soft">
          {hint ?? "Kod"}
        </Text>
        <p
          className="font-display text-[28px] leading-9 font-semibold tracking-[0.08em] text-accent-ink"
          aria-label={`Kod ${code.split("").join(" ")}`}
        >
          {pretty}
        </p>
        <span aria-live="polite" className="type-body-sm text-success-ink">
          {copied ? "Kopyalandı" : ""}
        </span>
      </div>
      <IconButton
        icon={copied ? Check : Copy}
        label="Kodu kopyala"
        onClick={() => void copy()}
      />
      {canShare ? (
        <IconButton
          icon={Share2}
          label="Kodu paylaş"
          onClick={() =>
            void navigator.share({ text: shareText }).catch(() => undefined)
          }
        />
      ) : null}
    </div>
  );
}

/** Sonuç ödülleri: maç puanı · lig puanı değişimi · XP (üç ayrı kavram, üç ayrı etiket). */
export function RewardTiles({
  items,
  muted = false,
}: {
  items: { icon: ReactNode; value: string; label: string }[];
  muted?: boolean;
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {items.map((it) => (
        <div
          key={it.label}
          className={cn(
            "flex min-w-0 flex-col gap-1 rounded-control px-3 py-3",
            muted ? "bg-surface-alt" : "bg-accent-soft",
          )}
        >
          <span className={muted ? "text-ink-soft" : "text-accent-ink"}>
            {it.icon}
          </span>
          <span className="type-stat tabular truncate text-ink">
            {it.value}
          </span>
          <span className="type-body-sm truncate text-ink-soft">
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/** İki oyunculu karşılaştırma tablosu: benim değerim · ölçü · rakibin değeri. */
export function CompareTable({
  meLabel = "Sen",
  opponentLabel,
  rows,
}: {
  meLabel?: string;
  opponentLabel: string;
  rows: { label: string; me: string; opponent: string }[];
}) {
  return (
    <table className="w-full overflow-hidden rounded-card border border-line bg-surface">
      <caption className="sr-only">Maç karşılaştırması</caption>
      <thead className="sr-only">
        <tr>
          <th scope="col">{meLabel}</th>
          <th scope="col">Ölçü</th>
          <th scope="col">{opponentLabel}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.label} className={i ? "border-t border-line" : undefined}>
            <td className="tabular w-1/4 px-4 py-3 whitespace-nowrap text-left font-display text-[17px] font-semibold text-ink">
              {r.me}
            </td>
            <th
              scope="row"
              className="type-body-sm px-2 py-3 text-center font-normal text-ink-soft"
            >
              {r.label}
            </th>
            <td className="tabular w-1/4 px-4 py-3 whitespace-nowrap text-right font-display text-[17px] font-semibold text-ink">
              {r.opponent}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Bağlantı uyarısı: yalnız ağ koptuğunda görünür. Realtime kapalıyken oyun yoklamayla yürür, uyarı gerekmez. */
export function ConnectionNotice({
  connection,
  onRetry,
}: {
  connection: DuelConnection;
  onRetry: () => void;
}) {
  if (connection !== "offline") return null;
  return (
    <div
      role="alert"
      className="flex items-center gap-3 rounded-control bg-warning-soft px-4 py-3 text-warning-ink"
    >
      <WifiOff size={18} aria-hidden className="shrink-0" />
      <p className="type-body-sm flex-1">
        Bağlantı koptu. Süre sunucuda işliyor; bağlanınca kaldığın sorudan
        sürer.
      </p>
      <Button size="sm" variant="secondary" onClick={onRetry}>
        Yeniden dene
      </Button>
    </div>
  );
}

/** Gelen davet kartı: kim, ne için, kaç saniye kaldı. */
export function DuelInviteCard({
  name,
  avatarUrl,
  room,
  remainingMs,
  accepting,
  onAccept,
  onDecline,
}: {
  name: string;
  avatarUrl: string | null;
  room: boolean;
  remainingMs: number;
  accepting: boolean;
  onAccept: () => void;
  onDecline: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-accent/50 bg-accent-soft p-4">
      <div className="flex items-center gap-3">
        <DuelAvatar name={name} avatarUrl={avatarUrl} size={44} ring="accent" />
        <div className="min-w-0 flex-1">
          <Text variant="subhead" className="truncate">
            {name} seni çağırıyor
          </Text>
          <Text variant="bodySm" tone="soft">
            {room ? "Salon daveti" : "1'e 1 düello"}
          </Text>
        </div>
        <span
          role="timer"
          aria-label={`Davet ${Math.ceil(remainingMs / 1000)} saniye geçerli`}
          className="type-subhead tabular text-accent-ink"
        >
          {mmss(remainingMs)}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant="secondary" onClick={onDecline} disabled={accepting}>
          Reddet
        </Button>
        <Button onClick={onAccept} loading={accepting}>
          Kabul et
        </Button>
      </div>
    </div>
  );
}

/** Oyuncu satırı: çevrimiçi listesi, arama sonucu, arkadaşlar. */
export function DuelPlayerRow({
  name,
  avatarUrl,
  online = false,
  note,
  noteTone = "soft",
  action,
  divider = false,
}: {
  name: string;
  avatarUrl: string | null;
  online?: boolean;
  note: string;
  noteTone?: "soft" | "accent";
  action?: ReactNode;
  divider?: boolean;
}) {
  return (
    <li
      className={cn(
        "flex min-h-16 items-center gap-3 px-4 py-3",
        divider && "border-t border-line",
      )}
    >
      <DuelAvatar
        name={name}
        avatarUrl={avatarUrl}
        size={40}
        ring={online ? "success" : "none"}
      />
      <div className="min-w-0 flex-1">
        <Text variant="subhead" className="truncate">
          {name}
          {online ? <span className="sr-only"> · çevrimiçi</span> : null}
        </Text>
        <Text
          variant="bodySm"
          tone={noteTone === "accent" ? "accentInk" : "soft"}
          className="truncate"
        >
          {note}
        </Text>
      </div>
      {action}
    </li>
  );
}

/** Oyuncunun kısa künyesi: "Lig 1.204 · %63 kazanma". */
export function playerNote(p: {
  rating: number;
  winRate: number | null;
  invited?: boolean;
  inMatch?: boolean;
}): string {
  if (p.invited) return "Davet gönderildi";
  if (p.inMatch) return "Şu an maçta";
  return `Lig ${points(p.rating)}${p.winRate == null ? " · ilk maçları" : ` · %${p.winRate} kazanma`}`;
}

export { mmss, points, seconds1, signed };
