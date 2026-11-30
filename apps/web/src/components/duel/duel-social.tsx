"use client";

import { ChevronLeft, ChevronRight, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  IconButton,
  Notice,
  Skeleton,
  Switch,
  Text,
  TextField,
} from "@/components/ui";
import { ApiClientError } from "@/lib/api-client";
import { cn } from "@/lib/cn";
import {
  mmss,
  points,
  type DuelPlayerRow as PlayerData,
  type DuelReportReason,
  type DuelScope,
} from "@/lib/duel";
import { useNow } from "@/lib/use-now";
import { DuelPlayerRow } from "./duel-kit";
import {
  useDuelActions,
  useDuelFriends,
  useDuelHub,
  useDuelPlayers,
} from "./duel-queries";

/**
 * Oyuncu çağır (Doc 59 · Figma 09). `roomId` verilirse salona davet, verilmezse `scope` ile 1'e 1
 * davet. Arama en az iki harfle; boşken arkadaşlar ve çevrimiçi olanlar listelenir. Bekleyen davet
 * satırda geri sayar. Kimin listelendiğine sunucu karar verir (aynı sınav, bulunabilirlik, engel).
 */
export function DuelInviteDialog({
  open,
  onClose,
  scope,
  roomId,
}: {
  open: boolean;
  onClose: () => void;
  scope: DuelScope;
  roomId?: string;
}) {
  const [q, setQ] = useState("");
  const [term, setTerm] = useState("");
  const [hata, setHata] = useState<string | null>(null);
  useEffect(() => {
    const t = setTimeout(() => setTerm(q.trim()), 300);
    return () => clearTimeout(t);
  }, [q]);
  const list = useDuelPlayers(term, open);
  const friends = useDuelFriends(open);
  const hub = useDuelHub(open);
  const act = useDuelActions();
  const now = useNow(1000, open);
  const outgoing = hub.data?.invitations.outgoing ?? [];
  const busy = act.invite.isPending || act.inviteToRoom.isPending;
  const onError = (e: Error) => setHata(e.message);
  const call = (userId: string) => {
    setHata(null);
    if (roomId) act.inviteToRoom.mutate({ id: roomId, userId }, { onError });
    else act.invite.mutate({ toUserId: userId, scope }, { onError });
  };
  const row = (p: PlayerData, i: number) => {
    const bekleyen = outgoing.find((d) => d.userId === p.userId);
    const kalan = bekleyen ? Date.parse(bekleyen.expiresAt) - now : 0;
    const davetli = !!bekleyen && kalan > 0;
    const baskaSinav = p.sameExam === false;
    const durum = baskaSinav
      ? "Farklı sınava hazırlanıyor · davet edilemez"
      : p.inMatch
        ? "Şu an maçta"
        : `${p.online ? "Çevrimiçi" : "Çevrimdışı · bildirim gider"} · Lig ${points(p.rating)}`;
    return (
      <DuelPlayerRow
        key={p.userId}
        divider={i > 0}
        name={p.name}
        avatarUrl={p.avatarUrl}
        online={p.online}
        noteTone={davetli ? "accent" : "soft"}
        note={
          davetli
            ? `Davet gönderildi · ${mmss(kalan)}`
            : p.friend === "sent"
              ? `${durum} · istek gönderildi`
              : durum
        }
        action={
          <div className="flex shrink-0 items-center gap-1">
            {p.friend === "none" ? (
              <IconButton
                icon={UserPlus}
                label={`${p.name} arkadaş olarak ekle`}
                variant="ghost"
                onClick={() => act.friendRequest.mutate(p.userId, { onError })}
              />
            ) : null}
            {davetli && bekleyen ? (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => act.cancelInvite.mutate(bekleyen.id)}
              >
                Geri al
              </Button>
            ) : (
              <Button
                size="sm"
                variant={p.online ? "primary" : "secondary"}
                aria-label={`${p.name} oyuncusunu çağır`}
                disabled={busy || p.inMatch || baskaSinav}
                onClick={() => call(p.userId)}
              >
                Çağır
              </Button>
            )}
          </div>
        }
      />
    );
  };
  const liste = "overflow-hidden rounded-card border border-line bg-surface";
  const items = list.data?.items ?? [];
  const incoming = friends.data?.incoming ?? [];
  const dostlar = friends.data?.friends ?? [];
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={roomId ? "Salona çağır" : "Arkadaşını çağır"}
    >
      <div className="flex flex-col gap-3">
        <TextField
          label="Ada göre ara"
          placeholder="En az iki harf"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          type="search"
        />
        {hata ? <Notice tone="error">{hata}</Notice> : null}
        {!term && incoming.length > 0 ? (
          <>
            <Text variant="label" tone="subtle">
              Arkadaşlık istekleri
            </Text>
            <ul className={liste}>
              {incoming.map((p, i) => (
                <DuelPlayerRow
                  key={p.userId}
                  divider={i > 0}
                  name={p.name}
                  avatarUrl={p.avatarUrl}
                  online={p.online}
                  note="Arkadaşlık isteği"
                  action={
                    <div className="flex shrink-0 gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          act.friendRespond.mutate({
                            userId: p.userId,
                            accept: false,
                          })
                        }
                      >
                        Reddet
                      </Button>
                      <Button
                        size="sm"
                        onClick={() =>
                          act.friendRespond.mutate(
                            { userId: p.userId, accept: true },
                            { onError },
                          )
                        }
                      >
                        Kabul et
                      </Button>
                    </div>
                  }
                />
              ))}
            </ul>
          </>
        ) : null}
        {!term && dostlar.length > 0 ? (
          <>
            <Text variant="label" tone="subtle">
              Arkadaşların
            </Text>
            <ul className={liste}>{dostlar.map(row)}</ul>
          </>
        ) : null}
        {!term ? (
          <Text variant="label" tone="subtle">
            Şu an çevrimiçi
          </Text>
        ) : null}
        {term.length === 1 ? (
          <Text variant="bodySm" tone="soft">
            Aramak için en az iki harf yaz.
          </Text>
        ) : list.isPending ? (
          <Skeleton className="h-16" radius="card" />
        ) : items.filter((p) => term || p.friend !== "friend").length === 0 ? (
          <Text variant="bodySm" tone="soft">
            {term
              ? "Bu adla aynı sınava hazırlanan aday bulunamadı."
              : "Şu an çevrimiçi kimse yok. Adını yazarak arayabilirsin; çevrimdışıysa davet bildirim olarak gider."}
          </Text>
        ) : (
          <ul className={liste}>
            {items.filter((p) => term || p.friend !== "friend").map(row)}
          </ul>
        )}
        <Text variant="bodySm" tone="subtle">
          Yalnız aynı sınava hazırlanan, düelloyu açmış adaylar çıkar. Aynı
          kişiye bekleyen ikinci davet gönderilmez.
        </Text>
      </div>
    </Dialog>
  );
}

