import type { Metadata } from "next";
import { DuelProvider } from "@/components/duel/duel-provider";
import { DuelRoomForm } from "@/components/duel/duel-room-form";

export const metadata: Metadata = {
  title: "Salon kur",
  robots: { index: false },
};

export default function SalonKurPage() {
  return (
    <DuelProvider>
      <DuelRoomForm />
    </DuelProvider>
  );
}
