import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { Bell } from "lucide-react-native";
import { Alert, View } from "react-native";
import { DuelTeaserCard, ExamContextLine, ExamStrip, ForYouList, LeaderboardTeaser, LiveExamPanel, NextStepCard, RouteList, WeekSummaryLine } from "@/components/domain";
import { AppText, Button, Card, IconBadgeButton, Notice, Screen, Skeleton } from "@/components/ui";
import { homeKeys, todayIndexTr, useCoachBrief, useMe, type TodayTaskAction, type WeekDayState } from "@/features/home/queries";
import { useDuelActions } from "@/features/duel/queries";
import { useExams, useSetReminder } from "@/features/exams/queries";
import { useLeaderboardTeaser } from "@/features/progress/queries";
import { recordNotificationEvent, useUnreadCount, useUpdateNotificationSettings } from "@/features/notifications/queries";
import { routeToHref } from "@/lib/deep-links";
import { ApiError, NetworkError } from "@/lib/api";
import { readLocal, writeLocal } from "@/lib/local-store";
import { useNow } from "@/lib/use-now";
import { flushQueue, usePendingAnswers } from "@/lib/offline-queue";
import { useTheme } from "@/theme/ThemeProvider";

/** Eski sunucu `days` vermezse: aktif gün sayısından türetilmiş yedek çizelge. */
function yedekGunler(activeDays: number, todayIndex: number): WeekDayState[] {
  return Array.from({ length: 7 }, (_, i) => (i === todayIndex ? "today" : i < todayIndex ? (i < activeDays ? "done" : "missed") : "future"));
}

/** Selamda yalnız ilk ad ("Ahmet Yılmaz" → "Ahmet"); ad yoksa ya da anonimse ("Aday") selam yalın kalır. */
function ilkAd(displayName: string | null | undefined): string | null {
  const ad = (displayName ?? "").trim().split(/\s+/)[0] ?? "";
  return ad && ad !== "Aday" ? ad : null;
}

function selam(hour: number): string {
  if (hour < 6) return "İyi geceler";
  if (hour < 12) return "Günaydın";
  if (hour < 18) return "İyi günler";
  return "İyi akşamlar";
}

/**
 * Bugün v3 (Doc 49/16): tek adım ana sayfa. Beş sabit blok — bağlam satırı, Sıradaki (tek birincil
 * düğme), Bugünün rotası (2–6), Senin için (≤3), Bu hafta. Karar SUNUCUDA (`homeV3`); eski
 * sunucuda `todayTask`'a düşer. Kapı yok; gezinme sekmelerde ve Çalış'ta.
 */
