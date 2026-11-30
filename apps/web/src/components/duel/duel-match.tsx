"use client";

import {
  Check,
  Flag,
  Play,
  ScrollText,
  Swords,
  Target,
  Trophy,
  UserPlus,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FocusFrame } from "@/components/shell/focus-frame";
import {
  Badge,
  Button,
  Card,
  Dialog,
  EmptyState,
  KeyHint,
  Notice,
  ProgressBar,
  QuestionOption,
  QuestionStem,
  Skeleton,
  StatTile,
  Text,
  TimerBar,
  type QuestionOptionState,
} from "@/components/ui";
import { ApiClientError } from "@/lib/api-client";
import {
  mmss,
  points,
  seconds1,
  signed,
  type DuelPlayer,
  type DuelReveal,
  type DuelState,
} from "@/lib/duel";
import { useNow } from "@/lib/use-now";
import {
  CompareTable,
  ConnectionNotice,
  DuelAvatar,
  DuelCodeBox,
  DuelScoreboard,
  DuelStatusLine,
  MatchStrip,
  RevealCard,
  RevealPair,
  RewardTiles,
  type RevealResult,
  type StripMark,
} from "./duel-kit";
import { useDuelActions, useDuelFriends, useDuelHub } from "./duel-queries";
import {
  AnswerStrip,
  DuelPodium,
  LobbySeat,
  RoomScoreboard,
  StandingList,
  type StandingRow,
} from "./duel-room-kit";
import { DuelInviteDialog, DuelReportDialog } from "./duel-social";
import { useDuelInbox } from "./use-duel-inbox";
import { useDuelClock, useDuelMatch } from "./use-duel-match";
import { useMyId } from "./use-my-id";

const HUB = "/duello";
type Results = DuelReveal["results"];

/**
 * Maç ekranı (Doc 59/01 §3, §6 · Figma W02–W05, W08) — bekleme, geri sayım, soru, kapanış ve sonuç
 * TEK ekrandadır; hangi yüzün çizileceğini sunucudaki `phase` belirler. İstemci kural bilmez:
 * süre, puan ve doğru cevap sunucudan gelir. Klavye: şıklar A–E ya da 1–5; seçim anında gider.
 */
