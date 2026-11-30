"use client";

import { useQuery } from "@tanstack/react-query";
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Shuffle,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button, Dialog, Skeleton, Text, TextField } from "@/components/ui";
import { apiClient } from "@/lib/api-client";
import { cn } from "@/lib/cn";
import type { DuelScope } from "@/lib/duel";

/** Seçilen kapsam + ekranda yazan adı. Ad yalnız gösterimdir; sunucuya `kind` ve `id` gider. */
export type PickedScope = DuelScope & { label: string };
export const MIXED_SCOPE: PickedScope = {
  kind: "mixed",
  id: null,
  label: "Karışık",
};

/** Adayın sınavı (sunucudaki profilden). Konu seçimi ve arama metni bununla kurulur. */
export function useDuelModule(enabled = true) {
  return useQuery({
    queryKey: ["duel", "module"] as const,
    queryFn: () =>
      apiClient<{ module: { id: string; name: string } | null }>(
        "/me/study",
      ).then((s) => s.module),
    enabled,
    staleTime: 10 * 60_000,
  });
}

function ScopeRow({
  icon,
  title,
  note,
  selected = false,
  chevron = false,
  onClick,
}: {
  icon?: ReactNode;
  title: string;
  note?: string;
  selected?: boolean;
  chevron?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={chevron ? undefined : selected}
      className={cn(
        "tk-interactive flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-control border px-4 py-2 text-left",
        selected
          ? "border-accent bg-accent-soft"
          : "border-line bg-surface hover:border-ink-soft",
      )}
    >
      {icon ? <span className="shrink-0 text-ink-soft">{icon}</span> : null}
      <span className="min-w-0 flex-1">
        <span className="type-subhead block text-ink">{title}</span>
        {note ? (
          <span className="type-body-sm block text-ink-soft">{note}</span>
        ) : null}
      </span>
      {selected ? (
        <Check size={18} aria-hidden className="shrink-0 text-accent-ink" />
      ) : null}
      {chevron ? (
        <ChevronRight
          size={18}
          aria-hidden
          className="shrink-0 text-ink-soft"
        />
      ) : null}
    </button>
  );
}

