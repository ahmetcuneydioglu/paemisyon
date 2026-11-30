"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Notice } from "@/components/ui";
import { useNow } from "@/lib/use-now";
import { DuelInviteCard } from "./duel-kit";
import { DuelProvider } from "./duel-provider";
import { useDuelActions, useDuelInvitations } from "./duel-queries";
import { useDuelAvailable } from "./use-duel-available";
import { useDuelInbox } from "./use-duel-inbox";
import { useMyId } from "./use-my-id";

/** Düello merkezinde davet zaten listede kart olarak durur; şerit orada ikinci kez çıkmaz. */
const HUB_PATH = "/duello";

/**
 * Kabuk geneli davet şeridi (Doc 59 §10, 59/01 §3). Kabukta yaşar: kullanıcı hangi bölgede olursa
 * olsun gelen düello/salon daveti üstte çıkar; "Kabul et" maçı açar. Odak sayfaları (seans, deneme,
 * maç) kabuğun dışındadır — sınav ortasında davet çıkmaz.
 *  · Haber kişisel Realtime kanalından gelir; kanal kapalıysa dakikada bir yoklanır, sekme öne
 *    gelince hemen yenilenir. Bu yoklama "çevrimiçiyim" sinyali vermez.
 *  · Düello kapalıysa hiçbir şey yapmaz: kanal açılmaz, istek atılmaz.
 */
export function DuelInviteHost() {
  const available = useDuelAvailable();
  if (!available) return null;
  return (
    <DuelProvider>
      <Strip />
    </DuelProvider>
  );
}

function Strip() {
  const router = useRouter();
  const pathname = usePathname();
  const myId = useMyId();
  const up = useDuelInbox(myId);
  const q = useDuelInvitations(true, !up);
  const act = useDuelActions();
  const [gizli, setGizli] = useState<ReadonlySet<string>>(new Set());
  const [hata, setHata] = useState<string | null>(null);
  const gelen = q.data?.incoming ?? [];
  const now = useNow(1000, gelen.length > 0);
  const refetch = q.refetch;
  useEffect(() => {
    const wake = () => {
      if (document.visibilityState === "visible") void refetch();
    };
    document.addEventListener("visibilitychange", wake);
    return () => document.removeEventListener("visibilitychange", wake);
  }, [refetch]);
  useEffect(() => {
    if (!hata) return;
    const t = setTimeout(() => setHata(null), 6000);
    return () => clearTimeout(t);
  }, [hata]);
  const dv =
    pathname === HUB_PATH
      ? undefined
      : gelen.find(
          (d) => !gizli.has(d.id) && Date.parse(d.expiresAt) - now > 0,
        );
  if (!dv && !hata) return null;
  const kapat = (id: string) => setGizli((s) => new Set(s).add(id));
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-16 z-40 flex justify-center px-4"
      aria-live="polite"
    >
      <div className="pointer-events-auto w-full max-w-[560px]">
        {dv ? (
          <DuelInviteCard
            name={dv.name}
            avatarUrl={dv.avatarUrl}
            room={!!dv.roomId}
            remainingMs={Date.parse(dv.expiresAt) - now}
            accepting={act.respond.isPending}
            onAccept={() =>
              act.respond.mutate(
                { id: dv.id, accept: true },
                {
                  onSuccess: (r) => {
                    kapat(dv.id);
                    if (r.matchId) router.push(`/duello/mac/${r.matchId}`);
                  },
                  onError: (e) => {
                    kapat(dv.id);
                    setHata(e.message);
                  },
                },
              )
            }
            onDecline={() => {
              kapat(dv.id);
              act.respond.mutate({ id: dv.id, accept: false });
            }}
          />
        ) : hata ? (
          <Notice tone="error" title="Davet kabul edilemedi">
            {hata}
          </Notice>
        ) : null}
      </div>
    </div>
  );
}
