import type { Metadata } from "next";
import { DuelHub } from "@/components/duel/duel-hub";
import { DuelProvider } from "@/components/duel/duel-provider";

export const metadata: Metadata = { title: "Düello", robots: { index: false } };

/** Düello merkezi (Doc 59/01). Veri istemcide okunur: canlıdır (yoklama + Realtime). */
export default function DuelloPage() {
  return (
    <DuelProvider>
      <DuelHub />
    </DuelProvider>
  );
}