/** Konu seçimi: Karışık · dersin tamamı · tek konu. Dersler ve konular katalogdan (sunucu) gelir. */
export function DuelScopeDialog({
  open,
  onClose,
  value,
  onPick,
}: {
  open: boolean;
  onClose: () => void;
  value: PickedScope;
  onPick: (s: PickedScope) => void;
}) {
  const [course, setCourse] = useState<{ id: string; name: string } | null>(
    null,
  );
  const moduleId = useDuelModule(open).data?.id ?? null;
  const courses = useQuery({
    queryKey: ["duel", "courses", moduleId] as const,
    queryFn: () =>
      apiClient<{ id: string; name: string }[]>(
        `/catalog/modules/${moduleId}/courses`,
      ),
    enabled: open && !!moduleId,
    staleTime: 5 * 60_000,
  });
  const topics = useQuery({
    queryKey: ["duel", "topics", course?.id] as const,
    queryFn: () =>
      apiClient<{ topics: { id: string; name: string }[] }>(
        `/catalog/courses/${course!.id}/topics`,
      ),
    enabled: open && !!course,
    staleTime: 60_000,
  });
  const close = () => {
    setCourse(null);
    onClose();
  };
  const pick = (s: PickedScope) => {
    onPick(s);
    close();
  };
  return (
    <Dialog
      open={open}
      onClose={close}
      title={course ? course.name : "Konu seç"}
    >
      <div className="flex max-h-[60vh] flex-col gap-2 overflow-y-auto">
        {course ? (
          <>
            <button
              type="button"
              onClick={() => setCourse(null)}
              className="tk-interactive type-subhead flex min-h-11 cursor-pointer items-center gap-1 self-start rounded-control pr-2 text-accent-ink"
            >
              <ChevronLeft size={18} aria-hidden />
              Dersler
            </button>
            <ScopeRow
              icon={<BookOpen size={20} aria-hidden />}
              title="Dersin tamamı"
              selected={value.kind === "course" && value.id === course.id}
              onClick={() =>
                pick({ kind: "course", id: course.id, label: course.name })
              }
            />
            {topics.isPending ? <Skeleton className="h-14" /> : null}
            {topics.isError ? (
              <Text variant="bodySm" tone="danger">
                Konular yüklenemedi.
              </Text>
            ) : null}
            {(topics.data?.topics ?? []).map((t) => (
              <ScopeRow
                key={t.id}
                title={t.name}
                selected={value.kind === "topic" && value.id === t.id}
                onClick={() => pick({ kind: "topic", id: t.id, label: t.name })}
              />
            ))}
          </>
        ) : (
          <>
            <Text variant="bodySm" tone="soft">
              Rakibin de aynı seçimi yapmış olmalı; dar konuda eşleşme
              uzayabilir.
            </Text>
            <ScopeRow
              icon={<Shuffle size={20} aria-hidden />}
              title="Karışık"
              note="Sınavının bütün dersleri · en hızlı eşleşme"
              selected={value.kind === "mixed"}
              onClick={() => pick(MIXED_SCOPE)}
            />
            <Text variant="label" tone="subtle" className="mt-2">
              Derse göre
            </Text>
            {courses.isPending && moduleId ? (
              <Skeleton className="h-14" />
            ) : null}
            {courses.isError ? (
              <Text variant="bodySm" tone="danger">
                Dersler yüklenemedi.
              </Text>
            ) : null}
            {(courses.data ?? []).map((c) => (
              <ScopeRow
                key={c.id}
                icon={<BookOpen size={20} aria-hidden />}
                title={c.name}
                note={
                  value.kind !== "mixed" &&
                  (value.id === c.id || value.label === c.name)
                    ? "Seçili"
                    : undefined
                }
                chevron
                onClick={() => setCourse({ id: c.id, name: c.name })}
              />
            ))}
          </>
        )}
      </div>
    </Dialog>
  );
}

/** Kodla oyna: kod üret (bekleme ekranına geçer) ya da gelen kodu gir. */
export function DuelCodeDialog({
  open,
  onClose,
  onCreate,
  onJoin,
  creating,
  joining,
  error,
}: {
  open: boolean;
  onClose: () => void;
  /** Verilmezse yalnız kod girilir (salon). */
  onCreate?: () => void;
  onJoin: (code: string) => void;
  creating: boolean;
  joining: boolean;
  error: string | null;
}) {
  const [code, setCode] = useState("");
  const temiz = code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={onCreate ? "Kodla oyna" : "Kodla katıl"}
      size="sm"
    >
      <form
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (temiz.length >= 4) onJoin(temiz);
        }}
      >
        <TextField
          label={onCreate ? "Arkadaşının kodu" : "Salon kodu"}
          placeholder="S4K D9P"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          maxLength={12}
          error={error}
        />
        <Button
          type="submit"
          loading={joining}
          disabled={temiz.length < 4 || creating}
        >
          Koda katıl
        </Button>
        {onCreate ? (
          <>
            <div className="flex items-center gap-3" aria-hidden>
              <span className="h-px flex-1 bg-line" />
              <span className="type-body-sm text-ink-subtle">ya da</span>
              <span className="h-px flex-1 bg-line" />
            </div>
            <Button
              type="button"
              variant="secondary"
              loading={creating}
              disabled={joining}
              onClick={onCreate}
            >
              Kod üret ve arkadaşını bekle
            </Button>
            <Text variant="bodySm" tone="soft" className="text-center">
              Kod tek kullanımlıktır; arkadaşın girdiği an geri sayım başlar.
            </Text>
          </>
        ) : null}
      </form>
    </Dialog>
  );
}
