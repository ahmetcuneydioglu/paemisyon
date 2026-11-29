import { useRouter } from "expo-router";
import { ArrowLeft, Bell, BookOpen, Flame, Inbox, Play, RotateCcw, Search, Shuffle, Star, Trophy, Zap } from "lucide-react-native";
import { useState } from "react";
import { View } from "react-native";
import { CountdownHeader, CourseTile, FeedbackPanel, FlashCard, FlashcardEntry, FlashcardKindBadge, FlashcardResultPanel, FlashcardStateBar, LegislationRow, NotificationRow, QuestionMedia, QuestionMetaRow, QuestionOption, QuestionStem, RatingBar, ResultPanel, SessionProgress, SessionTitleBlock, TaskHero, ToolRow, UndoStrip, type OptionState, ShareQuestionCard, CourseCard, ResumeStrip, TestCard, CoveragePanel, UpsellStrip, ExamContextLine, ForYouList, LeaderboardTeaser, NextStepCard, ReviewPromptSheet, RouteList, WeekSummaryLine, LeaderboardList, LeaderboardMyRank, LeaderboardPodium, RankAvatar, RankLabel, RankSystemSheet, AnswerStrip, CompareTable, ConnectionNotice, DuelCodeBox, DuelInviteCard, DuelPlayerRow, DuelTeaserCard, DuelPodium, DuelScoreboard, DuelStatusLine, DuelTimerBar, LobbySeat, RevealPair, RewardTiles, RoomScoreboard, StandingList } from "@/components/domain";
import type { Flashcard } from "@/features/flashcards/queries";
import type { LeaderboardRow, RankCatalogItem } from "@/features/progress/queries";
import type { InboxItem } from "@/features/notifications/queries";
import type { ShareCardData } from "@/features/quiz/share";
import {
  ActionTile,
  ShortcutButton,
  ActionBar,
  AppText,
  Badge,
  Button,
  Card,
  Chip,
  CountBadge,
  EmptyState,
  IconBadgeButton,
  IconButton,
  ListRow,
  Notice,
  ProgressBar,
  Screen,
  SegmentBar,
  Sheet,
  Skeleton,
  StatTile,
  TextField,
  WeekDots,
  SelectMenu,
} from "@/components/ui";
import { useTheme, type ThemePreference } from "@/theme/ThemeProvider";
import { type TypeRole } from "@/theme/tokens";

/**
 * Bileşen galerisi (Doc 49 F2): storybook yerine uygulama içi. Her bileşen gerçek token'larla,
 * her varyantıyla; açık/koyu geçişi üstte. Göz testi protokolü (00-plan §4) bu ekranda koşar.
 * Yalnız geliştirme derlemesinde Ben › Geliştirici'den açılır.
 */
const paylasimOrnegi: ShareCardData = {
  questionId: "00000000-0000-0000-0000-000000000000",
  difficultyLabel: "Zor",
  articleLabel: "PVSK · md. 4/A",
  stem: "PVSK'ye göre durdurma için hangisi gereklidir?",
  options: [
    { label: "A", text: "Savcıdan yazılı izin" },
    { label: "B", text: "Kesin suç delili" },
    { label: "C", text: "Makul bir sebep" },
    { label: "D", text: "Önceden verilmiş ihbar" },
    { label: "E", text: "Mahkeme kararı" },
  ],
  answer: { correctLabel: "C", explanation: "Durdurma için makul bir sebep gerekir.", basis: "2559 sayılı PVSK md. 4/A" },
  url: "https://paemisyon.com/s/ornek",
};

