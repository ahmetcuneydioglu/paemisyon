"use client";

import {
  BookOpen,
  ChevronRight,
  Clock,
  Crown,
  Flame,
  Link2,
  Play,
  Swords,
  Zap,
} from "lucide-react";
import { BarChart3, Search, Trophy } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  EmptyState,
  Notice,
  ProgressBar,
  Skeleton,
  Text,
} from "@/components/ui";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { ApiClientError, apiClient } from "@/lib/api-client";
import { cn } from "@/lib/cn";
import { mmss, points } from "@/lib/duel";
import { useNow } from "@/lib/use-now";
import {
  DuelCodeDialog,
  DuelScopeDialog,
  MIXED_SCOPE,
  useDuelModule,
  type PickedScope,
} from "./duel-dialogs";
import { DuelInviteCard, DuelPlayerRow, playerNote } from "./duel-kit";
import {
  useDuelActions,
  useDuelHub,
  useDuelPlayers,
  useDuelQueue,
  useOpenRooms,
} from "./duel-queries";
import { DuelInviteDialog } from "./duel-social";
import { useDuelInbox } from "./use-duel-inbox";
import { useMyId } from "./use-my-id";

/**
 * Düello merkezi (Doc 59/01 §3 · Figma W01, W07). Hak, lig, davetler ve kurallar `/me/duel`'den;
 * istemci kural bilmez. Sayfa açıkken merkez çağrısı yarım dakikada bir yinelenir ve
 * "çevrimiçiyim" sinyali olur. Rakip arama ayrı sayfa değil, bu sayfanın bir durumudur.
 */
