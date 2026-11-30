"use client";

import { ChevronRight, ScrollText } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FocusFrame } from "@/components/shell/focus-frame";
import {
  Button,
  Card,
  EmptyState,
  Notice,
  QuestionOption,
  QuestionStem,
  Skeleton,
  Text,
  type QuestionOptionState,
} from "@/components/ui";
import { seconds1 } from "@/lib/duel";
import { useDuelReview } from "./duel-queries";

/**
 * Yanlış ve boşlar (Doc 59 · Figma 30): biten maçta yanlış ya da boş bıraktığım sorular. Açıklama ve
 * madde bağı soru bankasındaki kayıttır; düello için ayrıca içerik yazılmaz. Kaynak etiketi yok.
 */
export function DuelReview({ id }: { id: string }) {
  const router = useRouter();
  const q = useDuelReview(id);
  const [i, setI] = useState(0);
  const items = q.data?.items ?? [];
  const it = items[Math.min(i, Math.max(0, items.length - 1))];
  const last = i >= items.length - 1;
  const back = `/duello/mac/${id}`;
  const state = (optionId: string): QuestionOptionState =>
    !it
      ? "disabled"
      : optionId === it.correctOptionId
        ? "missed"
        : optionId === it.myOptionId
          ? "incorrect"
          : "disabled";
  const ref = it?.relatedArticleRef ?? null;
  return (
    <FocusFrame
      context="Düello · yanlış ve boşlar"
      exitHref={back}
      timer={
        items.length > 0 ? (
          <span aria-label={`${i + 1}. soru, toplam ${items.length}`}>
            {i + 1} / {items.length}
          </span>
        ) : undefined
      }
    >
      {q.isPending ? (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-24" radius="card" />
          <Skeleton className="h-14" radius="card" />
          <Skeleton className="h-14" radius="card" />
        </div>
      ) : q.isError ? (
        <Notice tone="error" title="İnceleme açılamadı">
          {q.error.message}
        </Notice>
      ) : !it ? (
        <EmptyState
          icon={ScrollText}
          title="Yanlışın ve boşun yok"
          body="Bu maçta bütün soruları doğru cevapladın."
          action={
            <Button variant="secondary" onClick={() => router.push(back)}>
              Sonuca dön
            </Button>
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          <Text variant="label" tone="subtle">
            Soru {it.index + 1} ·{" "}
            {it.myOptionId
              ? `cevabın ${seconds1(it.myElapsedMs)}`
              : "boş bıraktın"}
          </Text>
          <QuestionStem
            index={it.index + 1}
            total={q.data.questionCount}
            stem={it.stem}
            counter={false}
          />
          {it.mediaUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- soru görseli: boyutu içerikten gelir
            <img
              src={it.mediaUrl}
              alt="Soru görseli"
              className="max-h-80 w-auto max-w-full self-start rounded-control border border-line"
            />
          ) : null}
          <div className="flex flex-col gap-2">
            {it.options.map((o) => (
              <QuestionOption
                key={o.id}
                label={o.label}
                text={o.text}
                state={state(o.id)}
              />
            ))}
          </div>
          {it.explanation ? (
            <Card className="flex flex-col gap-1">
              <Text variant="label" tone="subtle">
                Açıklama
              </Text>
              <Text variant="body" className="whitespace-pre-line">
                {it.explanation}
              </Text>
            </Card>
          ) : null}
          {ref ? (
            <Link
              href={`/kanun/${ref.lawSlug}/madde/${ref.slug}`}
              className="tk-interactive flex min-h-14 items-center gap-3 rounded-card border border-accent/50 bg-accent-soft p-4 hover:brightness-[0.98]"
            >
              <ScrollText
                size={22}
                strokeWidth={1.75}
                aria-hidden
                className="shrink-0 text-accent-ink"
              />
              <span className="min-w-0 flex-1">
                <span className="type-subhead block text-ink">{ref.label}</span>
                <span className="type-body-sm block text-ink-soft">
                  İlgili madde · maddeyi oku
                </span>
              </span>
              <ChevronRight size={18} aria-hidden className="text-ink-soft" />
            </Link>
          ) : null}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button
              variant="secondary"
              onClick={() => (i === 0 ? router.push(back) : setI(i - 1))}
            >
              {i === 0 ? "Sonuca dön" : "Önceki"}
            </Button>
            <Button onClick={() => (last ? router.push(back) : setI(i + 1))}>
              {last ? "Bitir" : "Sonraki"}
            </Button>
          </div>
        </div>
      )}
    </FocusFrame>
  );
}