export default function BugunScreen() {
  const router = useRouter();
  const examsQ = useExams();
  const unread = useUnreadCount();
  const tahta = useLeaderboardTeaser();
  const liveExam = (examsQ.data ?? []).find((e) => e.publishMode === "takvimli" && e.availability === "open") ?? null;
  const liveNow = useNow(1000, Boolean(liveExam) || Boolean(examsQ.data?.some((e) => e.publishMode === "takvimli" && e.availability === "upcoming")));
  const qc = useQueryClient();
  const { space } = useTheme();
  const me = useMe();
  const brief = useCoachBrief();
  const pending = usePendingAnswers();

  const offline = brief.isError && brief.error instanceof NetworkError;
  const data = brief.data;
  // Düello kartı: eylem duruma göre (rakip bul · daveti kabul et · premium); kurallar sunucuda.
  const duelAct = useDuelActions();
  const duelNow = useNow(1000, !!data?.duel?.invitation);
  const duelHata = (baslik: string) => (e: Error) => Alert.alert(baslik, e.message);
  const duelMac = (id: string) => router.push({ pathname: "/duello/mac/[id]", params: { id } });
  const duelEylem = () => {
    const d = data?.duel;
    if (!d) return;
    if (d.state === "limit") return router.push("/paywall");
    if (d.state === "invite" && d.invitation) {
      return duelAct.respond.mutate({ id: d.invitation.id, accept: true }, { onSuccess: (r) => { void qc.invalidateQueries({ queryKey: homeKeys.brief }); if (r.matchId) duelMac(r.matchId); }, onError: (e) => { void qc.invalidateQueries({ queryKey: homeKeys.brief }); duelHata("Davet kabul edilemedi")(e); } });
    }
    duelAct.enqueue.mutate({ kind: "mixed", id: null }, { onSuccess: (r) => (r.status === "matched" ? duelMac(r.matchId) : router.push({ pathname: "/duello/ara", params: { scopeKind: "mixed", scopeId: "", label: "Karışık" } })), onError: duelHata("Eşleşme başlatılamadı") });
  };
  const announcement = data?.cards?.find((c) => c.type === "announcement") ?? null;
  const task = data?.todayTask ?? null;
  const v3 = data?.homeV3 ?? null;
  const weekly = data?.gamification?.weekly;
  const days = weekly?.days ?? yedekGunler(weekly?.activeDays ?? 0, todayIndexTr());
  const goal = data?.today?.goal ?? null;
  const answered = data?.today?.answered ?? 0;
  const trHour = Number(new Date().toLocaleString("tr-TR", { hour: "2-digit", hour12: false, timeZone: "Europe/Istanbul" }).slice(0, 2));

  /** Sunucunun verdiği eylemi çalıştırır — tek yer (Doc 48: istemci kural bilmez). */
  function run(action: TodayTaskAction) {
    if (action.type === "open_flashcards") {
      // route: "/kartlar?topicId=…&mode=due" — sorgu sunucudan, istemci yalnız aktarır.
      const qs = new URLSearchParams((action.route ?? "").split("?")[1] ?? "");
      router.push({ pathname: "/kartlar", params: { mode: qs.get("mode") ?? "due", topicId: qs.get("topicId") ?? "", courseId: qs.get("courseId") ?? "", unitSlug: qs.get("unitSlug") ?? "", source: action.source } });
      return;
    }
    if (action.type === "open_summary") {
      const slug = action.route?.replace(/^\/ozet\//, "") ?? "";
      if (slug) router.push({ pathname: "/ozet/[slug]", params: { slug } });
      return;
    }
    if (action.type === "open_exams") {
      const m = action.route?.match(/^\/denemeler\/([0-9a-fA-F-]{36})$/);
      if (m) router.push({ pathname: "/(tabs)/denemeler/[examId]/kurallar", params: { examId: m[1]!, role: "" } });
      else router.push("/(tabs)/denemeler");
      return;
    }
    if (action.type === "resume_session" && action.sessionId) {
      router.push({ pathname: "/seans", params: { resume: action.sessionId, source: action.source } });
      return;
    }
    router.push({
      pathname: "/seans",
      params: {
        source: action.source,
        count: String(action.count ?? 10),
        recipe: action.recipe ?? "",
        focusKind: action.focus?.kind ?? "coach",
        courseId: action.focus?.courseId ?? "",
        topicId: action.focus?.topicId ?? "",
        ...(action.focus?.kind === "wrongs" ? { mode: "review" } : {}),
        ...(action.fromBookmarks ? { fromBookmarks: "1", title: "Favoriler" } : {}),
        ...(action.articleNos && action.articleNos.length > 0 ? { articleNos: action.articleNos.join(","), title: action.focus?.label ?? "" } : {}),
      },
    });
  }

  // Sıradaki: v3 varsa sunucunun adımı; yoksa Doc 48 görev kartından türet (eski sunucu).
  const next = v3?.nextStep ?? (task ? { kind: task.kind === "resume" ? ("resume" as const) : ("questions" as const), eyebrow: "SIRADAKİ", title: task.title, reason: task.reason, badge: null, estimateMin: null, action: task.action } : null);
  const rotaSatirlari = (v3?.route ?? []).map((r) => ({ key: r.key, label: r.label, detail: r.detail, estimateMin: r.estimateMin ?? null, done: r.done, onPress: r.action ? () => run(r.action!) : null }));
  // Bugünün sayımı (kullanıcı kararı 31 Eki): rota alt satırı, kart değil. Sıfırda dürüst metin.
  const t = v3?.today;
  const bugunSatiri = t
    ? t.answered === 0
      ? `Bugün henüz başlamadın · hedef ${t.goal} soru`
      : `Bugün ${t.answered} soru${t.accuracyPct != null ? ` · %${t.accuracyPct} doğru` : ""} · hedef ${t.goal}${t.answered >= t.goal ? " ✓" : ""}`
    : goal != null
      ? answered === 0
        ? `Bugün henüz başlamadın · hedef ${goal} soru`
        : `Bugün ${answered} soru · hedef ${goal}${answered >= goal ? " ✓" : ""}`
      : null;
  // Randevu şeridi (Figma 118:1537): sunucu verir; "bugün gösterme" cihazda denemeye+güne özel.
  const strip = data?.examStrip ?? null;
  const [stripHidden, setStripHidden] = useState<string | null>(null);
  const stripKey = strip ? `${strip.examId}:${new Date(liveNow).toLocaleDateString("tr-TR")}` : null;
  useEffect(() => {
    let alive = true;
    void readLocal<string | null>("home.examStrip.hidden", null).then((v) => { if (alive) setStripHidden(v); });
    return () => { alive = false; };
  }, []);
  const setStripRem = useSetReminder(strip?.examId ?? "");
  const updateSettings = useUpdateNotificationSettings();
  const dismissStrip = () => {
    if (!strip || !stripKey) return;
    Alert.alert("Şeridi kapat", `${strip.title} rota listende kalır; hatırlatma tercihin değişmez.`, [
      { text: "Bugün gösterme", onPress: () => { setStripHidden(stripKey); void writeLocal("home.examStrip.hidden", stripKey); } },
      { text: "Artık gösterme", style: "destructive", onPress: () => updateSettings.mutate({ homeExamStripEnabled: false }, { onSuccess: () => void qc.invalidateQueries({ queryKey: homeKeys.brief }) }) },
      { text: "Vazgeç", style: "cancel" },
    ]);
  };
  const seninIcin = (v3?.forYou ?? []).map((f, i) => ({ key: `${f.kind}:${i}`, label: f.label, ctaLabel: f.ctaLabel, onPress: () => run(f.action) }));

  return (
    <Screen style={{ paddingTop: space.s2, paddingBottom: 120, gap: space.s5 }}>
      {/* Üst satır: selam + zil (Doc 52 §9; rozet okunmamış sayısı). */}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.s3, minHeight: 44 }}>
        <AppText variant="bodySm" tone="soft" accessibilityRole="header" style={{ flex: 1 }} numberOfLines={1}>
          {ilkAd(me.data?.displayName) ? `${selam(trHour)}, ${ilkAd(me.data?.displayName)}` : selam(trHour)}
        </AppText>
        <IconBadgeButton icon={Bell} label="Bildirimler" count={unread.data ?? 0} onPress={() => router.push("/bildirimler")} style={{ marginRight: -10 }} />
      </View>

      {/* Tek şerit: kuyruk > duyuru > çevrimdışı/hata (yalnız gerekince). */}
      {pending > 0 ? (
        <Card tone="alt" style={{ gap: space.s2 }}>
          <AppText variant="subhead">{pending} cevap gönderilmeyi bekliyor</AppText>
          <AppText variant="bodySm" tone="soft">
            Çevrimdışı çözdüklerin cihazda; bağlantı gelince kendiliğinden gider.
          </AppText>
          <Button title="Şimdi gönder" variant="secondary" onPress={() => void flushQueue().then(() => qc.invalidateQueries({ queryKey: homeKeys.brief }))} />
        </Card>
      ) : announcement ? (
        <Card tone="accent" style={{ gap: space.s2 }}>
          <AppText variant="label" tone="accentInk">
            DUYURU
          </AppText>
          <AppText variant="subhead">{announcement.title}</AppText>
          {announcement.body ? (
            <AppText variant="bodySm" tone="soft">
              {announcement.body}
            </AppText>
          ) : null}
          {announcement.cta ? (
            <Button
              title={announcement.cta.label}
              variant="secondary"
              onPress={() => {
                const id = announcement.meta?.notificationId;
                if (typeof id === "string") void recordNotificationEvent(id, "clicked", "inbox");
                router.push(routeToHref(announcement.cta?.route) as never);
              }}
            />
          ) : null}
        </Card>
      ) : offline ? (
        <Notice tone="warning" title="Çevrimdışısın">
          {data ? "Son bilinen durum gösteriliyor; yeni tur için bağlantı gerekiyor." : "Bağlantı gelince Bugün yüklenecek."}
        </Notice>
      ) : brief.isError ? (
        <Notice tone="error" title="Koç yüklenemedi">
          {brief.error instanceof ApiError ? `${brief.error.message} (${brief.error.code})` : brief.error.message}
        </Notice>
      ) : null}

      {!data && brief.isPending ? (
        <View style={{ gap: space.s3 }}>
          <Skeleton height={60} radiusKey="control" />
          <Skeleton height={229} radiusKey="card" />
          <Skeleton height={200} radiusKey="card" />
        </View>
      ) : data ? (
        <>
          {/* 1) Bağlam satırı: geri sayım küçük ama görünür (karar 1) + hafta çizelgesi. */}
          <ExamContextLine
            daysLeft={data.exam.daysLeft}
            examName={data.exam.name}
            activeDays={weekly?.activeDays ?? days.filter((d) => d === "done").length}
            goalDays={weekly?.goalDays ?? 5}
            days={days}
            onPickDate={() => router.push("/(tabs)/ben/ayarlar")}
          />

          {/* Randevu şeridi: bugün saati gelmemiş haftalık deneme (Figma 118:1537); ✕ ile bugün/artık gizlenir. */}
          {strip && !liveExam && stripHidden !== stripKey ? (
            <ExamStrip
              title={strip.title}
              startAt={strip.startAt}
              now={liveNow}
              reminding={strip.reminding}
              busy={setStripRem.isPending}
              onPress={() => router.push({ pathname: "/(tabs)/denemeler/[examId]/kurallar", params: { examId: strip.examId, role: "" } })}
              onRemind={() => setStripRem.mutate(!strip.reminding, { onSuccess: () => void qc.invalidateQueries({ queryKey: homeKeys.brief }) })}
              onDismiss={dismissStrip}
            />
          ) : null}

          {/* Canlı haftalık deneme penceresi açıkken (Doc 50) sıradaki kartın yerine geçer. */}
          {liveExam ? (
            <LiveExamPanel
              exam={liveExam}
              now={liveNow}
              paemLine={null}
              onJoin={() => router.push(liveExam.myState === "in_progress" ? { pathname: "/seans", params: { exam: liveExam.id, role: liveExam.my?.active?.role ?? "", title: liveExam.title } } : { pathname: "/(tabs)/denemeler/[examId]/kurallar", params: { examId: liveExam.id, role: "" } })}
              onRules={() => router.push({ pathname: "/(tabs)/denemeler/[examId]/kurallar", params: { examId: liveExam.id, role: "" } })}
              onResult={() => liveExam.my?.official && router.push({ pathname: "/deneme-sonuc/[attemptId]", params: { attemptId: liveExam.my.official.attemptId } })}
            />
          ) : next ? (
            /* 2) Sıradaki — ekranın tek birincil düğmesi. */
            <NextStepCard
              eyebrow={next.eyebrow}
              title={next.title}
              reason={next.reason}
              badge={next.badge}
              ctaLabel={next.action.type === "resume_session" ? "Devam et" : next.kind === "done" ? next.action.label : "Başla"}
              onPress={() => run(next.action)}
              disabled={offline && next.action.type !== "resume_session"}
              secondary={task?.kind === "resume" && task.finishSessionId ? { label: "Şimdilik bitir, sonucu gör", onPress: () => router.push({ pathname: "/sonuc", params: { sessionId: task.finishSessionId! } }) } : null}
            />
          ) : null}

          {/* 3) Bugünün rotası (2–6 madde, sayı koçun). */}
          {rotaSatirlari.length > 0 ? (
            <RouteList
              rows={rotaSatirlari}
              footer={bugunSatiri}
              onFooter={() => router.push("/(tabs)/ben/performans")}
              onPlan={() => router.push(data.plan ? "/planim" : { pathname: "/planim", params: { kur: "1" } })}
            />
          ) : null}

          {/* Düello kartı (Doc 59 §11): rota ile "Senin için" arasında; düello kapalıysa sunucu null döner. */}
          {data.duel ? (
            <DuelTeaserCard
              state={data.duel.state}
              rating={data.duel.rating}
              subtitle={data.duel.subtitle}
              line={data.duel.line}
              remainingMs={data.duel.invitation ? Date.parse(data.duel.invitation.expiresAt) - duelNow : null}
              busy={duelAct.respond.isPending || duelAct.enqueue.isPending}
              onPress={() => router.push("/(tabs)/kutuphane/duello")}
              onAction={duelEylem}
            />
          ) : null}

          {/* 4) Senin için (≤3). */}
          <ForYouList rows={seninIcin} />

          {/* 5) Bugünün tahtası — Senin için'in altında (kullanıcı kararı 2 Kas 2026); eski sunucuda yok → gizli. */}
          {tahta.data ? <LeaderboardTeaser data={tahta.data} onPress={() => router.push("/(tabs)/ben/liderlik")} /> : null}

          {/* 6) Bu hafta (eski sunucuda `week` yok → gizli). */}
          {v3?.week ? (
            <WeekSummaryLine
              left={`${v3.week.solved} soru · ${v3.week.activeDays}/${v3.week.goalDays} gün`}
              right={v3.week.rankName}
            />
          ) : null}
        </>
      ) : null}
    </Screen>
  );
}
