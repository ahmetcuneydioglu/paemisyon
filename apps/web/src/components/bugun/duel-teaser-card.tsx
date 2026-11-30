import Link from "next/link";
import { ChevronRight, Swords } from "lucide-react";
import { cn } from "@/lib/cn";
import { points } from "@/lib/duel";
import type { DuelTeaser } from "@/lib/public-api";

/**
 * Bugün'deki Düello kartı (Doc 59 §10 · Figma 60; Expo `DuelTeaserCard`). Üç durum sunucudan gelir:
 * rakip bul · davet var · hak doldu. Cümleler ve lig puanı `/me/coach` → `duel` alanındandır; alan
 * yoksa (düello kapalı) kart hiç çizilmez. Kartın tamamı düello merkezine bağlantıdır; daveti kabul
 * etmek merkezdeki davet kartından ya da kabuktaki şeritten yapılır.
 */
export function DuelTeaserCard({ data }: { data: DuelTeaser }) {
  const invite = data.state === "invite";
  const limit = data.state === "limit";
  const ust = invite ? data.line : data.subtitle;
  const alt = invite ? "Davet bekliyor · cevaplamak için aç" : data.line;
  const eylem = invite ? "Daveti gör" : limit ? "Premium" : "Rakip bul";
  return (
    <section aria-label="Düello" className="flex flex-col gap-2">
      <h2 className="type-label inline-flex items-center gap-1.5 text-ink-subtle">
        <Swords size={12} aria-hidden /> Düello
      </h2>
      <Link
        href={limit ? "/premium" : "/duello"}
        aria-label={`Düello. ${ust}. Lig puanı ${points(data.rating)}. ${alt}. ${eylem}`}
        className={cn(
          "tk-interactive flex flex-col gap-3 rounded-card border p-4",
          invite
            ? "border-accent/60 bg-accent-soft"
            : "border-line bg-surface hover:bg-surface-alt/40",
        )}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-control text-accent-ink",
              invite ? "bg-surface" : "bg-accent-soft",
            )}
          >
            <Swords size={22} strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="type-subhead text-ink">Düello</p>
            <p
              className={cn(
                "type-body-sm line-clamp-2",
                invite ? "text-accent-ink" : "text-ink-soft",
              )}
            >
              {ust}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="type-stat tabular text-ink">{points(data.rating)}</p>
            <p className="type-label text-ink-subtle">Lig puanı</p>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center gap-3 border-t pt-3",
            invite ? "border-accent/30" : "border-line",
          )}
        >
          <p
            className={cn(
              "type-body-sm flex min-w-0 flex-1 items-center gap-2",
              limit ? "text-ink-soft" : invite ? "text-accent-ink" : "text-ink",
            )}
          >
            {data.state === "find" ? (
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full bg-success"
              />
            ) : null}
            <span className="line-clamp-2">{alt}</span>
          </p>
          <span className="type-body-sm inline-flex shrink-0 items-center gap-1 font-semibold text-accent-ink">
            {eylem}
            <ChevronRight size={16} aria-hidden />
          </span>
        </div>
      </Link>
    </section>
  );
}
