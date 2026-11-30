"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useDuelAvailable } from "@/components/duel/use-duel-available";
import { apiClient } from "@/lib/api-client";
import { config } from "@/lib/config";

/** Sidebar'daki görünür tetik bu olayı yayınlar; palet dinler. */
export const CMDK_EVENT = "paemisyon:cmdk";

interface Item {
  group: "Eylemler" | "Sayfalar" | "Dersler" | "Kanunlar" | "Maddeler";
  label: string;
  hint?: string;
  href: string;
  /** Yalnız bu özellik hesaba açıksa listelenir (karar sunucuda). */
  requires?: "duel";
}

const STATIC_ITEMS: Item[] = [
  {
    group: "Eylemler",
    label: "Bugün Çalış — koç turu başlat",
    href: "/seans",
  },
  { group: "Eylemler", label: "Günün sorusunu çöz", href: "/gunun-sorusu" },
  {
    group: "Eylemler",
    label: "Düello — rakip bul",
    href: "/duello",
    requires: "duel",
  },
  {
    group: "Eylemler",
    label: "Düello — salon kur",
    href: "/duello/salon-kur",
    requires: "duel",
  },
  { group: "Sayfalar", label: "Bugün", href: "/bugun" },
  { group: "Sayfalar", label: "Kütüphane", href: "/kutuphane" },
  { group: "Sayfalar", label: "Mevzuat — Madde Atlası", href: "/kanunlar" },
  { group: "Sayfalar", label: "Denemeler", href: "/denemeler" },
  {
    group: "Sayfalar",
    label: "PAEM Çıkmış Sorular",
    href: "/paem-cikmis-sorular",
  },
  { group: "Sayfalar", label: "Performans", href: "/performans" },
  {
    group: "Sayfalar",
    label: "Konu haritası",
    href: "/performans/konu-haritasi",
  },
  {
    group: "Sayfalar",
    label: "Liderlik Tablosu — sıralama",
    href: "/liderlik",
  },
  {
    group: "Sayfalar",
    label: "Düello",
    href: "/duello",
    requires: "duel",
  },
  {
    group: "Sayfalar",
    label: "Düello sıralaması",
    href: "/duello/siralama",
    requires: "duel",
  },
  {
    group: "Sayfalar",
    label: "Düello istatistikleri",
    href: "/duello/istatistik",
    requires: "duel",
  },
  { group: "Sayfalar", label: "Premium", href: "/premium" },
  { group: "Sayfalar", label: "Profil", href: "/profil" },
  {
    group: "Sayfalar",
    label: "Profil — denemelerim",
    href: "/profil/denemelerim",
  },
  { group: "Sayfalar", label: "Profil — ayarlar", href: "/profil/ayarlar" },
];

/** TR duyarlı arama anahtarı. */
function norm(s: string): string {
  return s.toLocaleLowerCase("tr-TR").normalize("NFC");
}

/**
 * ⌘K Komut Paleti (Doc 27 §2.1, wireframe 02 not 1): "koç ışınlamasının
 * kullanıcı elindeki karşılığı". Kanun, ders, sayfa ve eylem araması; ↑↓ + ⏎.
 * L3 odak ekranlarında YOK (kabuk dışı) — dikkat korunur.
 */
