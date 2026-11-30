import type { Metadata } from "next";
import { DuelMatch } from "@/components/duel/duel-match";
import { DuelProvider } from "@/components/duel/duel-provider";

export const metadata: Metadata = {
  title: "Düello maçı",
  robots: { index: false },
};

/** Maç ekranı — L3 Odak (sidebar yok). Yüz sunucudaki `phase`'e göre çizilir. */
export default async function DuelloMacPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <DuelProvider>
      {/* `key`: rövanşta aynı rota yeni maçla açılır; önceki maçın yerel durumu taşınmasın. */}
      <DuelMatch key={id} id={id} />
    </DuelProvider>
  );
}
