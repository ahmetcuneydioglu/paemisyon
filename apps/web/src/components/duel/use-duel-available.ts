"use client";

import { useSyncExternalStore } from "react";
import { ApiClientError, apiClient } from "@/lib/api-client";

/**
 * Düello bu kullanıcıya açık mı? (bayrak + rol; karar sunucuda — Doc 59/01 §4 "Görünürlük").
 * Kabuk (sidebar, ⌘K) sorgu sağlayıcısının DIŞINDA olduğundan kendi küçük deposunu kullanır.
 * Davet ucuna sorulur: merkez ucunun aksine "çevrimiçiyim" sinyali vermez, yani sayfa gezmek
 * kişiyi düello listesinde çevrimiçi göstermez. Sekme oturumu boyunca bir kez sorulur.
 */
const KEY = "duel.available";
let value: boolean | null = null;
let asked = false;
const listeners = new Set<() => void>();
const set = (v: boolean) => {
  value = v;
  try {
    sessionStorage.setItem(KEY, v ? "1" : "0");
  } catch {
    /* depolama kapalı: yalnız bellekte kalır */
  }
  for (const l of listeners) l();
};
function ask() {
  if (asked) return;
  asked = true;
  try {
    const cached = sessionStorage.getItem(KEY);
    if (cached != null) value = cached === "1";
  } catch {
    /* yoksay */
  }
  apiClient("/me/duel/invitations")
    .then(() => set(true))
    .catch((e) => {
      // Yalnız kesin "kapalı" cevabı gizler; ağ hatasında önceki bilgi korunur.
      if (e instanceof ApiClientError && (e.status === 404 || e.status === 403))
        set(false);
    });
}
function subscribe(l: () => void) {
  listeners.add(l);
  ask();
  return () => void listeners.delete(l);
}

export function useDuelAvailable(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => value === true,
    () => false,
  );
}
