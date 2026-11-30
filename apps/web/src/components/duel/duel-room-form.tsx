"use client";

import { BookOpen, ChevronRight, Crown } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Button, Notice, Skeleton, Text, TextField } from "@/components/ui";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { DuelScopeDialog, MIXED_SCOPE, type PickedScope } from "./duel-dialogs";
import { useDuelActions, useDuelHub } from "./duel-queries";

/**
 * Salon kur (Doc 59 · Figma 21). Seçenek kümeleri (soru sayısı, süre, oyuncu sınırı) sunucudaki
 * kurallardan (`/me/duel` → rules.room) gelir; istemci sabit liste taşımaz. Uygunsuz ad sunucuda
 * reddedilir ve mesajı aynen gösterilir.
 */
export function DuelRoomForm() {
  const router = useRouter();
  const hub = useDuelHub();
  const act = useDuelActions();
  const r = hub.data?.rules.room;
  const [name, setName] = useState("");
  const [isPublic, setPublic] = useState(true);
  const [scope, setScope] = useState<PickedScope>(MIXED_SCOPE);
  const [count, setCount] = useState<number | null>(null);
  const [secs, setSecs] = useState<number | null>(null);
  const [max, setMax] = useState<number | null>(null);
  const [konuAcik, setKonuAcik] = useState(false);
  const [hata, setHata] = useState<string | null>(null);
  const ad = name.replace(/\s+/g, " ").trim();
  const adHata = ad.length > 0 && ad.length < 3 ? "En az 3 karakter." : null;
  const questionCount = count ?? r?.questionCounts[0] ?? 10;
  // Varsayılan süre sunucunun 1'e 1 süresidir (listede varsa); yoksa ortadaki seçenek.
  const varsayilanSure = hub.data?.rules.duel.secondsPerQuestion;
  const secondsPerQuestion =
    secs ??
    (varsayilanSure != null && r?.secondsOptions.includes(varsayilanSure)
      ? varsayilanSure
      : (r?.secondsOptions[1] ?? r?.secondsOptions[0] ?? 30));
  const maxPlayers = max ?? r?.maxPlayers ?? 8;
  const players = r
    ? Array.from(
        { length: r.maxPlayers - r.minPlayers + 1 },
        (_, i) => r.minPlayers + i,
      )
    : [];
  const kur = () => {
    setHata(null);
    act.createRoom.mutate(
      {
        name: ad,
        isPublic,
        scopeKind: scope.kind,
        ...(scope.id ? { scopeId: scope.id } : {}),
        questionCount,
        secondsPerQuestion,
        maxPlayers,
      },
      {
        onSuccess: (m) => router.replace(`/duello/mac/${m.matchId}`),
        onError: (e) => setHata(e.message),
      },
    );
  };
  return (
    <form
      className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-6 md:py-8"
      onSubmit={(e) => {
        e.preventDefault();
        if (ad.length >= 3 && r) kur();
      }}
    >
      <header className="flex flex-col gap-1">
        <Link
          href="/duello"
          className="tk-interactive type-body-sm self-start rounded-control text-accent-ink hover:underline"
        >
          ← Düello
        </Link>
        <Text variant="title">Salon kur</Text>
        <Text variant="body" tone="soft">
          Kurduğun salonu sen başlatırsın; hızlı salon kendiliğinden başlar.
        </Text>
      </header>
      <TextField
        label="Salon adı"
        placeholder="Örn. Gece Nöbeti"
        value={name}
        onChange={(e) => setName(e.target.value)}
        maxLength={24}
        error={adHata}
        hint={`${ad.length} / 24`}
      />
      <Field label="Kimler girebilir">
        <SegmentedControl
          fill
          label="Kimler girebilir"
          value={isPublic ? "acik" : "ozel"}
          onChange={(v) => setPublic(v === "acik")}
          options={[
            { value: "acik", label: "Herkese açık" },
            { value: "ozel", label: "Özel (kodla)" },
          ]}
        />
        <Text variant="bodySm" tone="soft">
          {isPublic
            ? "Aynı sınava hazırlanan adaylar açık salonlar listesinde görür."
            : "Listede görünmez; yalnız kodu bilen ya da davet edilen girer."}
        </Text>
      </Field>
      <Field label="Konu">
        <button
          type="button"
          onClick={() => setKonuAcik(true)}
          aria-label={`Konu: ${scope.label}. Değiştir`}
          className="tk-interactive flex min-h-[52px] cursor-pointer items-center gap-3 rounded-control border border-line bg-surface px-4 py-2 text-left hover:border-ink-soft"
        >
          <BookOpen
            size={20}
            strokeWidth={1.75}
            aria-hidden
            className="shrink-0 text-ink-soft"
          />
          <span className="type-subhead min-w-0 flex-1 truncate text-ink">
            {scope.label}
          </span>
          <span className="type-body-sm text-accent-ink">Değiştir</span>
          <ChevronRight size={18} aria-hidden className="text-ink-soft" />
        </button>
      </Field>
      {r ? (
        <>
          <Field label="Soru sayısı">
            <SegmentedControl
              fill
              label="Soru sayısı"
              value={questionCount}
              onChange={setCount}
              options={r.questionCounts.map((n) => ({
                value: n,
                label: String(n),
              }))}
            />
          </Field>
          <Field label="Soru başına süre">
            <SegmentedControl
              fill
              label="Soru başına süre"
              value={secondsPerQuestion}
              onChange={setSecs}
              options={r.secondsOptions.map((n) => ({
                value: n,
                label: `${n} sn`,
              }))}
            />
          </Field>
          <Field label="Oyuncu kapasitesi">
            <SegmentedControl
              fill
              label="Oyuncu kapasitesi"
              value={maxPlayers}
              onChange={setMax}
              options={players.map((n) => ({ value: n, label: String(n) }))}
            />
          </Field>
        </>
      ) : hub.isError ? (
        <Notice tone="error" title="Kurallar yüklenemedi">
          {hub.error.message}
        </Notice>
      ) : (
        <Skeleton className="h-40" radius="card" />
      )}
      {hata ? <Notice tone="error">{hata}</Notice> : null}
      <div className="flex flex-col gap-2">
        <Button
          type="submit"
          size="lg"
          leadingIcon={<Crown size={20} aria-hidden />}
          disabled={ad.length < 3 || !r}
          loading={act.createRoom.isPending}
        >
          Salonu kur
        </Button>
        <Text variant="bodySm" tone="soft" className="text-center">
          Kuran kişi başkan olur. En az {r?.minPlayers ?? 3} kişi hazır olunca
          oyunu başlatırsın.
        </Text>
      </div>
      <DuelScopeDialog
        open={konuAcik}
        onClose={() => setKonuAcik(false)}
        value={scope}
        onPick={setScope}
      />
    </form>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Text variant="label" tone="subtle">
        {label}
      </Text>
      {children}
    </div>
  );
}
