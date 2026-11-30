import type { Metadata } from "next";
import { DuelProvider } from "@/components/duel/duel-provider";
import { DuelStats } from "@/components/duel/duel-stats";

export const metadata: Metadata = {
  title: "Düello istatistikleri",
  robots: { index: false },
};

export default function Page() {
  return (
    <DuelProvider>
      <DuelStats />
    </DuelProvider>
  );
}
