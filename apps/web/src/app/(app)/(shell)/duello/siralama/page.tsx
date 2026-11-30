import type { Metadata } from "next";
import { DuelProvider } from "@/components/duel/duel-provider";
import { DuelLeaderboard } from "@/components/duel/duel-leaderboard";

export const metadata: Metadata = {
  title: "Düello sıralaması",
  robots: { index: false },
};

export default function Page() {
  return (
    <DuelProvider>
      <DuelLeaderboard />
    </DuelProvider>
  );
}
