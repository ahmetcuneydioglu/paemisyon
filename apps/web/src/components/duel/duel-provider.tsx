"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

/**
 * Düello veri sağlayıcısı (Doc 59/01 §4). Web'de sunucu durumu çoğunlukla RSC ile okunur; düello
 * canlıdır (yoklama + Realtime), bu yüzden kendi sorgu önbelleğini taşır. Düello sayfaları ve
 * kabuktaki davet şeridi bu sağlayıcının altında durur.
 */
export function DuelProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: true } },
      }),
  );
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