// Liderlik örnekleri: 8 rütbe adı sunucu kataloğunun kopyasıdır (yalnız galeri verisi).
const RUTBELER = ["Aday", "Devriye", "Kıdemli Devriye", "Ekip Amiri", "Grup Amiri", "Ekipler Amiri", "Birim Amiri", "Komiserlik Kapısı"];
const liderlikSatiri = (rank: number, displayName: string, level: number, points: number, xp: number, over: Partial<LeaderboardRow> = {}): LeaderboardRow => ({
  rank,
  isMe: false,
  displayName,
  avatarUrl: null,
  points,
  xp,
  level,
  rankName: RUTBELER[level - 1] ?? "Aday",
  correct: Math.round(xp * 0.4),
  accuracy: 65,
  sessions: Math.round(xp / 13),
  badges: level,
  lastActive: "2026-11-03",
  ...over,
});
const liderlikOrnegi = [
  liderlikSatiri(1, "latte", 6, 2545, 4120),
  liderlikSatiri(2, "muhammedozdogan39", 5, 1316, 2210),
  liderlikSatiri(3, "Mustafa ÖZDALAR", 4, 716, 1180),
  liderlikSatiri(4, "eneskula0655", 4, 549, 1142),
  liderlikSatiri(5, "Karga", 4, 430, 1119, { isMe: true }),
];
// Sunucu kataloğunun galeri kopyası (`/progress/leaderboard` → ranks); üründe sunucudan gelir.
const RUTBE_KATALOGU: RankCatalogItem[] = RUTBELER.map((name, i) => ({ level: i + 1, name, minScore: [0, 150, 400, 900, 1800, 3500, 7000, 12000][i] ?? 0 }));
const benimSatirim = { ...liderlikSatiri(51, "Ahmet", 5, 33, 2793, { isMe: true }), pointsToNext: 1, nextName: "h6bz9w4584" };
// Galeri örnekleri modül yüklenirken bir kez kurulur (render saf kalır).
const GALERI_ANI = Date.now();
const bildirimOrnegi = (over: Partial<InboxItem>): InboxItem => ({
  id: "00000000-0000-0000-0000-000000000001",
  category: "exam",
  priority: "normal",
  title: "Sonucun açıklandı",
  body: "14. Haftalık Deneme: 68 net. Soru bazlı incelemeye geç.",
  imageUrl: null,
  ctaLabel: "Sonucu gör",
  route: "denemeler",
  webPath: "/denemeler",
  data: null,
  readAt: null,
  openedAt: null,
  scheduledAt: new Date(GALERI_ANI - 12 * 60_000).toISOString(),
  createdAt: new Date(GALERI_ANI).toISOString(),
  ...over,
});
const bildirimOrnekleri = [
  bildirimOrnegi({}),
  bildirimOrnegi({ id: "00000000-0000-0000-0000-000000000002", category: "daily_question", title: "Günün sorusu hazır", body: "PVSK md. 4/A: durdurma şartları. 60 saniye.", ctaLabel: null, readAt: new Date(GALERI_ANI).toISOString(), scheduledAt: new Date(GALERI_ANI - 30 * 3_600_000).toISOString() }),
  bildirimOrnegi({ id: "00000000-0000-0000-0000-000000000003", category: "new_content", title: "Yeni kanun metni", body: "7593 sayılı Kanun bankaya işlendi.", ctaLabel: null, data: { minAppVersion: "9.9.0" } }),
];

/** Bilgi kartı örneği (Doc 56; Figma 158:782): kaynak etiketi yok, madde rozetleri kamuya açık. */
const kartOrnegi: Flashcard = {
  id: "00000000-0000-0000-0000-00000000c001",
  kind: "qa",
  front: "Temel hak ve hürriyetler hangi hâllerde ve hangi araçla sınırlanabilir?",
  back: "Yalnız kanunla ve Anayasa’nın ilgili maddelerinde belirtilen sebeplere bağlı olarak sınırlanabilir.",
  explanation: "md 13: Sınırlama hakkın **özüne dokunamaz**; Anayasa’nın sözüne ve ruhuna, demokratik toplum düzenine, laik Cumhuriyete ve ölçülülük ilkesine aykırı olamaz.",
  difficulty: 2,
  topic: { id: "t", name: "Anayasa" },
  unit: { slug: "anayasa-temel-haklar-rejimi", title: "Temel hakların rejimi" },
  articles: [
    { no: "13", title: "Temel hak ve hürriyetlerin sınırlanması", legislationSlug: "t-c-anayasasi" },
    { no: "15", title: null, legislationSlug: "t-c-anayasasi" },
  ],
  bookmarked: false,
  state: { state: "learning", due: true, hard: false, dueAt: null },
};
const kartSayimi = { total: 24, new: 9, learning: 13, learned: 2, due: 6, hard: 3, favorites: 0, locked: 0 };
const kartSonucu = { sessionId: "s", summary: { reviewed: 20, known: 16, again: 4, uniqueCards: 18, knownPct: 80 }, due: { count: 0, nextAt: new Date(GALERI_ANI + 86_400_000).toISOString() }, dailyGoal: { target: 40, done: 36 } };

const seansAraclari = [
  { key: "favorite" as const, label: "Favori", active: true, onPress: () => {} },
  { key: "coach" as const, label: "Koça sor", onPress: () => {} },
  { key: "report" as const, label: "Hata bildir", onPress: () => {} },
];

const DUEL_ORNEK = [
  { userId: "1", name: "Büşra Ö.", score: 702 },
  { userId: "2", name: "Melisa E.", score: 655 },
  { userId: "3", name: "Ahmet C.", score: 610 },
  { userId: "4", name: "Kerem K.", score: 544 },
  { userId: "5", name: "Hamza Ö.", score: 402 },
  { userId: "6", name: "Bülent G.", score: 310 },
];

