"use client";

import type { RealtimeChannel } from "@supabase/supabase-js";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
import { duelKeys } from "./duel-queries";

export type DuelInboxEvent =
  | { event: "matched"; matchId: string }
  | {
      event:
        | "invite"
        | "invite_declined"
        | "invite_cancelled"
        | "invite_accepted"
        | "kicked";
    };

/**
 * Kişisel kanal TEK aboneliktir: kabuk geneli davet şeridi ile düello ekranları
 * aynı anda dinler; her biri ayrı kanal açsaydı biri kapanırken ötekinin aboneliği de düşerdi.
 * İlk dinleyici kanalı açar, son dinleyici ayrılınca kanal kapanır.
 */
type InboxListener = (e: DuelInboxEvent) => void;
const inbox: {
  userId: string | null;
  channel: RealtimeChannel | null;
  listeners: Set<InboxListener>;
  up: boolean;
  upListeners: Set<() => void>;
} = {
  userId: null,
  channel: null,
  listeners: new Set(),
  up: false,
  upListeners: new Set(),
};
const INBOX_EVENTS = [
  "matched",
  "invite",
  "invite_declined",
  "invite_cancelled",
  "invite_accepted",
  "kicked",
] as const;
function setInboxUp(up: boolean) {
  if (inbox.up === up) return;
  inbox.up = up;
  for (const l of inbox.upListeners) l();
}
const inboxUp = () => inbox.up;
function subscribeInboxUp(l: () => void) {
  inbox.upListeners.add(l);
  return () => void inbox.upListeners.delete(l);
}
function closeInbox() {
  if (inbox.channel) void supabaseBrowser().removeChannel(inbox.channel);
  inbox.channel = null;
  inbox.userId = null;
  setInboxUp(false);
}
function openInbox(userId: string) {
  if (inbox.channel && inbox.userId === userId) return;
  closeInbox();
  const supabase = supabaseBrowser();
  void supabase.realtime.setAuth();
  const channel = supabase.channel(`duel-user:${userId}`, {
    config: { private: true },
  });
  for (const event of INBOX_EVENTS) {
    channel.on("broadcast", { event }, ({ payload }) => {
      const e: DuelInboxEvent =
        event === "matched"
          ? {
              event,
              matchId: String((payload as { matchId?: string })?.matchId ?? ""),
            }
          : { event };
      for (const l of [...inbox.listeners]) l(e);
    });
  }
  channel.subscribe((status) => setInboxUp(status === "SUBSCRIBED"));
  inbox.channel = channel;
  inbox.userId = userId;
}

/**
 * Kişisel kanal: eşleşme bulundu, davet geldi/yanıtlandı. Yalnız haber verir; içerik sunucudan
 * (GET /me/duel, /me/duel/invitations) okunur. Dönen değer kanalın AÇIK olup olmadığıdır: kapalıysa
 * çağıran seyrek yoklamaya düşer.
 */
export function useDuelInbox(
  userId: string | null | undefined,
  onEvent?: (e: DuelInboxEvent) => void,
): boolean {
  const qc = useQueryClient();
  const handler = useRef(onEvent);
  const up = useSyncExternalStore(subscribeInboxUp, inboxUp, () => false);
  useEffect(() => {
    handler.current = onEvent;
  }, [onEvent]);
  useEffect(() => {
    if (!userId) return;
    const listener: InboxListener = (e) => {
      void qc.invalidateQueries({ queryKey: duelKeys.hub });
      void qc.invalidateQueries({ queryKey: duelKeys.queue });
      void qc.invalidateQueries({ queryKey: duelKeys.invitations });
      // Bugün'deki Düello kartı koç özetinden beslenir: davet gelince/kapanınca o da yenilenir.
      if (e.event !== "matched" && e.event !== "kicked")
        void qc.invalidateQueries({ queryKey: ["me", "coach"] });
      handler.current?.(e);
    };
    inbox.listeners.add(listener);
    openInbox(userId);
    return () => {
      inbox.listeners.delete(listener);
      if (inbox.listeners.size === 0) closeInbox();
    };
  }, [userId, qc]);
  return up;
}
