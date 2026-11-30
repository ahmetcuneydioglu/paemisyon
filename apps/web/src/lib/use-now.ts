"use client";

import { useEffect, useState } from "react";

/**
 * Akan "şimdi" (ms). Sayaçlar birikimli saymaz: her çizimde saatten hesaplar, böylece arka plan
 * sekmesinde kısılan zamanlayıcı sayacı kaydırmaz. `running` kapalıyken zamanlayıcı kurulmaz.
 * Dönen değer sunucu çiziminde de üretilir; ondan türeyen metin yalnız tarayıcıda çizilmelidir
 * (canlı maç durumu zaten istemcide gelir).
 */
export function useNow(intervalMs: number, running = true): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    tick();
    const t = setInterval(tick, intervalMs);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [intervalMs, running]);
  return now;
}
