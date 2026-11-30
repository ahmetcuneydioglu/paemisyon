import { cn } from "@/lib/cn";

/**
 * Halka sayaç: ortada kalan saniye, çevrede kalan oran (1 → 0). Değerleri ÇAĞIRAN verir (sunucu
 * saatine göre hesaplanmış); bileşen saymaz, yalnız çizer. Son saniyelerde `urgent` ile dikkat
 * rengine geçer (renk tek başına değil: rakam da kalınlaşır). Hareket azaltmada geçiş yok.
 */
export function CountdownRing({
  seconds,
  fraction,
  urgent = false,
  size = 72,
  label = "Kalan süre",
  className,
}: {
  seconds: number;
  /** Kalan / toplam, 0..1. */
  fraction: number;
  urgent?: boolean;
  size?: number;
  label?: string;
  className?: string;
}) {
  const stroke = Math.max(3, Math.round(size / 18));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, fraction));
  return (
    <div
      role="timer"
      aria-label={`${label}: ${seconds} saniye`}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-hidden
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          className="stroke-surface-alt"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className={cn(
            "transition-[stroke-dashoffset] duration-100 ease-linear motion-reduce:transition-none",
            urgent ? "stroke-danger" : "stroke-accent",
          )}
        />
      </svg>
      <span
        aria-hidden
        className={cn(
          "tabular absolute font-display leading-none",
          urgent ? "font-bold text-danger-ink" : "font-semibold text-ink",
        )}
        style={{ fontSize: Math.round(size * 0.36) }}
      >
        {seconds}
      </span>
    </div>
  );
}
