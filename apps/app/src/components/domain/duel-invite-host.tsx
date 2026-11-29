import { usePathname, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, AppState, View } from "react-native";
import Animated, { FadeInUp, FadeOutUp, useReducedMotion } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDuelActions, useDuelEnabled, useDuelInvitations } from "@/features/duel/queries";
import { useDuelInbox } from "@/features/duel/use-duel-match";
import { useMyId } from "@/features/duel/use-my-id";
import { useCoachBriefCached } from "@/features/home/queries";
import { useNow } from "@/lib/use-now";
import { useTheme } from "@/theme/ThemeProvider";
import { DuelInviteCard } from "./duel";

/** Düello merkezinde davet zaten listede kart olarak durur; şerit orada ikinci kez çıkmaz. */
const HUB_PATH = "/kutuphane/duello";

/**
 * Uygulama geneli davet şeridi (Doc 59 §10). Sekme kabuğunda yaşar: kullanıcı hangi sekmede olursa
 * olsun gelen düello/salon daveti üstte çıkar; "Kabul et" maçı açar. Odak ekranları (seans, deneme,
 * maç) kök yığındadır ve bu kabuğu görmez — sınav ortasında davet çıkmaz.
 *  · Haber kişisel Realtime kanalından gelir; kanal kapalıysa dakikada bir yoklanır, uygulama öne
 *    gelince hemen yenilenir. Bu yoklama "çevrimiçiyim" sinyali vermez.
 *  · Düello kapalıysa (bayrak) hiçbir şey yapmaz: kanal açılmaz, istek atılmaz.
 */
export function DuelInviteHost() {
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { space } = useTheme();
  const reduce = useReducedMotion();
  const enabled = useDuelEnabled();
  const myId = useMyId();
  const up = useDuelInbox(enabled ? myId : null);
  const q = useDuelInvitations(enabled, !up);
  const act = useDuelActions();
  // Bugün'deki Düello kartı aynı daveti gösteriyorsa şerit orada ikinci kez çıkmaz (önbelleği izler, istek atmaz).
  const brief = useCoachBriefCached();
  const [gizli, setGizli] = useState<ReadonlySet<string>>(new Set());
  const gelen = q.data?.incoming ?? [];
  const now = useNow(1000, gelen.length > 0);

  const refetch = q.refetch;
  useEffect(() => {
    if (!enabled) return;
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") void refetch();
    });
    return () => sub.remove();
  }, [enabled, refetch]);

  const dv = gelen.find((d) => !gizli.has(d.id) && Date.parse(d.expiresAt) - now > 0);
  if (!enabled || !dv || pathname.endsWith(HUB_PATH)) return null;
  if (pathname === "/" && brief?.duel?.invitation?.id === dv.id) return null;

  const kapat = () => setGizli((s) => new Set(s).add(dv.id));
  const kabul = () =>
    act.respond.mutate(
      { id: dv.id, accept: true },
      {
        onSuccess: (r) => {
          kapat();
          if (r.matchId) router.push({ pathname: "/duello/mac/[id]", params: { id: r.matchId } });
        },
        onError: (e) => {
          kapat();
          Alert.alert("Davet kabul edilemedi", e.message);
        },
      },
    );
  const reddet = () => {
    kapat();
    act.respond.mutate({ id: dv.id, accept: false });
  };

  return (
    <View pointerEvents="box-none" style={{ position: "absolute", top: insets.top + space.s2, left: space.screenGutter, right: space.screenGutter, alignItems: "center" }}>
      <Animated.View entering={reduce ? undefined : FadeInUp.duration(220)} exiting={reduce ? undefined : FadeOutUp.duration(160)} style={{ width: "100%", maxWidth: 560 }}>
        <DuelInviteCard elevated name={dv.name} avatarUrl={dv.avatarUrl} room={!!dv.roomId} remainingMs={Date.parse(dv.expiresAt) - now} accepting={act.respond.isPending} onAccept={kabul} onDecline={reddet} />
      </Animated.View>
    </View>
  );
}