/* ---------------------------------------------------------------- Şikâyet */
type ReportTarget =
  { kind: "room" } | { kind: "player"; userId: string; name: string };
const PLAYER_REASONS: {
  value: DuelReportReason;
  title: string;
  note: string;
}[] = [
  {
    value: "player_name",
    title: "Uygunsuz kullanıcı adı",
    note: "Küfür, hakaret ya da rahatsız edici ad",
  },
  {
    value: "behavior",
    title: "Hile ya da kötü davranış",
    note: "Oyunu bozan, kuralları çiğneyen davranış",
  },
  { value: "other", title: "Diğer", note: "Aşağıya kısaca yaz" },
];

function PickRow({
  title,
  note,
  selected,
  chevron = false,
  onClick,
}: {
  title: string;
  note: string;
  selected?: boolean;
  chevron?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role={chevron ? undefined : "radio"}
      aria-checked={chevron ? undefined : !!selected}
      onClick={onClick}
      className={cn(
        "tk-interactive flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-control border px-4 py-2 text-left",
        selected
          ? "border-accent bg-accent-soft"
          : "border-line bg-surface hover:border-ink-soft",
      )}
    >
      <span className="min-w-0 flex-1">
        <span className="type-subhead block text-ink">{title}</span>
        <span className="type-body-sm block text-ink-soft">{note}</span>
      </span>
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

/**
 * Şikâyet et (Doc 59 §13): uygunsuz salon adı ya da oyuncu. Önce hedef (tek hedef varsa bu adım
 * atlanır), sonra neden ve isteğe bağlı not. Oyuncu şikâyetinde "engelle" aynı penceredir.
 * Şikâyet panele düşer; kimin şikâyet ettiği karşı tarafa gösterilmez. Her açılışta temiz başlar
 * (çağıran `key` ile yeniden kurar).
 */
export function DuelReportDialog({
  open,
  onClose,
  matchId,
  roomName,
  players,
}: {
  open: boolean;
  onClose: () => void;
  matchId: string;
  /** Adlı salonda salon adı da şikâyet edilebilir. */
  roomName?: string | null;
  /** Benim dışımdaki oyuncular. */
  players: { userId: string; name: string }[];
}) {
  const act = useDuelActions();
  const targets: ReportTarget[] = [
    ...(roomName ? [{ kind: "room" } as const] : []),
    ...players.map((p) => ({
      kind: "player" as const,
      userId: p.userId,
      name: p.name,
    })),
  ];
  const tek = targets.length === 1 ? targets[0] : null;
  const [picked, setPicked] = useState<ReportTarget | null>(null);
  const [reason, setReason] = useState<DuelReportReason | null>(null);
  const [note, setNote] = useState("");
  const [block, setBlock] = useState(false);
  const [done, setDone] = useState<"sent" | "already" | null>(null);
  const [hata, setHata] = useState<string | null>(null);
  const target = picked ?? tek;
  const neden: DuelReportReason | null =
    target?.kind === "room" ? "room_name" : reason;
  const send = () => {
    if (!target || !neden) return;
    setHata(null);
    act.report.mutate(
      {
        matchId,
        reason: neden,
        userId: target.kind === "player" ? target.userId : undefined,
        message: note.trim() || undefined,
      },
      {
        onSuccess: (r) => {
          if (block && target.kind === "player")
            act.block.mutate(target.userId);
          setDone(r.alreadyReported ? "already" : "sent");
        },
        onError: (e) =>
          setHata(
            e instanceof ApiClientError
              ? e.message
              : "Şikâyet gönderilemedi. Bağlantını kontrol edip yeniden dene.",
          ),
      },
    );
  };
  const title = done
    ? "Şikâyet alındı"
    : !target
      ? "Neyi şikâyet ediyorsun?"
      : target.kind === "room"
        ? "Salon adını şikâyet et"
        : "Oyuncuyu şikâyet et";
  const footer = done ? (
    <div className="flex justify-end">
      <Button onClick={onClose}>Tamam</Button>
    </div>
  ) : target ? (
    <div className="flex justify-end">
      <Button disabled={!neden} loading={act.report.isPending} onClick={send}>
        Şikâyeti gönder
      </Button>
    </div>
  ) : undefined;
  return (
    <Dialog open={open} onClose={onClose} title={title} footer={footer}>
      <div className="flex flex-col gap-3">
        {done ? (
          <Notice
            tone="success"
            title={
              done === "already" ? "Bunu daha önce bildirmiştin" : "Teşekkürler"
            }
          >
            Şikâyetin ekibimize ulaştı; inceleyip gereğini yapacağız.
            {block && target?.kind === "player"
              ? ` ${target.name} engellendi: seni davet edemez, aynı maça düşmezsiniz.`
              : ""}
          </Notice>
        ) : !target ? (
          targets.length === 0 ? (
            <Text variant="bodySm" tone="soft">
              Bu maçta şikâyet edilecek başka oyuncu yok.
            </Text>
          ) : (
            targets.map((t) => (
              <PickRow
                key={t.kind === "room" ? "room" : t.userId}
                title={t.kind === "room" ? `Salon adı: ${roomName}` : t.name}
                note={t.kind === "room" ? "Salonun adı uygunsuz" : "Oyuncu"}
                chevron
                onClick={() => setPicked(t)}
              />
            ))
          )
        ) : (
          <>
            <div className="flex items-center gap-2">
              {!tek ? (
                <IconButton
                  icon={ChevronLeft}
                  label="Hedef seçimine dön"
                  variant="ghost"
                  onClick={() => {
                    setPicked(null);
                    setReason(null);
                  }}
                />
              ) : null}
              <Text variant="subhead" className="min-w-0 flex-1">
                {target.kind === "room" ? `“${roomName}”` : target.name}
              </Text>
            </div>
            {target.kind === "room" ? (
              <Text variant="bodySm" tone="soft">
                Bu salon adını uygunsuz olarak bildiriyorsun. Ekibimiz inceler;
                uygunsuzsa ad kaldırılır.
              </Text>
            ) : (
              <>
                <Text variant="label" tone="subtle">
                  Neden
                </Text>
                <div
                  role="radiogroup"
                  aria-label="Şikâyet nedeni"
                  className="flex flex-col gap-2"
                >
                  {PLAYER_REASONS.map((r) => (
                    <PickRow
                      key={r.value}
                      title={r.title}
                      note={r.note}
                      selected={reason === r.value}
                      onClick={() => setReason(r.value)}
                    />
                  ))}
                </div>
              </>
            )}
            <TextField
              label="Not (isteğe bağlı)"
              placeholder="Ne olduğunu kısaca yaz"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
            />
            {target.kind === "player" ? (
              <div className="flex items-center gap-3 rounded-control bg-surface-alt px-4 py-3">
                <div className="min-w-0 flex-1">
                  <Text variant="subhead">Bu oyuncuyu engelle</Text>
                  <Text variant="bodySm" tone="soft">
                    Seni davet edemez, aynı maça düşmezsiniz. Engeli Düello ›
                    İstatistik’ten kaldırabilirsin.
                  </Text>
                </div>
                <Switch
                  checked={block}
                  onChange={setBlock}
                  label="Bu oyuncuyu engelle"
                />
              </div>
            ) : null}
            {hata ? <Notice tone="error">{hata}</Notice> : null}
            <Text variant="bodySm" tone="subtle">
              Kimin şikâyet ettiği karşı tarafa gösterilmez.
            </Text>
          </>
        )}
      </div>
    </Dialog>
  );
}