export default function GaleriScreen() {
  const router = useRouter();
  const { colors, space, preference, setPreference } = useTheme();
  const [chip, setChip] = useState<"coach" | "course" | "wrongs">("coach");
  const [donem, setDonem] = useState<"week" | "month" | "all">("week");
  const [sheet, setSheet] = useState(false);
  const [rutbeSheet, setRutbeSheet] = useState(false);
  const [reviewSheet, setReviewSheet] = useState<"seri" | "varsayilan" | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [kartArka, setKartArka] = useState(false);
  const [kartFavori, setKartFavori] = useState(false);
  const roles: TypeRole[] = ["display", "title", "heading", "subhead", "body", "bodySm", "label", "stat"];
  const prefs: { value: ThemePreference; label: string }[] = [
    { value: "system", label: "Sistem" },
    { value: "dark", label: "Koyu" },
    { value: "light", label: "Açık" },
  ];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Screen inset="none" style={{ paddingBottom: 120 }}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: space.s3 }}>
          <IconButton icon={ArrowLeft} label="Kapat" variant="ghost" onPress={() => router.back()} />
          <AppText variant="title" style={{ flex: 1 }}>
            Galeri
          </AppText>
        </View>
        <View style={{ flexDirection: "row", gap: space.s2 }}>
          {prefs.map((p) => (
            <Chip key={p.value} label={p.label} selected={preference === p.value} onPress={() => setPreference(p.value)} />
          ))}
        </View>

        <Section title="Tipografi">
          {roles.map((r) => (
            <View key={r} style={{ gap: 2 }}>
              <AppText variant="label" tone="subtle">
                {r}
              </AppText>
              <AppText variant={r}>{r === "display" || r === "stat" ? "361" : "Koruma tedbirleri ve gözaltı"}</AppText>
            </View>
          ))}
        </Section>

        <Section title="Renk tonları">
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.s2 }}>
            {(["bg", "surface", "surfaceAlt", "line", "accent", "accentSoft", "success", "successSoft", "warning", "warningSoft", "danger", "dangerSoft"] as const).map((k) => (
              <View key={k} style={{ width: 72, gap: 4 }}>
                <View style={{ height: 40, borderRadius: 10, backgroundColor: colors[k], borderWidth: 1, borderColor: colors.line }} />
                <AppText variant="label" tone="subtle" style={{ textTransform: "none", fontSize: 10 }}>
                  {k}
                </AppText>
              </View>
            ))}
          </View>
        </Section>

        <Section title="Düğmeler">
          <Button title="Göreve başla" onPress={() => {}} />
          <Button title="Sonra" variant="secondary" onPress={() => {}} />
          <Button title="Yükleniyor" loading onPress={() => {}} />
          <Button title="Turu bitir" variant="destructive" onPress={() => {}} />
          <Button title="Vazgeç" variant="ghost" onPress={() => {}} />
          <View style={{ flexDirection: "row", gap: space.s2 }}>
            <IconButton icon={Bell} label="Bildirimler" onPress={() => {}} />
            <IconButton icon={Search} label="Ara" variant="primary" onPress={() => {}} />
            <IconButton icon={Star} label="Favori" variant="ghost" onPress={() => {}} />
          </View>
        </Section>

        <Section title="Rozet ve çip">
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.s2 }}>
            <Badge>12 soru</Badge>
            <Badge tone="accent">Odak</Badge>
            <Badge tone="success">Doğru</Badge>
            <Badge tone="warning">Az veri</Badge>
            <Badge tone="danger">Zayıf</Badge>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.s2 }}>
            <Chip label="Koç seçsin" selected={chip === "coach"} onPress={() => setChip("coach")} />
            <Chip label="Ders veya konu" selected={chip === "course"} onPress={() => setChip("course")} />
            <Chip label="Yanlışlarım" selected={chip === "wrongs"} onPress={() => setChip("wrongs")} />
            <Chip label="Pasif" disabled />
          </View>
        </Section>

        <Section title="Açılır seçim menüsü">
          <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.s3 }}>
            <AppText variant="heading">Sıralama</AppText>
            <SelectMenu label="Dönem" value={donem} onChange={setDonem} options={[{ value: "week", label: "Haftalık" }, { value: "month", label: "Aylık" }, { value: "all", label: "Tüm zamanlar" }]} />
          </View>
        </Section>

        <Section title="İlerleme">
          <ProgressBar value={0.72} label="Anayasa" />
          <ProgressBar value={0.48} tone="warning" label="Mevzuat" />
          <ProgressBar value={0.13} tone="danger" label="Ceza" />
          <SegmentBar total={12} done={3} />
          <WeekDots days={["done", "done", "done", "done", "today", "empty", "empty"]} />
        </Section>

        <Section title="İstatistik kutuları">
          <View style={{ flexDirection: "row", gap: space.s3 }}>
            <StatTile label="PAEM 2027" value={361} unit="gün" emphasis />
            <StatTile label="Bu hafta" value="4/5" unit="gün" progress={0.8} tone="success" />
          </View>
          <View style={{ flexDirection: "row", gap: space.s3 }}>
            <StatTile label="Son deneme" value={null} hint="Henüz yeterli veri yok" />
            <StatTile label="Çözülen" value={1248} unit="soru" />
          </View>
        </Section>

        <Section title="Liste satırları">
          <Card style={{ paddingVertical: 0 }}>
            <ListRow title="Yanlışlarım" subtitle="43 soru tekrar bekliyor" trailing={<Badge tone="accent">43</Badge>} onPress={() => {}} />
            <ListRow title="Favoriler" subtitle="12 soru" onPress={() => {}} />
            <ListRow title="Bildirimler" leading={<Bell color={colors.ink} size={20} strokeWidth={1.75} />} trailing={<Badge>Açık</Badge>} divider={false} />
          </Card>
          <View style={{ flexDirection: "row", alignItems: "center", gap: space.s3 }}>
            <IconBadgeButton icon={Bell} label="Bildirimler" count={3} onPress={() => {}} />
            <IconBadgeButton icon={Bell} label="Bildirimler" count={120} onPress={() => {}} />
            <IconBadgeButton icon={Bell} label="Bildirimler" count={0} onPress={() => {}} />
            <CountBadge count={7} />
            <CountBadge count={7} tone="danger" />
          </View>
          <View style={{ gap: space.s2 }}>
            {bildirimOrnekleri.map((it, i) => (
              <NotificationRow key={it.id} item={it} onPress={() => {}} needsUpdate={i === 2} />
            ))}
          </View>
          <Card style={{ paddingVertical: 0 }}>
            <LegislationRow law="CMK" article="91" title="Gözaltı" meta="Kaldığın yer · 2 dk önce" onPress={() => {}} />
            <LegislationRow law="TCK" article="53" title="Belli hakları kullanmaktan yoksun bırakılma" meta="Doğrulandı: 24 Eyl 2026" onPress={() => {}} />
          </Card>
        </Section>

        <Section title="Liderlik (Doc 49/19 · Figma 172:990)">
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.s3 }}>
            {RUTBELER.map((ad, i) => (
              <RankLabel key={ad} level={i + 1} rankName={ad} emphasis />
            ))}
          </View>
          <View style={{ flexDirection: "row", alignItems: "flex-end", gap: space.s3 }}>
            <RankAvatar name="Ayşe Yılmaz" avatarUrl={null} level={1} size={36} />
            <RankAvatar name="ilker yıldız" avatarUrl={null} level={4} size={40} />
            <RankAvatar name="latte" avatarUrl={null} level={6} size={56} />
            <RankAvatar name="Komiser" avatarUrl={null} level={8} size={72} />
          </View>
          <LeaderboardPodium rows={liderlikOrnegi.slice(0, 3)} />
          <LeaderboardList rows={[...liderlikOrnegi.slice(3), liderlikSatiri(12, "Komiserlik Kapısı uzun ad denemesi", 8, 9999, 12340)]} />
          <LeaderboardList rows={[]} />
          <LeaderboardMyRank me={benimSatirim} ranks={RUTBE_KATALOGU} />
          <LeaderboardMyRank me={{ ...liderlikSatiri(0, "Yeni Aday", 1, 0, 0, { isMe: true }), pointsToNext: null, nextName: null }} ranks={RUTBE_KATALOGU} />
          <Button title="Rütbe sistemi sayfasını aç" variant="secondary" onPress={() => setRutbeSheet(true)} />
          <RankSystemSheet visible={rutbeSheet} onClose={() => setRutbeSheet(false)} me={benimSatirim} ranks={RUTBE_KATALOGU} activeDayPoints={15} />
        </Section>
        <Section title="Düello (Doc 59 · Figma Düello 283:1735)">
          <DuelScoreboard me={{ name: "Ahmet C.", score: 425 }} opponent={{ name: "Mustafa A.", score: 350, status: "thinking" }} seconds={12} clock="run" index={3} total={10} />
          <DuelTimerBar fraction={0.6} state="run" />
          <DuelScoreboard me={{ name: "Ahmet C.", score: 425 }} opponent={{ name: "Mustafa A.", score: 482, status: "answered" }} seconds={4} clock="urgent" index={3} total={10} />
          <DuelTimerBar fraction={0.2} state="urgent" />
          <RevealPair me={{ gained: 0, result: "wrong", detail: "doğru cevap B" }} opponent={{ name: "Mustafa A.", gained: 132, result: "correct", detail: "7,2 sn" }} />
          <RevealPair me={{ gained: 128, result: "correct", detail: "8,6 sn" }} opponent={{ name: "Mustafa A.", gained: 0, result: "blank" }} />
          <DuelTeaserCard state="find" rating={984} subtitle="10 soru · 30'ar saniye" line="12 aday çevrimiçi" onPress={() => {}} onAction={() => {}} />
          <DuelTeaserCard state="invite" rating={984} subtitle="10 soru · 30'ar saniye" line="Zeynep A. seni düelloya çağırıyor" remainingMs={53_000} onPress={() => {}} onAction={() => {}} />
          <DuelTeaserCard state="limit" rating={984} subtitle="10 soru · 30'ar saniye" line="Bugünkü hakkın doldu · yarın yeniden" onPress={() => {}} onAction={() => {}} />
          <DuelInviteCard name="Zeynep A." room={false} remainingMs={53_000} onAccept={() => {}} onDecline={() => {}} />
          <DuelInviteCard elevated name="Mustafa A." room remainingMs={95_000} onAccept={() => {}} onDecline={() => {}} />
          <DuelStatusLine check text="Cevabın kilitlendi · Mustafa düşünüyor" />
          <DuelStatusLine tone="danger" text="Süre bitince soru boş sayılır" />
          <ConnectionNotice connection="offline" onRetry={() => {}} />
          <RoomScoreboard rank={3} playerCount={6} score={482} seconds={11} clock="run" index={3} total={10} />
          <AnswerStrip players={DUEL_ORNEK.map((p, i) => ({ userId: p.userId, name: p.name, answered: i !== 3 && i !== 5 }))} />
          <StandingList rows={DUEL_ORNEK.map((p, i) => ({ userId: p.userId, rank: i + 1, name: p.name, isMe: i === 2, score: p.score, gained: i === 4 ? null : i === 1 || i === 5 ? 0 : 141 - i * 6, move: i === 2 ? "up" : i === 1 ? "down" : null }))} />
          <DuelPodium rows={DUEL_ORNEK.slice(0, 3).map((p, i) => ({ userId: p.userId, placement: i + 1, name: p.name, score: p.score * 2, isMe: i === 2 }))} />
          <View style={{ flexDirection: "row", gap: space.s2 }}>
            <LobbySeat player={{ name: "Ahmet C.", isHost: true, isReady: true, isMe: true }} />
            <LobbySeat player={{ name: "Büşra Ö.", isHost: false, isReady: true, isMe: false }} />
          </View>
          <View style={{ flexDirection: "row", gap: space.s2 }}>
            <LobbySeat player={{ name: "Hamza Ö.", isHost: false, isReady: false, isMe: false }} />
            <LobbySeat player={null} />
          </View>
          <DuelCodeBox code="S4KD9P" hint="9:41 geçerli · tek kullanımlık" />
          <DuelCodeBox compact code="S4KD9P" />
          <Card style={{ padding: 0 }}>
            <DuelPlayerRow name="Büşra Ö." online note="Çevrimiçi · Lig 1.204" action={<Button title="Çağır" size="sm" />} />
            <DuelPlayerRow divider name="Bülent G." online note="Davet gönderildi · 0:54" noteTone="accent" action={<Button title="Geri al" size="sm" variant="ghost" />} />
            <DuelPlayerRow divider name="Burak A." note="Çevrimdışı · bildirim gider" action={<Button title="Çağır" size="sm" variant="secondary" />} />
          </Card>
          <RewardTiles items={[{ icon: <Zap size={18} color={colors.accentInk} />, value: "+60 XP", label: "Kazanılan" }, { icon: <Trophy size={18} color={colors.accentInk} />, value: "+12", label: "Lig 1.048" }, { icon: <Flame size={18} color={colors.accentInk} />, value: "4", label: "Galibiyet serisi" }]} />
          <CompareTable rows={[{ label: "Doğru", mine: "8", theirs: "6" }, { label: "Yanlış", mine: "2", theirs: "3" }, { label: "Ortalama süre", mine: "6,4 sn", theirs: "9,8 sn" }]} />
        </Section>
        <Section title="Bugün v3 (Doc 49/16)">
          <ExamContextLine daysLeft={184} examName="PAEM 2027" activeDays={3} goalDays={5} days={["done", "done", "done", "today", "future", "future", "future"]} onPickDate={() => {}} />
          <NextStepCard eyebrow="SIRADAKİ · ANAYASA · YÜRÜTME" title="4 dk özet, sonra 10 soru" reason="Dün 3 yanlışın bu konudandı; önce özeti oku, sonra soruları çöz." badge="%42 · en zayıf" ctaLabel="Başla" onPress={() => {}} />
          <NextStepCard eyebrow="SIRADAKİ · ANAYASA · YÜRÜTME" title="Anayasa · Yürütme turuna devam et" reason="6/10 · 12 dk önce" ctaLabel="Devam et" onPress={() => {}} />
          <RouteList
            rows={[
              { key: "d", label: "Günün Quizi", detail: "tamam", estimateMin: null, done: true, onPress: null },
              { key: "s", label: "Yürütme özeti", detail: null, estimateMin: 4, done: false, onPress: () => {} },
              { key: "q", label: "10 soru · Yürütme", detail: "4/10", estimateMin: 3, done: false, onPress: () => {} },
              { key: "r", label: "Yanlış tekrarı", detail: "4 soru", estimateMin: 1, done: false, onPress: () => {} },
            ]}
            footer="Günlük hedef 20 soru · 5"
            onPlan={() => {}}
          />
          <ForYouList
            rows={[
              { key: "w", label: "Yanlış kuyruğu · 4 soru", ctaLabel: "Çöz", onPress: () => {} },
              { key: "t", label: "İdari Yargı · %48", ctaLabel: "10 soru", onPress: () => {} },
              { key: "e", label: "Deneme 4 · Cmt 20:00 · 100 soru", ctaLabel: "Hatırlat", onPress: () => {} },
            ]}
          />
          <LeaderboardTeaser
            data={{
              period: "today",
              scorers: 41,
              top: [
                { rank: 1, displayName: "Ayşe K.", points: 38, isMe: false },
                { rank: 2, displayName: "Mehmet D.", points: 31, isMe: false },
                { rank: 3, displayName: "Zeynep A.", points: 27, isMe: false },
              ],
              me: { rank: 7, points: 18, pointsToNext: 3, nextName: "Burak" },
              line: "Önünde Burak var — fark 3 doğru.",
            }}
            onPress={() => {}}
          />
          <LeaderboardTeaser data={{ period: "today", scorers: 0, top: [], me: null, line: "Tahta bugün bomboş — ilk sırayı kapma şansı." }} onPress={() => {}} />
          <WeekSummaryLine left="142 soru · 3/5 gün" right="Komiser Yardımcısı" />
          {/* Doc 57: mağaza değerlendirme alt sayfası — metinler sunucudan gelir; burada iki örnek. */}
          <View style={{ flexDirection: "row", gap: 12 }}>
            <Button title="Değerlendirme · varsayılan" variant="secondary" size="sm" onPress={() => setReviewSheet("varsayilan")} />
            <Button title="Değerlendirme · seri" variant="secondary" size="sm" onPress={() => setReviewSheet("seri")} />
          </View>
          <ReviewPromptSheet
            visible={reviewSheet != null}
            prompt={
              reviewSheet === "seri"
                ? { id: "g", moment: "streak_7", label: "7 günlük seri", title: "7 gündür buradasın.", body: "Bu düzeni Paemisyon'la kurduysan mağazada anlat. Bir sonraki aday belki senin cümlenle başlar." }
                : { id: "g", moment: "personal_best", label: "Bir dakikan var mı?", title: "Bugün iyi gitti.", body: "Paemisyon'la çalışmak hoşuna gidiyorsa mağazadaki değerlendirmen bizim için çok şey ifade eder." }
            }
            onRate={() => setReviewSheet(null)}
            onDismiss={() => setReviewSheet(null)}
          />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <CourseCard name="Genel Kültür ve Güncel Olaylar" accuracyPct={28} note="Sınav ağırlığı %30" onPress={() => {}} />
            <CourseCard name="Polis Mevzuatı" accuracyPct={null} note="Henüz başlanmadı" onPress={() => {}} />
          </View>
          <ShortcutButton variant="primary" icon={BookOpen} label="Kart tekrarı · 22" onPress={() => {}} />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <ShortcutButton icon={Shuffle} label="Karışık 10 soru" onPress={() => {}} style={{ flex: 1 }} />
            <ShortcutButton icon={RotateCcw} label="Yanlışlar · 1058" onPress={() => {}} style={{ flex: 1 }} />
          </View>
          <ResumeStrip scopeName="Temel Haklar ve Ödevler" detail="6/10 · 4 soru kaldı" onPress={() => {}} />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <ActionTile icon={Play} variant="primary" title="Soru çöz" subtitle="10 soru · bu dersten" onPress={() => {}} />
            <ActionTile icon={Star} title="Favorilerim" subtitle="Henüz favori yok" disabled />
          </View>
          <CoveragePanel label="Anayasa Hukuku" value={148} total={1001} unit="soru" right="2/51 test tamamlandı" />
          <UpsellStrip title="Test 1 senin, 50 test daha var" body="Bütün dersler, 20'şer soruluk testler" onPress={() => {}} />
          <View style={{ flexDirection: "row", gap: 12 }}>
            <TestCard number={1} state="done" questionCount={20} pct={85} correct={17} wrong={3} answered={null} onPress={() => {}} />
            <TestCard number={3} state="progress" questionCount={20} pct={null} correct={null} wrong={null} answered={11} onPress={() => {}} />
          </View>
          <View style={{ flexDirection: "row", gap: 12 }}>
            <TestCard number={4} state="new" questionCount={20} pct={null} correct={null} wrong={null} answered={null} onPress={() => {}} />
            <TestCard number={5} state="locked" questionCount={20} pct={null} correct={null} wrong={null} answered={null} onPress={() => {}} />
          </View>
        </Section>

        <Section title="Bugün parçaları">
          <CountdownHeader examName="PAEM 2027" daysLeft={361} activeDays={4} todayIndex={4} />
          <CountdownHeader examName={null} daysLeft={null} activeDays={0} todayIndex={1} />
          <TaskHero kind="start" title="Koruma tedbirleri" body="Ceza Muhakemesi. Dün bu konuda 3 yanlışın vardı; bugün aynı maddeleri farklı sorularla pekiştiriyoruz." meta="12 soru · 9 dk" progress={{ done: 3, total: 12 }} />
          <TaskHero kind="comeback" title="Kısa bir dönüş turu" body="Güçlü olduğun konulardan 5 soru; ritmi yeniden bulmak için." meta="5 soru" />
          <TaskHero kind="done" title="Bugünlük tamam" body="Yarın aynı saatte görüşürüz." progress={{ done: 12, total: 12 }} />
          <Card style={{ paddingVertical: space.s2 }}>
            <CourseTile name="Anayasa Hukuku" icon="landmark" accuracy={0.72} solved={140} state="normal" onPress={() => {}} />
            <CourseTile name="Polis Meslek Mevzuatı" icon="shield" accuracy={0.48} solved={61} state="weak" onPress={() => {}} />
            <CourseTile name="Analitik Akıl Yürütme" icon="lightbulb" accuracy={null} solved={3} state="sparse" onPress={() => {}} />
          </Card>
        </Section>

        <Section title="Soru">
          <QuestionStem index={4} total={12} topic="Koruma tedbirleri" stem="Şüpheli, gözaltına alındığı andan itibaren en geç kaç saat içinde hâkim önüne çıkarılır?" />
          <QuestionStem index={97} total={100} topic="Matematik ve Sayısal Mantık" stem="Yukarıdaki şekilde K, L, M, N, P, R ve S sayıları doğal sayılardır. N sayısı 26 olduğuna göre, K+S toplamı kaçtır?" mediaUrl="https://paemisyon.com/soru-gorsel/paem-9/97.png" />
          <QuestionMedia url="https://paemisyon.com/soru-gorsel/yok.png" alt="Yüklenemeyen görsel örneği" />
          {(
            [
              ["A", "On iki saat", picked === "A" ? "selected" : "default"],
              ["B", "Yirmi dört saat", picked === "B" ? "selected" : "default"],
              ["C", "Kırk sekiz saat", picked === "C" ? "selected" : "default"],
              ["D", "Yetmiş iki saat", picked === "D" ? "selected" : "default"],
              ["E", "Doksan altı saat", picked === "E" ? "selected" : "default"],
            ] as [string, string, OptionState][]
          ).map(([label, text, state]) => (
            <QuestionOption key={label} label={label} text={text} state={state} onPress={() => setPicked(label)} />
          ))}
          <AppText variant="label" tone="subtle">
            Kontrol edilmiş durumlar
          </AppText>
          <QuestionOption label="B" text="Yirmi dört saat" state="correct" />
          <QuestionOption label="C" text="Kırk sekiz saat" state="incorrect" />
          <QuestionOption label="B" text="Yirmi dört saat (kaçırılan doğru)" state="missed" />
          <QuestionOption label="E" text="Doksan altı saat" state="disabled" />
        </Section>

        <Section title="Seans (Doc 49/15)">
          <SessionTitleBlock title="Anayasa Hukuku" index={3} total={10} correct={2} wrong={0} slices={["correct", "correct", "current", "future", "future", "future", "future", "future", "future", "future"]} />
          <QuestionMetaRow difficulty="hard" article={{ label: "PVSK md. 4/A", onPress: () => {} }} />
          <AppText variant="label" tone="subtle">
            Deneme dilimleri (40 soru → 20 dilim; doğruluk sızmaz)
          </AppText>
          <SessionProgress slices={Array.from({ length: 40 }, (_, i) => (i < 11 ? "answered" : i === 11 ? "current" : i === 20 ? "flagged" : "future"))} />
          <FeedbackPanel isCorrect seconds={12} explanation="Durdurma için makul bir sebep gerekir. Bu sebep, polisin tecrübesi ve içinde bulunduğu durumdan edindiği izlenime dayanır." legalReference="2559 sayılı PVSK md. 4/A" articleLabel="Maddeyi oku" onReadArticle={() => {}} tools={seansAraclari} />
          <FeedbackPanel isCorrect={false} correctLabel="C" seconds={12} explanation="Keyfî ve süreklilik arz eden durdurma yapılamaz." tools={seansAraclari} coach={{ status: "done", text: "B şıkkı 'kesin delil' aradığı için yanlış; madde makul sebeple yetinir.", remainingToday: 2 }} />
          <FeedbackPanel isCorrect tools={seansAraclari} />
          <ResultPanel correct={8} total={10} pct={80} durationLabel="4 dk 12 sn" />
          <AppText variant="label" tone="subtle">
            Araç satırı zemin üstünde
          </AppText>
          <ToolRow actions={seansAraclari} onPanel={false} />
          <AppText variant="label" tone="subtle">
            Paylaşım kartı (360×450, 3× yakalanır; temadan bağımsız)
          </AppText>
          <View style={{ width: 240, height: 300, overflow: "hidden", borderRadius: 10 }}>
            <View style={{ width: 360, height: 450, transform: [{ translateX: -60 }, { translateY: -75 }, { scale: 240 / 360 }] }}>
              <ShareQuestionCard data={paylasimOrnegi} />
            </View>
          </View>
        </Section>

        <Section title="Bilgi kartları (Doc 56)">
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: space.s2 }}>
            {(["qa", "cloze", "numeric", "trap"] as const).map((k) => (
              <FlashcardKindBadge key={k} kind={k} />
            ))}
            <Badge tone="success">Cevap</Badge>
          </View>
          <FlashcardStateBar counts={kartSayimi} />
          <Card style={{ paddingVertical: 0 }}>
            <FlashcardEntry counts={kartSayimi} onPress={() => {}} />
            <FlashcardEntry counts={{ ...kartSayimi, total: 0, locked: 24 }} locked onPress={() => {}} divider={false} title="Kilitli kapsam" />
          </Card>
          <FlashCard card={{ ...kartOrnegi, bookmarked: kartFavori }} flipped={kartArka} onFlip={() => setKartArka((f) => !f)} onBookmark={() => setKartFavori((b) => !b)} onSolve={() => {}} height={420} />
          <RatingBar onAgain={() => setKartArka(false)} onKnown={() => setKartArka(false)} />
          <UndoStrip rating="known" onUndo={() => {}} />
          <UndoStrip rating="again" onUndo={() => {}} />
          <FlashcardResultPanel result={kartSonucu} line="Kartların %80'ini hatırladın. Sıradaki tekrar yarın." learnedDelta={3} />
        </Section>

        <Section title="Form, bildirim, boş durum">
          <TextField label="E-posta" placeholder="ad@ornek.com" />
          <TextField label="Şifre" value="123" error="En az 6 karakter." />
          <Notice tone="info" title="Bilgi">
            Çevrimdışısın; cevapların kuyrukta, bağlantı gelince gönderilir.
          </Notice>
          <Notice tone="success" title="Kaydedildi" />
          <Notice tone="warning" title="Günlük hak doldu">
            Yarın 04.00’te yenilenir.
          </Notice>
          <Notice tone="error" title="Bağlantı yok" />
          <Card>
            <EmptyState icon={Inbox} title="Henüz deneme yok" body="İlk deneme yayınlanınca burada görünür." action={<Button title="Denemeleri gör" variant="secondary" onPress={() => {}} />} />
          </Card>
          <View style={{ gap: space.s2 }}>
            <Skeleton height={20} width="60%" />
            <Skeleton height={76} radiusKey="card" />
          </View>
          <Button title="Sheet aç" variant="secondary" onPress={() => setSheet(true)} />
        </Section>
      </Screen>

      <View style={{ position: "absolute", left: 0, right: 0, bottom: 0 }}>
        <ActionBar title="Başlat · 10 soru · Koç seçsin" onPress={() => setSheet(true)} />
      </View>

      <Sheet visible={sheet} onClose={() => setSheet(false)} title="Bugün ne çalışalım?" footer={<Button title="Başlat · 10 soru" onPress={() => setSheet(false)} />}>
        <ListRow title="Koç seçsin" subtitle="Zayıf konu ve yanlışlardan karışım" onPress={() => setChip("coach")} trailing={chip === "coach" ? <Badge tone="accent">Seçili</Badge> : null} chevron={false} />
        <ListRow title="Ders veya konu" subtitle="Kendin seç" onPress={() => setChip("course")} trailing={chip === "course" ? <Badge tone="accent">Seçili</Badge> : null} chevron={false} />
        <ListRow title="Yanlışlarım" subtitle="43 soru" onPress={() => setChip("wrongs")} trailing={chip === "wrongs" ? <Badge tone="accent">Seçili</Badge> : null} chevron={false} divider={false} />
      </Sheet>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const { space } = useTheme();
  return (
    <View style={{ gap: space.s3, paddingTop: space.s2 }}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {children}
    </View>
  );
}
