import { Award, Lock } from "lucide-react-native";
import { Switch, View } from "react-native";
import { useRouter } from "expo-router";
import { DuelPlayerRow } from "@/components/domain";
import { AppText, Button, Card, Notice, Screen, ScreenHeader, Skeleton, StatTile } from "@/components/ui";
import { points, seconds1 } from "@/features/duel/clock";
import { useDuelActions, useDuelBlocks, useDuelHub } from "@/features/duel/queries";
import { useBadges } from "@/features/me/queries";
import { useTheme } from "@/theme/ThemeProvider";

/**
 * Düello istatistikleri (Doc 59 · Figma 41). Sayılar yalnız tamamlanmış maçlardan, sunucu
 * kayıtlarından gelir (`/me/duel` → stats). Rozetler Aşama 4'te eklenecek; o zamana kadar bölüm yok.
 */
export default function DuelloIstatistik() {
  const { colors, radius, space } = useTheme();
  const router = useRouter();
  const q = useDuelHub();
  const badges = useBadges();
  const act = useDuelActions();
  const blocks = useDuelBlocks();
  // Düello rozetleri genel katalogdan anahtarla süzülür; kural ve ilerleme sunucuda.
  const rozetler = (badges.data?.items ?? []).filter((b) => b.key.startsWith("duel_") || b.key === "room_champion");
  const bulunabilir = q.data?.settings?.discoverable ?? true;
  const s = q.data?.stats;
  const grid = (title: string, items: [string, string | number | null, string?][]) => (
    <View style={{ gap: space.s3 }}>
      <AppText variant="heading" accessibilityRole="header">
        {title}
      </AppText>
      {Array.from({ length: Math.ceil(items.length / 2) }, (_, r) => items.slice(r * 2, r * 2 + 2)).map((row, i) => (
        <View key={i} style={{ flexDirection: "row", gap: space.s3 }}>
          {row.map(([label, value, unit]) => (
            <StatTile key={label} label={label} value={value} unit={unit} />
          ))}
          {row.length === 1 ? <View style={{ flex: 1 }} /> : null}
        </View>
      ))}
    </View>
  );
  return (
    <Screen>
      <ScreenHeader title="Düello İstatistikleri" onBack={() => router.back()} />
      {q.isPending ? (
        <>
          <Skeleton height={110} radiusKey="card" />
          <Skeleton height={90} radiusKey="card" />
          <Skeleton height={90} radiusKey="card" />
        </>
      ) : q.isError || !s ? (
        <Notice tone="error" title="İstatistikler yüklenemedi">
          {q.error?.message}
        </Notice>
      ) : (
        <>
          <Card style={{ padding: space.s4, gap: 2 }}>
            <AppText variant="bodySm" tone="soft">
              {"Lig puanı · 1'e 1 ve salon ortak"}
            </AppText>
            <AppText variant="display" numberOfLines={1} adjustsFontSizeToFit maxFontSizeMultiplier={1.15} style={{ fontSize: 34, lineHeight: 40 }}>
              {points(s.rating)}
            </AppText>
          </Card>
          {grid("Genel", [
            ["Toplam maç", s.duels + s.rooms],
            ["Galibiyet", s.wins + s.roomWins],
            ["Kazanma oranı", s.duels + s.rooms === 0 ? null : `%${Math.round(((s.wins + s.roomWins) / (s.duels + s.rooms)) * 100)}`],
            ["Kazanılan XP", s.xpEarned],
            ["Toplam doğru", s.correctTotal],
            ["Ortalama süre", s.avgAnswerMs == null ? null : seconds1(s.avgAnswerMs)],
          ])}
          {grid("1'e 1", [
            ["Düello", s.duels],
            ["Galibiyet", s.wins],
            ["Mağlubiyet", s.losses],
            ["Beraberlik", s.draws],
            ["Kazanma oranı", s.winRate == null ? null : `%${s.winRate}`],
            ["Mevcut seri", s.currentStreak],
            ["En uzun seri", s.bestStreak],
          ])}
          {grid("Salon", [
            ["Salon", s.rooms],
            ["Birincilik", s.roomWins],
          ])}
          {rozetler.length > 0 ? (
            <View style={{ gap: space.s3 }}>
              <AppText variant="heading" accessibilityRole="header">
                Rozetler
              </AppText>
              <Card style={{ padding: 0, gap: 0 }}>
                {rozetler.map((b, i) => (
                  <View key={b.key} accessible accessibilityLabel={`${b.name}, ${b.earned ? "kazanıldı" : `kilitli, ${b.progress ?? 0} / ${b.threshold ?? 0}`}`} style={{ minHeight: 60, flexDirection: "row", alignItems: "center", gap: space.s3, paddingHorizontal: space.s4, paddingVertical: space.s3, borderTopWidth: i ? 1 : 0, borderTopColor: colors.line }}>
                    <View style={{ width: 40, height: 40, borderRadius: radius.control, alignItems: "center", justifyContent: "center", backgroundColor: b.earned ? colors.accentSoft : colors.surfaceAlt }}>
                      {b.earned ? <Award size={20} strokeWidth={1.75} color={colors.accentInk} /> : <Lock size={18} strokeWidth={1.75} color={colors.inkSubtle} />}
                    </View>
                    <View style={{ flex: 1, minWidth: 0 }}>
                      <AppText variant="subhead" tone={b.earned ? "ink" : "soft"}>
                        {b.name}
                      </AppText>
                      <AppText variant="bodySm" tone="soft">
                        {b.description}
                      </AppText>
                    </View>
                    {!b.earned && b.threshold && b.threshold > 1 ? (
                      <AppText variant="bodySm" tone="subtle" maxFontSizeMultiplier={1.3} style={{ fontVariant: ["tabular-nums"] }}>
                        {b.progress ?? 0} / {b.threshold}
                      </AppText>
                    ) : null}
                  </View>
                ))}
              </Card>
            </View>
          ) : null}
          <View style={{ gap: space.s3 }}>
            <AppText variant="heading" accessibilityRole="header">
              Gizlilik
            </AppText>
            <Card style={{ flexDirection: "row", alignItems: "center", gap: space.s3, padding: space.s4 }}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <AppText variant="subhead">Ada göre bulunabileyim</AppText>
                <AppText variant="bodySm" tone="soft">
                  {bulunabilir ? "Kendi sınavının adayları seni arayıp düelloya çağırabilir. Adın kısaltılmış görünür." : "Yalnız arkadaşların seni görür ve çağırabilir."}
                </AppText>
              </View>
              <Switch accessibilityLabel="Ada göre bulunabileyim" value={bulunabilir} disabled={act.setDiscoverable.isPending} onValueChange={(v) => act.setDiscoverable.mutate(v)} trackColor={{ true: colors.accent }} />
            </Card>
            {/* Engellenenler (§13): engel şikâyet sayfasından konur, buradan kaldırılır. */}
            {blocks.data && blocks.data.length > 0 ? (
              <View style={{ gap: space.s2 }}>
                <AppText variant="label" tone="subtle">
                  Engellediğin oyuncular
                </AppText>
                <Card style={{ padding: 0, gap: 0 }}>
                  {blocks.data.map((b, i) => (
                    <DuelPlayerRow key={b.userId} divider={i > 0} name={b.name} avatarUrl={b.avatarUrl} note="Seni davet edemez, aynı maça düşmezsiniz" action={<Button title="Engeli kaldır" size="sm" variant="ghost" loading={act.unblock.isPending && act.unblock.variables === b.userId} onPress={() => act.unblock.mutate(b.userId)} />} />
                  ))}
                </Card>
              </View>
            ) : null}
          </View>
          <AppText variant="bodySm" tone="subtle">
            Sayılar yalnız tamamlanmış maçlardan, sunucu kayıtlarından gelir.
          </AppText>
        </>
      )}
    </Screen>
  );
}
