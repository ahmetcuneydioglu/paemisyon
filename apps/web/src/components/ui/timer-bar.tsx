import { cn } from "@/lib/cn";

/**
 * Süre çubuğu: kalan oran (1 → 0) soldan sağa boşalır. `CountdownRing` ile aynı değerlerden
 * beslenir; süreyi sayaç duyurduğu için ekran okuyucuya gizlidir. Hareket azaltmada geçiş yok.
 */
export function TimerBar({
  fraction,
  urgent = false,
  height = 6,
  className,
}: {
  fraction: number;
  urgent?: boolean;
  height?: number;
  className?: string;
}) {
  const pct = Math.max(0, Math.min(1, fraction));
  return (
    <div
      aria-hidden
      className={cn(
        "w-full overflow-hidden rounded-pill bg-surface-alt",
        className,
      )}
      style={{ height }}
    >
      <div
        className={cn(
          "h-full rounded-pill transition-[width] duration-100 ease-linear motion-reduce:transition-none",
          urgent ? "bg-danger" : "bg-accent",
        )}
        style={{ width: `${pct * 100}%` }}
      />
    </div>
  );
}