export function DuelHub() {
  const router = useRouter();
  const [mode, setMode] = useState<"duel" | "room">("duel");
  const [scope, setScope] = useState<PickedScope>(MIXED_SCOPE);
  const [konuAcik, setKonuAcik] = useState(false);
  const [kodAcik, setKodAcik] = useState(false);
  const [cagirAcik, setCagirAcik] = useState(false);
  const [kodHata, setKodHata] = useState<string | null>(null);
  const [hata, setHata] = useState<{
    title: string;
    message: string;
    limit: boolean;
  } | null>(null);
  const [searching, setSearching] = useState(false);
  const hub = useDuelHub();
  const online = useDuelPlayers("", mode === "duel" && hub.isSuccess);
  const rooms = useOpenRooms(mode === "room" && hub.isSuccess);
  const act = useDuelActions();
  const myId = useMyId();
  const gone = useRef(false);
  const gelenVar = (hub.data?.invitations.incoming.length ?? 0) > 0;
  const now = useNow(1000, gelenVar);

  const openMatch = useCallback(
    (id: string) => {
      if (gone.current) return;
      gone.current = true;
      router.push(`/duello/mac/${id}`);
    },
    [router],
  );
  const isGone = useCallback(() => gone.current, []);
  useDuelInbox(myId, (e) => {
    if (e.event === "matched" && e.matchId) openMatch(e.matchId);
  });

  const bildir = (title: string) => (e: Error) =>
    setHata({
      title,
      message: e.message,
      limit: e instanceof ApiClientError && e.code === "duel_daily_limit",
    });

  if (hub.isPending)
    return (
      <Sayfa>
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-52" radius="card" />
        <Skeleton className="h-16" radius="card" />
        <Skeleton className="h-14" radius="card" />
      </Sayfa>
    );
  if (hub.isError)
    return (
      <Sayfa>
        {hub.error instanceof ApiClientError && hub.error.status === 404 ? (
          <EmptyState
            icon={Swords}
            title="Düello yakında"
            body="Bu özellik henüz hesabına açılmadı."
          />
        ) : (
          <Notice
            tone="error"
            title="Düello yüklenemedi"
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => void hub.refetch()}
              >
                Yeniden dene
              </Button>
            }
          >
            {hub.error.message}
          </Notice>
        )}
      </Sayfa>
    );

  const d = hub.data;
  const hakBitti = d.daily.remaining === 0;
  const hakMetni =
    d.daily.limit > 0
      ? `Bugün ${Math.min(d.daily.used, d.daily.limit)} / ${d.daily.limit} maç`
      : "Sınırsız maç";
  const lig = d.league;
  const gelen = d.invitations.incoming;
  const hizliSalon = () => {
    setHata(null);
    act.quickRoom.mutate(undefined, {
      onSuccess: (m) => openMatch(m.matchId),
      onError: bildir("Salona girilemedi"),
    });
  };

  const rakipBul = () => {
    setHata(null);
    act.enqueue.mutate(scope, {
      onSuccess: (r) =>
        r.status === "matched" ? openMatch(r.matchId) : setSearching(true),
      onError: bildir("Eşleşme başlatılamadı"),
    });
  };
  const kodlaKatil = (code: string) => {
    setKodHata(null);
    act.joinCode.mutate(code, {
      onSuccess: (m) => openMatch(m.matchId),
      onError: (e) => setKodHata(e.message),
    });
  };
  const kodUret = () => {
    setKodHata(null);
    act.createCode.mutate(scope, {
      onSuccess: (m) => openMatch(m.matchId),
      onError: (e) => setKodHata(e.message),
    });
  };
  const kodAc = () => {
    setKodHata(null);
    setKodAcik(true);
  };

  return (
    <Sayfa>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1">
          <Text variant="title">Düello</Text>
          <Text variant="body" tone="soft">
            {mode === "duel"
              ? `${d.rules.duel.questionCount} soru, ${d.rules.duel.secondsPerQuestion}'şer saniye. İkinize de aynı sorular.`
              : `${d.rules.room.minPlayers}–${d.rules.room.maxPlayers} kişi, aynı sorular, aynı anda. Sonunda kürsü.`}
          </Text>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink
            href="/duello/siralama"
            variant="secondary"
            leadingIcon={<Trophy size={18} aria-hidden />}
          >
            Sıralama
          </ButtonLink>
          <ButtonLink
            href="/duello/istatistik"
            variant="secondary"
            leadingIcon={<BarChart3 size={18} aria-hidden />}
          >
            İstatistik
          </ButtonLink>
        </div>
      </header>

      <SegmentedControl
        fill
        label="Oyun modu"
        value={mode}
        onChange={(v) => {
          setSearching(false);
          setMode(v);
        }}
        options={[
          { value: "duel", label: "1'e 1" },
          {
            value: "room",
            label: `Salon · ${d.rules.room.minPlayers}–${d.rules.room.maxPlayers} kişi`,
          },
        ]}
        className="max-w-xl"
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-4">
          {d.activeMatchId ? (
            <Card tone="accent" className="flex flex-col gap-3">
              <div>
                <Text variant="heading">Maçın sürüyor</Text>
                <Text variant="bodySm" tone="soft">
                  Sen yokken geçen sorular boş sayılır; süre senin için durmaz.
                </Text>
              </div>
              <Button
                leadingIcon={<Play size={20} aria-hidden />}
                onClick={() => openMatch(d.activeMatchId!)}
              >
                Maça dön
              </Button>
            </Card>
          ) : null}

          <Card className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <Text variant="bodySm" tone="soft">
                  Lig puanı
                </Text>
                <p className="tabular font-display text-[40px] leading-[1.1] font-semibold text-ink">
                  {points(lig.rating)}
                </p>
              </div>
              {d.stats.currentStreak >= 2 ? (
                <Badge tone="accent">
                  <Flame size={14} aria-hidden className="mr-1 inline" />
                  {d.stats.currentStreak} galibiyet serisi
                </Badge>
              ) : null}
            </div>
            <dl className="grid grid-cols-3 gap-2">
              {[
                { label: "Maç", value: String(lig.played) },
                { label: "Galibiyet", value: String(lig.wins) },
                {
                  label: "Kazanma",
                  value: lig.winRate == null ? "–" : `%${lig.winRate}`,
                },
              ].map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col-reverse rounded-control bg-surface-alt px-3 py-3"
                >
                  <dt className="type-body-sm text-ink-soft">{s.label}</dt>
                  <dd className="type-stat tabular text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-3">
                <Text
                  variant="bodySm"
                  tone={hakBitti ? "danger" : "ink"}
                  className="tabular font-semibold"
                >
                  {hakMetni}
                </Text>
                {d.daily.limit > 0 && !d.daily.isPremium ? (
                  <Link
                    href="/premium"
                    className="tk-interactive type-body-sm rounded-control text-accent-ink hover:underline"
                  >
                    Premium ile sınırsız
                  </Link>
                ) : null}
              </div>
              {d.daily.limit > 0 ? (
                <ProgressBar
                  value={d.daily.used / d.daily.limit}
                  height={4}
                  label="Bugünkü maç hakkı"
                />
              ) : null}
            </div>
          </Card>

          {hakBitti ? (
            <Notice tone="warning" title="Bugünkü ücretsiz maç hakkın doldu">
              Yarın yeniden oynayabilirsin. Premium&apos;da günlük sınır yok.
            </Notice>
          ) : null}
          {hata ? (
            <Notice
              tone={hata.limit ? "warning" : "error"}
              title={hata.limit ? "Bugünkü hakkın doldu" : hata.title}
              action={
                hata.limit ? (
                  <Link
                    href="/premium"
                    className="type-body-sm font-semibold underline"
                  >
                    Premium&apos;u gör
                  </Link>
                ) : undefined
              }
            >
              {hata.message}
            </Notice>
          ) : null}

          {mode === "room" ? (
            <>
              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="w-full"
                  leadingIcon={<Zap size={20} aria-hidden />}
                  loading={act.quickRoom.isPending}
                  disabled={hakBitti || !!d.activeMatchId}
                  onClick={hizliSalon}
                >
                  Hızlı salona katıl
                </Button>
                <Text variant="bodySm" tone="soft" className="text-center">
                  Dolmak üzere olan açık salona girersin; yoksa yenisi açılır.
                </Text>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  variant="secondary"
                  leadingIcon={<Crown size={18} aria-hidden />}
                  disabled={hakBitti || !!d.activeMatchId}
                  onClick={() => router.push("/duello/salon-kur")}
                >
                  Salon kur
                </Button>
                <Button
                  variant="secondary"
                  leadingIcon={<Link2 size={18} aria-hidden />}
                  disabled={hakBitti}
                  onClick={kodAc}
                >
                  Kodla katıl
                </Button>
              </div>
            </>
          ) : searching ? (
            <SearchCard
              scope={scope}
              onMatched={openMatch}
              onClose={() => setSearching(false)}
              onCode={kodAc}
              isGone={isGone}
            />
          ) : (
            <>
              <button
                type="button"
                onClick={() => setKonuAcik(true)}
                aria-label={`Konu: ${scope.label}. Değiştir`}
                className="tk-interactive flex min-h-16 cursor-pointer items-center gap-3 rounded-card border border-line bg-surface px-4 py-3 text-left hover:border-ink-soft"
              >
                <BookOpen
                  size={22}
                  strokeWidth={1.75}
                  aria-hidden
                  className="shrink-0 text-ink-soft"
                />
                <span className="min-w-0 flex-1">
                  <span className="type-body-sm block text-ink-soft">Konu</span>
                  <span className="type-subhead block truncate text-ink">
                    {scope.label}
                  </span>
                </span>
                <span className="type-body-sm text-accent-ink">Değiştir</span>
                <ChevronRight size={18} aria-hidden className="text-ink-soft" />
              </button>
              <div className="flex flex-col gap-2">
                <Button
                  size="lg"
                  className="w-full"
                  leadingIcon={<Zap size={20} aria-hidden />}
                  loading={act.enqueue.isPending}
                  disabled={hakBitti || !!d.activeMatchId}
                  onClick={rakipBul}
                >
                  Rakip bul
                </Button>
                <Text variant="bodySm" tone="soft" className="text-center">
                  Aynı sınava hazırlanan, aynı konuyu seçmiş bir adayla
                  eşleşirsin.
                </Text>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button
                  variant="secondary"
                  leadingIcon={<Search size={18} aria-hidden />}
                  disabled={hakBitti}
                  onClick={() => setCagirAcik(true)}
                >
                  {d.friendRequestCount
                    ? `Arkadaşlar · ${d.friendRequestCount} istek`
                    : "Arkadaşını çağır"}
                </Button>
                <Button
                  variant="secondary"
                  leadingIcon={<Link2 size={18} aria-hidden />}
                  disabled={hakBitti}
                  onClick={kodAc}
                >
                  Kodla oyna
                </Button>
              </div>
            </>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          {gelen.map((dv) => {
            const kalan = Date.parse(dv.expiresAt) - now;
            if (kalan <= 0) return null;
            return (
              <DuelInviteCard
                key={dv.id}
                name={dv.name}
                avatarUrl={dv.avatarUrl}
                room={!!dv.roomId}
                remainingMs={kalan}
                accepting={act.respond.isPending}
                onDecline={() =>
                  act.respond.mutate({ id: dv.id, accept: false })
                }
                onAccept={() =>
                  act.respond.mutate(
                    { id: dv.id, accept: true },
                    {
                      onSuccess: (r) => r.matchId && openMatch(r.matchId),
                      onError: bildir("Davet kabul edilemedi"),
                    },
                  )
                }
              />
            );
          })}
          {mode === "room" ? (
            <section
              className="flex flex-col gap-3"
              aria-labelledby="duel-rooms"
            >
              <div className="flex items-center justify-between gap-3">
                <Text as="h2" variant="heading" id="duel-rooms">
                  Açık salonlar
                </Text>
                {rooms.data?.length ? (
                  <Badge>{rooms.data.length} salon</Badge>
                ) : null}
              </div>
              {rooms.isPending ? (
                <Skeleton className="h-16" radius="card" />
              ) : (rooms.data?.length ?? 0) === 0 ? (
                <Text variant="bodySm" tone="soft">
                  Aynı sınava hazırlanan adayların açık salonu yok. Hızlı salona
                  gir ya da kendin kur.
                </Text>
              ) : (
                <ul className="overflow-hidden rounded-card border border-line bg-surface">
                  {rooms.data!.map((r, i) => (
                    <li
                      key={r.matchId}
                      className={cn(
                        "flex min-h-16 items-center gap-3 px-4 py-3",
                        i > 0 && "border-t border-line",
                      )}
                    >
                      <span
                        aria-hidden
                        className="type-subhead tabular flex size-10 shrink-0 items-center justify-center rounded-control bg-surface-alt text-ink"
                      >
                        {r.players}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Text variant="subhead" className="truncate">
                          {r.name}
                        </Text>
                        <Text variant="bodySm" tone="soft" className="truncate">
                          {r.players} / {r.maxPlayers} · {r.scopeLabel} ·{" "}
                          {r.questionCount} soru
                        </Text>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        aria-label={`${r.name} salonuna katıl`}
                        disabled={hakBitti || act.joinRoom.isPending}
                        onClick={() =>
                          act.joinRoom.mutate(r.matchId, {
                            onSuccess: (m) => openMatch(m.matchId),
                            onError: bildir("Salona girilemedi"),
                          })
                        }
                      >
                        Katıl
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ) : (
            <section
              className="flex flex-col gap-3"
              aria-labelledby="duel-online"
            >
              <div className="flex items-center justify-between gap-3">
                <Text as="h2" variant="heading" id="duel-online">
                  Şu an çevrimiçi
                </Text>
                {online.data ? (
                  <Badge tone="success">{online.data.onlineCount} kişi</Badge>
                ) : null}
              </div>
              {online.isPending ? (
                <Skeleton className="h-16" radius="card" />
              ) : (online.data?.items.length ?? 0) === 0 ? (
                <Text variant="bodySm" tone="soft">
                  Şu an aynı sınava hazırlanan çevrimiçi aday yok. “Rakip bul”
                  ile kuyruğa girebilir ya da kodla arkadaşını çağırabilirsin.
                </Text>
              ) : (
                <ul className="overflow-hidden rounded-card border border-line bg-surface">
                  {online.data!.items.slice(0, 8).map((p, i) => (
                    <DuelPlayerRow
                      key={p.userId}
                      divider={i > 0}
                      name={p.name}
                      avatarUrl={p.avatarUrl}
                      online
                      noteTone={p.invited ? "accent" : "soft"}
                      note={playerNote(p)}
                      action={
                        <Button
                          size="sm"
                          variant="secondary"
                          aria-label={`${p.name} oyuncusunu çağır`}
                          disabled={
                            p.invited ||
                            p.inMatch ||
                            hakBitti ||
                            act.invite.isPending ||
                            searching
                          }
                          onClick={() =>
                            act.invite.mutate(
                              { toUserId: p.userId, scope },
                              { onError: bildir("Davet gönderilemedi") },
                            )
                          }
                        >
                          Çağır
                        </Button>
                      }
                    />
                  ))}
                </ul>
              )}
              <Text variant="bodySm" tone="subtle">
                Aynı sınava hazırlanan adaylar listelenir; sorular o sınavın
                müfredatından gelir.
              </Text>
            </section>
          )}
        </div>
      </div>

      <DuelScopeDialog
        open={konuAcik}
        onClose={() => setKonuAcik(false)}
        value={scope}
        onPick={setScope}
      />
      <DuelInviteDialog
        open={cagirAcik}
        onClose={() => setCagirAcik(false)}
        scope={scope}
      />
      <DuelCodeDialog
        open={kodAcik}
        onClose={() => setKodAcik(false)}
        onCreate={mode === "duel" ? kodUret : undefined}
        onJoin={kodlaKatil}
        creating={act.createCode.isPending}
        joining={act.joinCode.isPending}
        error={kodHata}
      />
    </Sayfa>
  );
}

function Sayfa({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1168px] flex-col gap-6 px-4 py-6 md:px-8 md:py-8">
      {children}
    </div>
  );
}

/**
 * Rakip aranıyor (Figma 02, 02b). Kuyruk kaydı sunucudadır; bu kart yoklayarak kaydı canlı tutar.
 * Eşleşince maça geçilir, süre dolunca "şu an kimse yok" durumuna döner. Karttan çıkmak (ya da
 * sayfadan ayrılmak) kuyruktan çıkarır.
 */
function SearchCard({
  scope,
  onMatched,
  onClose,
  onCode,
  isGone,
}: {
  scope: PickedScope;
  onMatched: (id: string) => void;
  onClose: () => void;
  onCode: () => void;
  isGone: () => boolean;
}) {
  const q = useDuelQueue(true);
  const act = useDuelActions();
  const now = useNow(1000);
  const sinav = useDuelModule().data?.name ?? null;
  const st = q.data;
  useEffect(() => {
    if (st?.status === "matched") onMatched(st.matchId);
  }, [st, onMatched]);
  // Karttan çıkınca kuyruktan da çıkılır. İptal bir tık ertelenir: geliştirme kipinde React
  // efektleri bağla-çöz-bağla diye iki kez çalıştırır; hemen iptal etmek yeni kaydı silerdi.
  const cikis = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (cikis.current) clearTimeout(cikis.current);
    cikis.current = null;
    return () => {
      cikis.current = setTimeout(() => {
        if (!isGone())
          void apiClient("/me/duel/queue", { method: "DELETE" }).catch(
            () => undefined,
          );
      }, 0);
    };
  }, [isGone]);
  const bitti = st?.status === "timeout" || st?.status === "idle";
  const gecen =
    st?.status === "searching" ? Math.max(0, now - Date.parse(st.since)) : 0;
  const kapsam = `${sinav ? `${sinav} · ` : ""}${scope.label}`;
  const tekrar = () =>
    act.enqueue.mutate(scope, {
      onSuccess: (r) =>
        r.status === "matched" ? onMatched(r.matchId) : void q.refetch(),
    });
  return (
    <Card className="flex flex-col items-center gap-5 py-8 text-center">
      <SearchRings active={!bitti} />
      <div className="flex flex-col gap-1">
        <Text as="h2" variant="heading" aria-live="polite">
          {bitti ? "Şu an kimse yok" : "Rakip aranıyor"}
        </Text>
        <Text variant="bodySm" tone="soft">
          {bitti
            ? `${kapsam} seçiminde şu an rakip çıkmadı.`
            : `${kapsam} · aynı sınava hazırlanan adaylar`}
        </Text>
      </div>
      {!bitti ? (
        <span className="type-subhead tabular flex min-h-9 items-center gap-2 rounded-pill border border-line bg-surface px-4 text-ink">
          <Clock size={16} aria-hidden className="text-ink-soft" />
          {mmss(gecen)}
        </span>
      ) : null}
      {q.isError ? (
        <Text variant="bodySm" tone="danger">
          Bağlantı kurulamıyor; yeniden deneniyor.
        </Text>
      ) : null}
      {bitti ? (
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Button loading={act.enqueue.isPending} onClick={tekrar}>
            Tekrar ara
          </Button>
          <Button
            variant="secondary"
            leadingIcon={<Link2 size={18} aria-hidden />}
            onClick={onCode}
          >
            Kodla oyna
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Vazgeç
          </Button>
        </div>
      ) : (
        <div className="flex w-full max-w-sm flex-col gap-2">
          <Text variant="bodySm" tone="soft">
            45 saniyede kimse çıkmazsa haber veririz; kuyruktan istediğin an
            çıkabilirsin.
          </Text>
          <Button variant="secondary" onClick={onClose}>
            Vazgeç
          </Button>
        </div>
      )}
    </Card>
  );
}

/** Arama halkaları: dış halkalar yavaşça genişleyip söner. Hareket azaltmada sabit durur. */
function SearchRings({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden
      className="relative flex size-40 items-center justify-center"
    >
      {active ? (
        <>
          <span className="absolute inset-0 animate-ping rounded-full border border-line [animation-duration:2.4s] motion-reduce:animate-none" />
          <span className="absolute inset-5 animate-ping rounded-full border border-accent/60 [animation-delay:0.6s] [animation-duration:2.4s] motion-reduce:animate-none" />
        </>
      ) : null}
      <span
        className={cn(
          "relative flex size-24 items-center justify-center rounded-full border-2",
          active
            ? "border-accent bg-accent-soft text-accent-ink"
            : "border-line bg-surface text-ink-soft",
        )}
      >
        <Swords size={36} strokeWidth={1.75} />
      </span>
    </div>
  );
}