export function DuelMatch({ id }: { id: string }) {
  const router = useRouter();
  const myId = useMyId();
  const { state, isLoading, connection, gone, error, refetch, answer } =
    useDuelMatch(id);
  const clock = useDuelClock(state);
  const act = useDuelActions();
  const [confirm, setConfirm] = useState(false);
  const [cevapHatasi, setCevapHatasi] = useState<string | null>(null);
  const leaving = useRef(false);
  const live =
    !!state &&
    (state.phase === "countdown" ||
      state.phase === "question" ||
      state.phase === "reveal");

  // Kapanan soruların sonuçları: yardımcı paneldeki "maçın gidişi" şeridi için (yalnız gösterim).
  const [history, setHistory] = useState<Record<number, Results>>({});
  const reveal = state?.reveal ?? null;
  const revealIndex = state?.index ?? -1;
  if (reveal && revealIndex >= 0 && !history[revealIndex])
    setHistory({ ...history, [revealIndex]: reveal.results });

  // Maç sürerken sekmeyi kapatma/yenileme: tarayıcı uyarısı. Ayrılmak maçı bırakmak sayılmaz;
  // süre sunucuda işler, yeniden girince kaldığı sorudan sürer.
  useEffect(() => {
    if (!live) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [live]);

  const pick = (optionId: string) => {
    if (
      !state ||
      state.phase !== "question" ||
      state.myOptionId ||
      clock.expired
    )
      return;
    setCevapHatasi(null);
    answer.mutate(
      { index: state.index, optionId },
      {
        // Soru sunucuda kapandığı anda yapılan seçim (409) hata değildir: kapanış ekranı sonucu gösterir.
        onError: (e) => {
          if (e instanceof ApiClientError && e.status !== 409)
            setCevapHatasi(e.message);
        },
      },
    );
  };
  const pickRef = useRef(pick);
  useEffect(() => {
    pickRef.current = pick;
  });
  const options =
    state?.phase === "question" ? state.question?.options : undefined;
  useEffect(() => {
    if (!options) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const t = e.target;
      if (
        t instanceof HTMLElement &&
        (t.tagName === "INPUT" ||
          t.tagName === "TEXTAREA" ||
          t.isContentEditable ||
          t.closest("dialog[open]"))
      )
        return;
      const k = e.key.toLocaleUpperCase("en");
      const byLabel = options.findIndex(
        (o) => o.label.toLocaleUpperCase("en") === k,
      );
      const i = byLabel >= 0 ? byLabel : /^[1-9]$/.test(k) ? Number(k) - 1 : -1;
      if (i < 0 || i >= options.length) return;
      e.preventDefault();
      pickRef.current(options[i].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [options]);

  const close = () => router.push(HUB);
  const leave = () => {
    if (!state || leaving.current) return close();
    if (state.phase === "finished" || state.phase === "cancelled")
      return close();
    setConfirm(true);
  };
  const reallyLeave = () => {
    if (!state) return close();
    leaving.current = true;
    act.leave.mutate(state.matchId, { onSettled: close });
  };

  const frame = (o: {
    context: ReactNode;
    progress?: ReactNode;
    aside?: ReactNode;
    wide?: boolean;
    children: ReactNode;
  }) => (
    <>
      <FocusFrame
        context={o.context}
        timer={o.progress}
        onExit={leave}
        aside={o.aside}
        asideLabel="Maç bilgisi"
        wide={o.wide}
      >
        {o.children}
      </FocusFrame>
      {state ? (
        <Dialog
          open={confirm}
          onClose={() => setConfirm(false)}
          size="sm"
          title={
            state.phase === "lobby"
              ? "Ayrılmak istiyor musun?"
              : "Maçtan ayrıl?"
          }
          footer={
            <div className="flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setConfirm(false)}>
                Vazgeç
              </Button>
              <Button
                variant="destructive"
                loading={act.leave.isPending}
                onClick={reallyLeave}
              >
                Ayrıl
              </Button>
            </div>
          }
        >
          <Text variant="body" tone="soft">
            {state.phase === "lobby"
              ? state.kind === "room"
                ? "Salondan çıkarsın; yerin boşalır."
                : "Kod geçersiz olur."
              : "Maç yarıda biterse mağlubiyet sayılır."}
          </Text>
        </Dialog>
      ) : null}
    </>
  );
  const centered = (children: ReactNode) => (
    <div className="mx-auto flex min-h-[60dvh] w-full max-w-xl flex-col justify-center gap-6">
      {children}
    </div>
  );

  if (gone || state?.phase === "cancelled")
    return frame({
      context: "Düello",
      wide: true,
      children: centered(
        <EmptyState
          icon={Swords}
          title="Bu maç kapandı"
          body="Salon kapatılmış ya da maç iptal edilmiş olabilir."
          action={<Button onClick={close}>Düelloya dön</Button>}
        />,
      ),
    });
  if (isLoading || !state || !myId)
    return frame({
      context: "Düello",
      children: (
        <div className="flex flex-col gap-4">
          {error ? (
            <Notice
              tone="error"
              title="Maç yüklenemedi"
              action={
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => void refetch()}
                >
                  Yeniden dene
                </Button>
              }
            >
              {error.message}
            </Notice>
          ) : null}
          <Skeleton className="h-16" radius="card" />
          <Skeleton className="h-28" radius="card" />
          <Skeleton className="h-14" radius="card" />
        </div>
      ),
    });

  const me = state.players.find((p) => p.userId === myId) ?? null;
  const others = state.players.filter((p) => p.userId !== myId);
  const opp = others[0] as DuelPlayer | undefined;
  if (!me)
    return frame({
      context: "Düello",
      wide: true,
      children: centered(
        <EmptyState
          icon={Swords}
          title="Bu maçın oyuncusu değilsin"
          action={<Button onClick={close}>Düelloya dön</Button>}
        />,
      ),
    });
  const room = state.kind === "room";
  const baglam = room
    ? `Salon · ${state.name ?? "Hızlı salon"}`
    : `Düello${opp ? ` · ${opp.name} karşısında` : ""}`;
  if (state.phase === "lobby")
    return room
      ? frame({
          context: "Salon · bekleme odası",
          progress: (
            <span
              aria-label={`${state.players.filter((p) => !p.left).length} oyuncu, kapasite ${state.maxPlayers}`}
            >
              {state.players.filter((p) => !p.left).length} / {state.maxPlayers}
            </span>
          ),
          wide: true,
          children: <RoomLobby state={state} me={me} />,
        })
      : frame({
          context: "Düello · arkadaşın bekleniyor",
          wide: true,
          children: centered(<CodeWait state={state} onLeave={leave} />),
        });
  if (state.phase === "countdown")
    return frame({
      context: baglam,
      wide: true,
      children: centered(
        <Countdown state={state} me={me} opp={opp} seconds={clock.seconds} />,
      ),
    });
  if (state.phase === "finished")
    return frame({
      context: room ? "Salon · sonuç" : "Düello · sonuç",
      wide: true,
      children: room ? (
        <RoomResult state={state} me={me} onClose={close} />
      ) : (
        <Result state={state} me={me} opp={opp} onClose={close} />
      ),
    });

  // ── Soru ve kapanış
  const revealing = state.phase === "reveal";
  const secs = revealing ? 0 : clock.seconds;
  const myRes = reveal?.results.find((r) => r.userId === myId) ?? null;
  const oppRes = reveal?.results.find((r) => r.userId === opp?.userId) ?? null;
  const resultOf = (
    r: { optionId: string | null; isCorrect: boolean } | null | undefined,
  ): RevealResult =>
    !r || r.optionId == null ? "blank" : r.isCorrect ? "correct" : "wrong";
  const correctLabel = reveal
    ? (state.question?.options.find((o) => o.id === reveal.correctOptionId)
        ?.label ?? "")
    : "";
  const optionState = (optionId: string): QuestionOptionState => {
    if (reveal) {
      if (optionId === reveal.correctOptionId)
        return myRes?.optionId === optionId ? "correct" : "missed";
      if (myRes?.optionId === optionId) return "incorrect";
      return "disabled";
    }
    if (state.myOptionId)
      return state.myOptionId === optionId ? "selected" : "disabled";
    return clock.expired ? "disabled" : "default";
  };
  const marksFor = (userId: string | undefined): StripMark[] =>
    Array.from({ length: state.questionCount }, (_, i): StripMark => {
      const r = history[i]?.find((x) => x.userId === userId);
      if (r)
        return r.optionId == null ? "blank" : r.isCorrect ? "correct" : "wrong";
      if (i < state.index) return "unknown";
      return i === state.index ? "current" : "pending";
    });
  // Salon: anlık sıralama. Eşit puanlılar aynı sırayı paylaşır; gösterim içindir, karar sunucuda.
  const standing = [...state.players].sort(
    (a, b) =>
      Number(a.left) - Number(b.left) ||
      b.score - a.score ||
      b.correctCount - a.correctCount,
  );
  const rankOf = (p: DuelPlayer) =>
    1 +
    standing.filter(
      (o) =>
        !o.left &&
        (o.score > p.score ||
          (o.score === p.score && o.correctCount > p.correctCount)),
    ).length;
  const standingRows = standing.map<StandingRow>((p, i) => {
    const r = reveal?.results.find((x) => x.userId === p.userId);
    return {
      userId: p.userId,
      rank: p.left ? i + 1 : rankOf(p),
      name: p.name,
      avatarUrl: p.avatarUrl,
      isMe: p.userId === myId,
      score: p.score,
      ...(reveal ? { gained: r?.optionId == null ? null : r.points } : {}),
      left: p.left,
    };
  });
  const waiting = others.filter((p) => !p.left && !p.answered).length;
  const myReveal = reveal ? (
    <div className="flex">
      <RevealCard
        mine
        who="Sen"
        gained={myRes?.points ?? 0}
        result={resultOf(myRes)}
        detail={myRes?.isCorrect ? undefined : `doğru cevap ${correctLabel}`}
      />
    </div>
  ) : null;
  const pair =
    !room && reveal && opp ? (
      <RevealPair
        me={{
          gained: myRes?.points ?? 0,
          result: resultOf(myRes),
          detail: myRes?.isCorrect ? undefined : `doğru cevap ${correctLabel}`,
        }}
        opponent={{
          name: opp.name,
          gained: oppRes?.points ?? 0,
          result: resultOf(oppRes),
        }}
      />
    ) : null;
  const status = revealing ? (
    <DuelStatusLine
      text={
        state.index + 1 >= state.questionCount
          ? "Sonuç hazırlanıyor"
          : `Sonraki soru ${Math.max(1, clock.seconds)} sn içinde`
      }
    />
  ) : state.myOptionId ? (
    <DuelStatusLine
      check
      text={
        waiting === 0
          ? "Cevabın kilitlendi"
          : room
            ? `Cevabın kilitlendi · ${waiting} kişi bekleniyor`
            : `Cevabın kilitlendi · ${opp?.name ?? "rakip"} düşünüyor`
      }
    />
  ) : clock.urgent ? (
    <DuelStatusLine tone="danger" text="Süre bitince soru boş sayılır" />
  ) : (
    <DuelStatusLine
      text={
        !room && opp?.answered
          ? `${opp.name} cevapladı`
          : "Bir şık seç; seçim değiştirilemez"
      }
    />
  );

  // Ekran okuyucu duyurusu: kapanışta sonuç, son saniyelerde uyarı (görsel karşılıkları renk ve
  // sayaçtır). Metin değişince bir kez okunur.
  const duyuru = reveal
    ? `${resultOf(myRes) === "correct" ? "Doğru" : resultOf(myRes) === "wrong" ? "Yanlış" : "Boş"}, ${myRes?.points ?? 0} puan.${myRes?.isCorrect ? "" : ` Doğru cevap ${correctLabel}.`}`
    : clock.urgent && !state.myOptionId
      ? "Son beş saniye"
      : "";
  return frame({
    context: baglam,
    progress: (
      <span
        aria-label={`Soru ${state.index + 1}, toplam ${state.questionCount}`}
      >
        {state.index + 1} / {state.questionCount}
      </span>
    ),
    aside: (
      <div className="flex flex-col gap-4">
        {pair ? (
          <Card className="flex flex-col gap-3">
            <Text as="h2" variant="subhead">
              Bu soru
            </Text>
            {pair}
          </Card>
        ) : null}
        {room ? (
          <div className="flex flex-col gap-3">
            <Text as="h2" variant="subhead">
              Anlık sıralama
            </Text>
            <StandingList rows={standingRows} label="Anlık sıralama" />
          </div>
        ) : (
          <Card className="flex flex-col gap-3">
            <Text as="h2" variant="subhead">
              Maçın gidişi
            </Text>
            <MatchStrip who="Sen" marks={marksFor(myId)} />
            {opp ? (
              <MatchStrip who={opp.name} marks={marksFor(opp.userId)} />
            ) : null}
          </Card>
        )}
        <Card className="flex flex-col gap-2">
          <Text as="h2" variant="subhead">
            Klavye
          </Text>
          <p className="type-body-sm flex flex-wrap items-center gap-1.5 text-ink-soft">
            <KeyHint keys="A" />–<KeyHint keys="E" /> ya da <KeyHint keys="1" />
            –<KeyHint keys="5" /> şık seçer
          </p>
          <Text variant="bodySm" tone="subtle">
            Seçim anında gider, geri alınamaz.
          </Text>
        </Card>
      </div>
    ),
    children: (
      <div className="flex flex-col gap-4">
        {room ? (
          <RoomScoreboard
            rank={rankOf(me)}
            playerCount={state.players.filter((p) => !p.left).length}
            score={me.score}
            seconds={secs}
            fraction={revealing ? 0 : clock.fraction}
            urgent={!revealing && clock.urgent}
            index={state.index}
            total={state.questionCount}
          />
        ) : opp ? (
          <DuelScoreboard
            me={{ name: me.name, avatarUrl: me.avatarUrl, score: me.score }}
            opponent={{
              name: opp.name,
              avatarUrl: opp.avatarUrl,
              score: opp.score,
              status: opp.left
                ? "left"
                : revealing
                  ? "idle"
                  : opp.answered
                    ? "answered"
                    : "thinking",
            }}
            seconds={secs}
            fraction={revealing ? 0 : clock.fraction}
            urgent={!revealing && clock.urgent}
            index={state.index}
            total={state.questionCount}
          />
        ) : null}
        <TimerBar
          fraction={revealing ? 0 : clock.fraction}
          urgent={!revealing && clock.urgent}
        />
        <ConnectionNotice
          connection={connection}
          onRetry={() => void refetch()}
        />
        {state.question ? (
          <>
            <QuestionStem
              index={state.index + 1}
              total={state.questionCount}
              stem={state.question.stem}
              counter={false}
            />
            {state.question.mediaUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- soru görseli: boyutu içerikten gelir
              <img
                src={state.question.mediaUrl}
                alt="Soru görseli"
                className="max-h-80 w-auto max-w-full self-start rounded-control border border-line"
              />
            ) : null}
            <div
              role="radiogroup"
              aria-label="Şıklar"
              className="flex flex-col gap-2"
            >
              {state.question.options.map((o, i) => (
                <QuestionOption
                  key={o.id}
                  label={o.label}
                  text={o.text}
                  state={optionState(o.id)}
                  keyHint={state.myOptionId ? undefined : String(i + 1)}
                  onSelect={() => pick(o.id)}
                />
              ))}
            </div>
          </>
        ) : null}
        {cevapHatasi ? (
          <Notice tone="error" title="Cevap alınmadı">
            {cevapHatasi}
          </Notice>
        ) : null}
        {room && state.phase === "question" ? (
          <AnswerStrip players={state.players} />
        ) : null}
        {room ? myReveal : null}
        {room && reveal ? (
          <div className="flex flex-col gap-3 lg:hidden">
            <Text as="h2" variant="subhead">
              Anlık sıralama
            </Text>
            <StandingList rows={standingRows} label="Anlık sıralama" />
          </div>
        ) : null}
        {pair ? <div className="lg:hidden">{pair}</div> : null}
        {status}
        <p className="sr-only" aria-live="assertive">
          {duyuru}
        </p>
      </div>
    ),
  });
}

/* ---------------------------------------------------------------- Kodla bekleme */
function CodeWait({
  state,
  onLeave,
}: {
  state: DuelState;
  onLeave: () => void;
}) {
  const now = useNow(1000, !!state.codeExpiresAt);
  const kalan = state.codeExpiresAt
    ? Date.parse(state.codeExpiresAt) - (now + state.offsetMs)
    : null;
  return (
    <>
      <div className="flex flex-col gap-2">
        <Text variant="title">Arkadaşın bekleniyor</Text>
        <Text variant="body" tone="soft">
          Kodu gönder; girdiği an 3 saniyelik geri sayım başlar.
        </Text>
      </div>
      {state.code ? (
        <DuelCodeBox
          code={state.code}
          hint={
            kalan != null && kalan > 0
              ? `${mmss(kalan)} geçerli · tek kullanımlık`
              : "Kodun süresi doldu"
          }
          shareText={`Paemisyon'da düelloya gel. Kod: ${state.code}`}
        />
      ) : (
        <Notice tone="warning">
          Kodun süresi doldu. Geri dönüp yeni kod üret.
        </Notice>
      )}
      <Button variant="secondary" onClick={onLeave}>
        Vazgeç
      </Button>
    </>
  );
}

/* ---------------------------------------------------------------- Geri sayım */
function Countdown({
  state,
  me,
  opp,
  seconds,
}: {
  state: DuelState;
  me: DuelPlayer;
  opp: DuelPlayer | undefined;
  seconds: number;
}) {
  return (
    <div className="flex flex-col items-center gap-8 text-center">
      <Text variant="label" tone="accentInk">
        {state.kind === "room"
          ? `${state.players.length} oyuncu hazır`
          : "Rakibin hazır"}
      </Text>
      {state.kind === "room" ? (
        <div className="flex flex-wrap justify-center gap-2" aria-hidden>
          {state.players.map((p) => (
            <DuelAvatar
              key={p.userId}
              name={p.name}
              avatarUrl={p.avatarUrl}
              size={48}
              ring={p.userId === me.userId ? "accent" : "line"}
            />
          ))}
        </div>
      ) : (
        <div className="flex w-full items-center gap-3">
          {[
            { p: me, mine: true },
            { p: opp, mine: false },
          ].map(({ p, mine }, i) => (
            <div key={mine ? "ben" : "rakip"} className="contents">
              {i === 1 ? (
                <Text variant="heading" tone="soft" aria-hidden>
                  vs
                </Text>
              ) : null}
              <div
                className={`flex min-w-0 flex-1 flex-col items-center gap-2 rounded-card border bg-surface px-2 py-6 ${mine ? "border-accent" : "border-line"}`}
              >
                <DuelAvatar
                  name={p?.name ?? "?"}
                  avatarUrl={p?.avatarUrl}
                  size={72}
                  ring={mine ? "accent" : "line"}
                />
                <Text variant="subhead" className="max-w-full truncate">
                  {mine ? "Sen" : (p?.name ?? "Rakip")}
                </Text>
              </div>
            </div>
          ))}
        </div>
      )}
      <div
        role="timer"
        aria-live="assertive"
        aria-label={`Başlamasına ${seconds} saniye`}
        className="flex flex-col items-center"
      >
        <span className="tabular font-display text-[96px] leading-none font-semibold text-accent-ink">
          {Math.max(1, seconds)}
        </span>
        <Text variant="bodySm" tone="soft">
          Başlıyor
        </Text>
      </div>
      <Text variant="bodySm" tone="soft">
        {state.questionCount} soru · soru başına {state.secondsPerQuestion}{" "}
        saniye · hızlı doğru cevap fazladan puan getirir.
      </Text>
    </div>
  );
}

/* ---------------------------------------------------------------- Sonuç */
function Result({
  state,
  me,
  opp,
  onClose,
}: {
  state: DuelState;
  me: DuelPlayer;
  opp: DuelPlayer | undefined;
  onClose: () => void;
}) {
  const router = useRouter();
  const act = useDuelActions();
  const [rovans, setRovans] = useState<"idle" | "sent">("idle");
  const [rovansAni, setRovansAni] = useState(0);
  const [hata, setHata] = useState<string | null>(null);
  const wrong = me.wrongCount + me.blankCount;
  // Düğme adı kapsama göre: inceleme hem yanlışları hem boş bırakılanları gösterir.
  const incelemeAdi =
    me.wrongCount > 0 && me.blankCount > 0
      ? "Yanlış ve boşlar"
      : me.blankCount > 0
        ? "Boşlar"
        : "Yanlışlar";
  // Rakibi arkadaş ekleme; zaten arkadaş ya da istek bekliyorsa düğme çizilmez.
  const friends = useDuelFriends(!!opp);
  const tanidik = friends.data
    ? [
        ...friends.data.friends,
        ...friends.data.incoming,
        ...friends.data.outgoing,
      ].some((f) => f.userId === opp?.userId)
    : true;
  // Rövanş kabul edilince yeni maç sunucuda açılır; merkez yoklaması onu görünce oraya geçilir.
  useDuelInbox(rovans === "sent" ? me.userId : null);
  const merkez = useDuelHub(rovans === "sent");
  const yeniMac = merkez.data?.activeMatchId ?? null;
  // Davet beklerken merkez sık yoklanır (kişisel kanal kapalı olsa da sonuç birkaç saniyede görünür).
  const merkezYenile = merkez.refetch;
  useEffect(() => {
    if (rovans !== "sent") return;
    const t = setInterval(() => void merkezYenile(), 4000);
    return () => clearInterval(t);
  }, [rovans, merkezYenile]);
  // Davet artık bekleyenler arasında değil ve yeni maç da yok: rakip kabul etmedi ya da süresi doldu.
  const bekliyor = !!merkez.data?.invitations.outgoing.some(
    (dv) => dv.userId === opp?.userId,
  );
  const kabulEdilmedi =
    rovans === "sent" &&
    merkez.dataUpdatedAt > rovansAni &&
    !bekliyor &&
    !yeniMac;
  useEffect(() => {
    if (rovans === "sent" && yeniMac && yeniMac !== state.matchId)
      router.replace(`/duello/mac/${yeniMac}`);
  }, [rovans, yeniMac, state.matchId, router]);
  const win = me.outcome === "win";
  const title = win
    ? "Kazandın"
    : me.outcome === "draw"
      ? "Berabere"
      : "Kaybettin";
  const sub = opp?.left
    ? `${opp.name} maçtan ayrıldı`
    : me.outcome === "draw"
      ? "Puan, doğru sayısı ve süre eşit"
      : `${opp?.name ?? "Rakip"} karşısında`;
  const rematch = () => {
    if (!opp) return;
    setHata(null);
    act.invite.mutate(
      { toUserId: opp.userId, scope: state.scope },
      {
        onSuccess: () => {
          setRovansAni(Date.now());
          setRovans("sent");
        },
        onError: (e) => setHata(e.message),
      },
    );
  };
  return (
    <div className="mx-auto grid w-full max-w-[992px] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-4">
        <header
          role="status"
          className="flex flex-col items-center gap-2 text-center"
        >
          {win ? (
            <span
              aria-hidden
              className="flex size-16 items-center justify-center rounded-full border-2 border-accent bg-accent-soft text-accent-ink"
            >
              <Trophy size={28} strokeWidth={1.75} />
            </span>
          ) : null}
          <Text variant="title">{title}</Text>
          <Text variant="bodySm" tone="soft">
            {sub}
          </Text>
        </header>
        <Card className="flex items-center gap-2">
          {[
            { p: me, mine: true },
            { p: opp, mine: false },
          ].map(({ p, mine }, i) => (
            <div key={mine ? "ben" : "rakip"} className="contents">
              {i === 1 ? (
                <Text variant="heading" tone="soft" aria-hidden>
                  –
                </Text>
              ) : null}
              <div
                className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                aria-label={`${mine ? "Sen" : (p?.name ?? "Rakip")}: ${p?.score ?? 0} puan`}
              >
                <DuelAvatar
                  name={p?.name ?? "?"}
                  avatarUrl={p?.avatarUrl}
                  size={44}
                  ring={mine ? "accent" : "line"}
                  className={p?.left ? "opacity-50" : undefined}
                />
                <span
                  className={`tabular font-display text-[34px] leading-10 font-semibold ${(p?.placement ?? 9) === 1 ? "text-ink" : "text-ink-soft"}`}
                >
                  {points(p?.score ?? 0)}
                </span>
                <Text
                  variant="bodySm"
                  tone="soft"
                  className="max-w-full truncate"
                >
                  {mine ? "Sen" : (p?.name ?? "Rakip")}
                </Text>
              </div>
            </div>
          ))}
        </Card>
        {opp ? (
          <CompareTable
            opponentLabel={opp.name}
            rows={[
              {
                label: "Doğru",
                me: String(me.correctCount),
                opponent: String(opp.correctCount),
              },
              {
                label: "Yanlış",
                me: String(me.wrongCount),
                opponent: String(opp.wrongCount),
              },
              {
                label: "Boş",
                me: String(me.blankCount),
                opponent: String(opp.blankCount),
              },
              {
                label: "Ort. cevap süresi",
                me: seconds1(me.avgAnswerMs),
                opponent: seconds1(opp.avgAnswerMs),
              },
            ]}
          />
        ) : null}
        <Text variant="bodySm" tone="subtle">
          Ortalama cevap süresi yalnız cevapladığın sorulardan hesaplanır; boş
          bırakılanlar sayılmaz.
        </Text>
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <RewardTiles
          muted={!win}
          items={[
            {
              icon: <Target size={18} strokeWidth={1.75} aria-hidden />,
              value: points(me.score),
              label: "Maç puanı",
            },
            {
              icon: <Trophy size={18} strokeWidth={1.75} aria-hidden />,
              value: signed(me.ratingDelta ?? 0),
              label: "Lig puanı",
            },
            {
              icon: <Zap size={18} strokeWidth={1.75} aria-hidden />,
              value: `+${me.xp ?? 0}`,
              label: "XP",
            },
          ]}
        />
        {kabulEdilmedi && opp ? (
          <Notice
            tone="info"
            title="Rövanş kabul edilmedi"
            action={
              <Button
                size="sm"
                variant="secondary"
                loading={act.invite.isPending}
                onClick={rematch}
              >
                Yeniden iste
              </Button>
            }
          >
            {opp.name} daveti kabul etmedi ya da süresi doldu.
          </Notice>
        ) : rovans === "sent" && opp ? (
          <Notice tone="success" title="Rövanş daveti gönderildi">
            {opp.name} kabul ederse maç kendiliğinden açılır.
          </Notice>
        ) : opp && !opp.left ? (
          <Button
            size="lg"
            leadingIcon={<Swords size={20} aria-hidden />}
            loading={act.invite.isPending}
            onClick={rematch}
          >
            Rövanş iste
          </Button>
        ) : null}
        {hata ? (
          <Notice tone="error" title="İşlem yapılamadı">
            {hata}
          </Notice>
        ) : null}
        <div className="flex flex-col gap-2">
          {wrong > 0 ? (
            <Button
              variant="secondary"
              leadingIcon={<ScrollText size={18} aria-hidden />}
              onClick={() => router.push(`/duello/inceleme/${state.matchId}`)}
            >
              {incelemeAdi} ({wrong})
            </Button>
          ) : null}
          {opp && !tanidik ? (
            <Button
              variant="secondary"
              leadingIcon={<UserPlus size={18} aria-hidden />}
              disabled={act.friendRequest.isSuccess}
              loading={act.friendRequest.isPending}
              onClick={() =>
                act.friendRequest.mutate(opp.userId, {
                  onError: (e) => setHata(e.message),
                })
              }
            >
              {act.friendRequest.isSuccess
                ? "İstek gönderildi"
                : `${opp.name} ekle`}
            </Button>
          ) : null}
          <Button variant="secondary" onClick={onClose}>
            Düelloya dön
          </Button>
          {opp ? (
            <ReportButton
              matchId={state.matchId}
              players={[{ userId: opp.userId, name: opp.name }]}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Salon: bekleme odası */
function RoomLobby({ state, me }: { state: DuelState; me: DuelPlayer }) {
  const [davet, setDavet] = useState(false);
  const act = useDuelActions();
  const [hata, setHata] = useState<string | null>(null);
  const [cikar, setCikar] = useState<DuelPlayer | null>(null);
  const inside = state.players.filter((p) => !p.left);
  const olay = useLobbyEvent(inside, me.userId);
  const onError = (e: Error) => setHata(e.message);
  // Hızlı salonun adı yoktur ve kendiliğinden başlar; kurulan salonu başkan başlatır.
  const quick = state.name == null;
  const ready = inside.filter((p) => p.isReady || p.isHost).length;
  const min = 3;
  const canStart =
    me.isHost &&
    !quick &&
    inside.length >= min &&
    inside.every((p) => p.isHost || p.isReady);
  const info =
    inside.length < min
      ? `Başlamak için en az ${min} kişi gerekir · şu an ${inside.length}`
      : quick
        ? `${ready} / ${inside.length} hazır · herkes hazır olunca kendiliğinden başlar`
        : me.isHost
          ? canStart
            ? "Herkes hazır."
            : "Herkes hazır olunca başlatabilirsin. Hazır olmayan oyuncuyu salondan çıkarabilirsin."
          : "Herkes hazır olunca başkan oyunu başlatır.";
  const seats = Array.from(
    { length: state.maxPlayers },
    (_, i) => inside[i] ?? null,
  );
  return (
    <div className="mx-auto grid w-full max-w-[992px] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-4">
        <header className="flex flex-col gap-1">
          <Text variant="title">{state.name ?? "Hızlı salon"}</Text>
          <Text variant="bodySm" tone="soft">
            {state.questionCount} soru · {state.secondsPerQuestion} sn ·{" "}
            {state.isPublic ? "Herkese açık" : "Özel"}
          </Text>
        </header>
        <Card className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={quick ? "accent" : "neutral"}>
              {quick ? "Otomatik başlar" : "Başkan başlatır"}
            </Badge>
            <Text variant="bodySm" tone="soft" className="min-w-40 flex-1">
              {quick
                ? `En az ${min} oyuncu hazır olunca geri sayım kendiliğinden başlar.`
                : me.isHost
                  ? "Herkes hazır olunca oyunu sen başlatırsın."
                  : "Herkes hazır olunca başkan oyunu başlatır."}
            </Text>
          </div>
          <div className="flex flex-col gap-1.5">
            <div className="flex justify-between gap-2">
              <Text variant="subhead" className="tabular">
                {ready} / {inside.length} hazır
              </Text>
              <Text variant="bodySm" tone="soft" className="tabular">
                {inside.length < min
                  ? `${min - inside.length} oyuncu daha gerekli`
                  : `${inside.length} / ${state.maxPlayers} oyuncu`}
              </Text>
            </div>
            <ProgressBar
              value={
                inside.length > 0 ? ready / Math.max(inside.length, min) : 0
              }
              height={5}
              label="Hazır oyuncular"
            />
          </div>
          <p
            aria-live="polite"
            className="type-body-sm min-h-5 text-accent-ink"
          >
            {olay ?? ""}
          </p>
        </Card>
        <div className="flex items-center justify-between gap-3">
          <Text as="h2" variant="heading">
            Oyuncular · {inside.length} / {state.maxPlayers}
          </Text>
          <Button
            size="sm"
            variant="secondary"
            leadingIcon={<UserPlus size={16} aria-hidden />}
            onClick={() => setDavet(true)}
          >
            Davet et
          </Button>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {seats.map((p, i) => (
            <LobbySeat
              key={p?.userId ?? `bos-${i}`}
              player={
                p
                  ? {
                      name: p.name,
                      avatarUrl: p.avatarUrl,
                      isHost: p.isHost,
                      isReady: p.isReady,
                      isMe: p.userId === me.userId,
                    }
                  : null
              }
              onKick={
                p && me.isHost && !quick && !p.isHost
                  ? () => setCikar(p)
                  : undefined
              }
            />
          ))}
        </ul>
      </div>
      <DuelInviteDialog
        open={davet}
        onClose={() => setDavet(false)}
        scope={state.scope}
        roomId={state.matchId}
      />
      <div className="flex min-w-0 flex-col gap-4">
        {state.code ? (
          <DuelCodeBox
            code={state.code}
            hint="Salon kodu"
            shareText={`Paemisyon'da salona gel. Kod: ${state.code}`}
          />
        ) : null}
        {hata ? (
          <Notice tone="error" title="İşlem yapılamadı">
            {hata}
          </Notice>
        ) : null}
        <Text
          variant="bodySm"
          tone="soft"
          className="text-center"
          aria-live="polite"
        >
          {info}
        </Text>
        {me.isHost && !quick ? (
          <Button
            size="lg"
            leadingIcon={<Play size={20} aria-hidden />}
            disabled={!canStart}
            loading={act.start.isPending}
            onClick={() => act.start.mutate(state.matchId, { onError })}
          >
            Oyunu başlat
          </Button>
        ) : me.isHost && quick ? null : (
          <Button
            size="lg"
            variant={me.isReady ? "secondary" : "primary"}
            leadingIcon={
              me.isReady ? undefined : <Check size={20} aria-hidden />
            }
            loading={act.ready.isPending}
            onClick={() =>
              act.ready.mutate(
                { id: state.matchId, ready: !me.isReady },
                { onError },
              )
            }
          >
            {me.isReady ? "Hazır değilim" : "Hazırım"}
          </Button>
        )}
      </div>
      <Dialog
        open={!!cikar}
        onClose={() => setCikar(null)}
        size="sm"
        title={
          cikar ? `${cikar.name} salondan çıkarılsın mı?` : "Oyuncuyu çıkar"
        }
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setCikar(null)}>
              Vazgeç
            </Button>
            <Button
              variant="destructive"
              loading={act.kick.isPending}
              onClick={() =>
                cikar &&
                act.kick.mutate(
                  { id: state.matchId, userId: cikar.userId },
                  { onError, onSettled: () => setCikar(null) },
                )
              }
            >
              Çıkar
            </Button>
          </div>
        }
      >
        <Text variant="body" tone="soft">
          Çıkarılan oyuncu bu salona geri giremez.
        </Text>
      </Dialog>
    </div>
  );
}

/**
 * Lobi geçişleri görünür olsun: biri katıldığında, ayrıldığında ya da hazır olduğunda birkaç saniye
 * kalan kısa bir satır döner (ekran okuyucuya da duyurulur). Yalnız gösterim; durum sunucudan.
 */
function useLobbyEvent(inside: DuelPlayer[], myId: string): string | null {
  const prev = useRef<Map<string, { name: string; ready: boolean }> | null>(
    null,
  );
  const [olay, setOlay] = useState<string | null>(null);
  const imza = inside
    .map((p) => `${p.userId}:${p.name}:${p.isReady ? 1 : 0}`)
    .join("|");
  useEffect(() => {
    const simdi = new Map(
      imza
        .split("|")
        .filter(Boolean)
        .map((x) => {
          const [id, name, r] = x.split(":");
          return [id, { name, ready: r === "1" }] as const;
        }),
    );
    const once = prev.current;
    prev.current = simdi;
    if (!once) return;
    let mesaj: string | null = null;
    for (const [id, p] of simdi) {
      if (id === myId) continue;
      const o = once.get(id);
      if (!o) mesaj = `${p.name} katıldı`;
      else if (!o.ready && p.ready) mesaj = `${p.name} hazır`;
      else if (o.ready && !p.ready) mesaj = `${p.name} hazır değil`;
    }
    for (const [id, o] of once)
      if (!simdi.has(id) && id !== myId) mesaj = `${o.name} ayrıldı`;
    if (!mesaj) return;
    const goster = setTimeout(() => setOlay(mesaj), 0);
    const sil = setTimeout(() => setOlay(null), 4000);
    return () => {
      clearTimeout(goster);
      clearTimeout(sil);
    };
  }, [imza, myId]);
  return olay;
}

/* ---------------------------------------------------------------- Salon: sonuç */
function RoomResult({
  state,
  me,
  onClose,
}: {
  state: DuelState;
  me: DuelPlayer;
  onClose: () => void;
}) {
  const router = useRouter();
  const act = useDuelActions();
  const [hata, setHata] = useState<string | null>(null);
  const wrong = me.wrongCount + me.blankCount;
  const incelemeAdi =
    me.wrongCount > 0 && me.blankCount > 0
      ? "Yanlış ve boşlar"
      : me.blankCount > 0
        ? "Boşlar"
        : "Yanlışlar";
  const sorted = [...state.players].sort(
    (a, b) => (a.placement ?? 99) - (b.placement ?? 99),
  );
  const baslik =
    me.placement === 1
      ? "Birinci oldun"
      : me.placement === 2
        ? "İkinci oldun"
        : me.placement === 3
          ? "Üçüncü oldun"
          : `${me.placement ?? "–"}. oldun`;
  const kursude = (me.placement ?? 9) <= 3;
  return (
    <div className="mx-auto grid w-full max-w-[992px] gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="flex min-w-0 flex-col gap-5">
        <header
          role="status"
          className="flex flex-col items-center gap-1 text-center"
        >
          <Text variant="title">{baslik}</Text>
          <Text variant="bodySm" tone="soft">
            {state.name ?? "Hızlı salon"} · {state.players.length} oyuncu ·{" "}
            {state.questionCount} soru
          </Text>
        </header>
        <DuelPodium
          rows={sorted
            .filter((p) => (p.placement ?? 99) <= 3)
            .map((p) => ({
              userId: p.userId,
              placement: p.placement!,
              name: p.name,
              avatarUrl: p.avatarUrl,
              score: p.score,
              isMe: p.userId === me.userId,
            }))}
        />
        {sorted.some((p) => (p.placement ?? 0) > 3) ? (
          <StandingList
            label="Diğer oyuncular"
            rows={sorted
              .filter((p) => (p.placement ?? 0) > 3)
              .map((p) => ({
                userId: p.userId,
                rank: p.placement!,
                name: p.name,
                avatarUrl: p.avatarUrl,
                isMe: p.userId === me.userId,
                score: p.score,
                note: `${p.correctCount} doğru${p.left ? " · ayrıldı" : ""}`,
                left: p.left,
              }))}
          />
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <RewardTiles
          muted={!kursude}
          items={[
            {
              icon: <Target size={18} strokeWidth={1.75} aria-hidden />,
              value: points(me.score),
              label: "Maç puanı",
            },
            {
              icon: <Trophy size={18} strokeWidth={1.75} aria-hidden />,
              value: signed(me.ratingDelta ?? 0),
              label: "Lig puanı",
            },
            {
              icon: <Zap size={18} strokeWidth={1.75} aria-hidden />,
              value: `+${me.xp ?? 0}`,
              label: "XP",
            },
          ]}
        />
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Doğru" value={me.correctCount} />
          <StatTile label="Yanlış" value={me.wrongCount} />
          <StatTile label="Boş" value={me.blankCount} />
        </div>
        <StatTile
          label="Ort. cevap süresi"
          value={me.avgAnswerMs == null ? null : seconds1(me.avgAnswerMs)}
        />
        <Text variant="bodySm" tone="subtle">
          Ortalama cevap süresi yalnız cevapladığın sorulardan hesaplanır; boş
          bırakılanlar sayılmaz.
        </Text>
        {hata ? (
          <Notice tone="error" title="Salona girilemedi">
            {hata}
          </Notice>
        ) : null}
        <Button
          size="lg"
          leadingIcon={<Play size={20} aria-hidden />}
          loading={act.quickRoom.isPending}
          onClick={() =>
            act.quickRoom.mutate(undefined, {
              onSuccess: (m) => router.replace(`/duello/mac/${m.matchId}`),
              onError: (e) => setHata(e.message),
            })
          }
        >
          Yeni salona gir
        </Button>
        <div className="flex flex-col gap-2">
          {wrong > 0 ? (
            <Button
              variant="secondary"
              leadingIcon={<ScrollText size={18} aria-hidden />}
              onClick={() => router.push(`/duello/inceleme/${state.matchId}`)}
            >
              {incelemeAdi} ({wrong})
            </Button>
          ) : null}
          <Button variant="secondary" onClick={onClose}>
            Salondan çık
          </Button>
          <ReportButton
            matchId={state.matchId}
            roomName={state.name && !me.isHost ? state.name : null}
            players={state.players
              .filter((p) => p.userId !== me.userId)
              .map((p) => ({ userId: p.userId, name: p.name }))}
          />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Şikâyet düğmesi */
/** Sessiz ama her sonuç ekranında erişilebilir (Doc 59 §13). Pencere her açılışta temiz kurulur. */
function ReportButton({
  matchId,
  roomName,
  players,
}: {
  matchId: string;
  roomName?: string | null;
  players: { userId: string; name: string }[];
}) {
  const [acilis, setAcilis] = useState(0);
  const [open, setOpen] = useState(false);
  if (players.length === 0 && !roomName) return null;
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        leadingIcon={<Flag size={16} aria-hidden />}
        onClick={() => {
          setAcilis((n) => n + 1);
          setOpen(true);
        }}
      >
        {roomName
          ? "Salonu ya da bir oyuncuyu şikâyet et"
          : "Bir oyuncuyu şikâyet et"}
      </Button>
      <DuelReportDialog
        key={acilis}
        open={open}
        onClose={() => setOpen(false)}
        matchId={matchId}
        roomName={roomName}
        players={players}
      />
    </>
  );
}