export function CommandPalette() {
  const router = useRouter();
  const duel = useDuelAvailable();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const [dynamic, setDynamic] = useState<Item[] | null>(null);
  // Sunucu isabetleri sorguya BAĞLI tutulur: sorgu değişince eski sonuç türetilerek
  // düşer (effect içinde setState gerekmez — React Compiler kuralı).
  const [remoteState, setRemoteState] = useState<{ q: string; items: Item[] }>({
    q: "",
    items: [],
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const loadingRef = useRef(false);

  // Mevzuat sunucu araması (Doc 29 §28): "cmk 90" paleti maddeye götürür.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) return;
    const t = setTimeout(() => {
      void fetch(
        `${config.apiBaseUrl}/public/mevzuat/search?q=${encodeURIComponent(q)}`,
      )
        .then((r) => r.json())
        .then(
          (json: {
            data?: {
              articles?: {
                lawSlug: string;
                lawShort: string | null;
                no: string;
                slug: string;
                title: string | null;
              }[];
            };
          }) => {
            setRemoteState({
              q,
              items: (json.data?.articles ?? []).slice(0, 6).map((a) => ({
                group: "Maddeler" as const,
                label: `${a.lawShort ?? a.lawSlug} · Madde ${a.no}${a.title ? ` — ${a.title}` : ""}`,
                href: `/kanun/${a.lawSlug}/oku#m-${a.slug}`,
              })),
            });
          },
        )
        .catch(() => setRemoteState({ q, items: [] }));
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  // Açılış: ⌘K / Ctrl+K + sidebar tetiği.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onEvent = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(CMDK_EVENT, onEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(CMDK_EVENT, onEvent);
    };
  }, []);

  // İlk açılışta içerik indeksi: kanunlar (public) + dersler (girişli katalog).
  useEffect(() => {
    if (!open || dynamic !== null || loadingRef.current) return;
    loadingRef.current = true;
    void (async () => {
      const items: Item[] = [];
      try {
        const res = await fetch(`${config.apiBaseUrl}/public/laws`);
        const json = (await res.json()) as {
          data?: { slug: string; name: string; questionCount: number }[];
        };
        for (const l of json.data ?? []) {
          items.push({
            group: "Kanunlar",
            label: l.name,
            hint: l.questionCount > 0 ? `${l.questionCount} soru` : undefined,
            href: `/kanun/${l.slug}`,
          });
        }
      } catch {
        /* kanunlar yüklenemedi — statik indeksle devam */
      }
      try {
        const modules =
          await apiClient<{ id: string; name: string }[]>("/catalog/modules");
        const courseLists = await Promise.all(
          modules.map((m) =>
            apiClient<{ id: string; name: string }[]>(
              `/catalog/modules/${m.id}/courses`,
            )
              .then((cs) => cs.map((c) => ({ ...c, moduleName: m.name })))
              .catch(() => []),
          ),
        );
        const seen = new Set<string>();
        for (const c of courseLists.flat()) {
          if (seen.has(c.id)) continue;
          seen.add(c.id);
          items.push({
            group: "Dersler",
            label: c.name,
            hint: c.moduleName,
            href: `/kutuphane/ders/${c.id}`,
          });
        }
      } catch {
        /* girişsiz/edge: dersler atlanır */
      }
      setDynamic(items);
      loadingRef.current = false;
    })();
  }, [open, dynamic]);

  // Odak + sıfırlama.
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 0);
    return () => clearTimeout(t);
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  }, []);

  const results = useMemo(() => {
    const remote = remoteState.q === query.trim() ? remoteState.items : [];
    const all = [
      ...STATIC_ITEMS.filter((it) => it.requires !== "duel" || duel),
      ...(dynamic ?? []),
    ];
    const q = norm(query).trim();
    if (!q) return all.slice(0, 9);
    const tokens = q.split(/\s+/);
    const local = all.filter((i) => {
      const hay = norm(i.label + " " + (i.hint ?? ""));
      return tokens.every((t) => hay.includes(t));
    });
    // Sunucu isabetleri zaten eşleşmiş (tam-metin dahil) — filtreden muaf.
    return [...remote, ...local].slice(0, 9);
  }, [query, dynamic, remoteState, duel]);

  const go = useCallback(
    (item: Item | undefined) => {
      if (!item) return;
      close();
      router.push(item.href);
    },
    [router, close],
  );

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Komut paleti"
      className="fixed inset-0 z-50 bg-black/50 p-4 pt-[12vh]"
      onClick={close}
    >
      <div
        className="mx-auto w-full max-w-lg overflow-hidden rounded-sheet border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCursor(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            else if (e.key === "ArrowDown") {
              e.preventDefault();
              setCursor((c) => Math.min(results.length - 1, c + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setCursor((c) => Math.max(0, c - 1));
            } else if (e.key === "Enter") {
              e.preventDefault();
              go(results[cursor]);
            }
          }}
          placeholder="Ara: kanun, ders, sayfa, eylem…  (örn. pvsk)"
          aria-label="Ara"
          className="type-body w-full border-b border-line bg-transparent px-4 py-3.5 text-ink outline-none placeholder:text-ink-subtle"
        />
        <ul
          role="listbox"
          aria-label="Sonuçlar"
          className="max-h-80 overflow-y-auto p-1.5"
        >
          {results.map((r, i) => (
            <li
              key={r.href + r.label}
              role="option"
              aria-selected={i === cursor}
            >
              <button
                type="button"
                onClick={() => go(r)}
                onMouseEnter={() => setCursor(i)}
                className={[
                  "flex w-full cursor-pointer items-center gap-3 rounded-control px-3 py-2.5 text-left text-[14px]",
                  i === cursor ? "bg-accent-soft text-accent-ink" : "text-ink",
                ].join(" ")}
              >
                <span className="type-label w-16 shrink-0 text-ink-subtle">
                  {r.group}
                </span>
                <span className="min-w-0 flex-1 truncate">{r.label}</span>
                {r.hint && (
                  <span className="type-body-sm shrink-0 text-ink-subtle">
                    {r.hint}
                  </span>
                )}
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-[14px] text-ink-soft">
              Sonuç yok — kanun adı, ders veya sayfa adı dene.
            </li>
          )}
        </ul>
        <p className="type-label border-t border-line px-4 py-2 text-ink-subtle">
          ↑↓ gez · ⏎ git · Esc kapat
        </p>
      </div>
    </div>
  );
}
