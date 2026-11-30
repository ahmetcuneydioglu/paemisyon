import type { Metadata } from "next";
import { DuelProvider } from "@/components/duel/duel-provider";
import { DuelReview } from "@/components/duel/duel-review";

export const metadata: Metadata = {
  title: "Düello · yanlış ve boşlar",
  robots: { index: false },
};

export default async function DuelloIncelemePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <DuelProvider>
      <DuelReview id={id} />
    </DuelProvider>
  );
}
