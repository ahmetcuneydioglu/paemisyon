"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  Badge,
  CountdownRing,
  SelectMenu,
  Text,
  TimerBar,
} from "@/components/ui";
import { clockView } from "@/lib/duel";
import { useNow } from "@/lib/use-now";
import { DuelProvider } from "./duel-provider";
import { useDuelEnabled } from "./duel-queries";
import { useDuelInbox } from "./use-duel-inbox";
import { useMyId } from "./use-my-id";

const SORU_MS = 20_000;
const abone = () => () => {};

/** Tasarım galerisi (yalnız admin/beta): düello için kite eklenenler ve canlı bağlantı göstergesi. */
export function DuelGallery() {
  const [donem, setDonem] = useState<"week" | "month" | "all">("week");
  // Örnek sayaç: gerçek maçtaki gibi saatten hesaplanır, yirmi saniyede bir baştan başlar.
  // Saat sunucuda ve tarayıcıda farklıdır: canlı örnek yalnız tarayıcıda çizilir (hidrasyon uyumu).
  const tarayici = useSyncExternalStore(
    abone,
    () => true,
    () => false,
  );
  const now = useNow(100, tarayici);
  const view = useMemo(() => {
    const start = Math.floor(now / SORU_MS) * SORU_MS;
    return clockView(
      {
        phase: "question",
        phaseStartedAt: new Date(start).toISOString(),
        phaseEndsAt: new Date(start + SORU_MS).toISOString(),
        offsetMs: 0,
      },
      now,
    );
  }, [now]);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-6">
        <SelectMenu
          label="Dönem"
          value={donem}
          onChange={setDonem}
          options={[
            { value: "week", label: "Haftalık" },
            { value: "month", label: "Aylık" },
            { value: "all", label: "Tüm zamanlar" },
          ]}
        />
        {tarayici ? (
          <CountdownRing
            seconds={view.seconds}
            fraction={view.fraction}
            urgent={view.urgent}
          />
        ) : null}
        <CountdownRing seconds={3} fraction={0.15} urgent size={56} />
        <CountdownRing seconds={0} fraction={0} size={56} />
      </div>
      <div className="flex max-w-xl flex-col gap-3">
        {tarayici ? (
          <TimerBar fraction={view.fraction} urgent={view.urgent} />
        ) : null}
        <TimerBar fraction={0.15} urgent />
      </div>
      <DuelProvider>
        <RealtimeProbe />
      </DuelProvider>
    </div>
  );
}

/**
 * Canlı bağlantı göstergesi: kişisel kanal (`duel-user:<id>`) bu tarayıcıda açılabiliyor mu?
 * Oyun yoklamayla da yürür; bu yalnız Realtime'ın web oturumuyla (çerez) bağlandığını gösterir.
 */
function RealtimeProbe() {
  const enabled = useDuelEnabled();
  const myId = useMyId();
  const up = useDuelInbox(enabled ? myId : null);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Text variant="bodySm" tone="soft">
        Düello canlı bağlantısı
      </Text>
      <Badge tone={enabled ? "success" : "neutral"}>
        {enabled ? "Düello açık" : "Düello kapalı"}
      </Badge>
      <Badge tone={up ? "success" : "warning"}>
        {up ? "Kişisel kanal bağlı" : "Kanal kapalı · yoklama"}
      </Badge>
    </div>
  );
}
