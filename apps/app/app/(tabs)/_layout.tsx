import { Tabs, router, type Href } from "expo-router";
import { BookOpen, ClipboardList, Home, Scale, User } from "lucide-react-native";
import type { ComponentType } from "react";
import { StyleSheet, type ColorValue } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DuelInviteHost, ReviewPromptHost } from "@/components/domain";
import { useTheme } from "@/theme/ThemeProvider";
import { fontFamily, size } from "@/theme/tokens";

type IconProps = { color: string; size?: number; strokeWidth?: number };

/**
 * Anayasal beş sekme (Doc 25 §1; Doc 49 v2 kararı; 28 Eki 2026: Performans → Ben altına, yerine
 * Mevzuat): Bugün · Kütüphane · Denemeler · Mevzuat · Ben. Odak ekranları (seans, deneme) kök Stack'te açılır ve bu çubuğu görmez.
 * İkonlar Lucide, 24 ızgara, 1.75 kontur (Doc 48 ile aynı set).
 */
export default function TabsLayout() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <>
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.bg },
          tabBarActiveTintColor: colors.accentInk, // açıkta kahve: altın krem zeminde okunmuyordu (Faz 6)
          tabBarInactiveTintColor: colors.inkSubtle,
          tabBarLabelPosition: "below-icon",
          tabBarStyle: {
            backgroundColor: colors.bg,
            borderTopColor: colors.line,
            borderTopWidth: StyleSheet.hairlineWidth,
            height: 56 + insets.bottom,
            paddingTop: 6,
          },
          tabBarLabelStyle: { fontFamily: fontFamily.body[600], fontSize: 11 },
        }}
      >
        <Tabs.Screen name="index" options={tab("Bugün", Home)} />
        <Tabs.Screen name="kutuphane" options={tab("Çalış", BookOpen)} listeners={rootOnRetap("/(tabs)/kutuphane")} />
        <Tabs.Screen name="denemeler" options={tab("Denemeler", ClipboardList)} listeners={rootOnRetap("/(tabs)/denemeler")} />
        <Tabs.Screen name="mevzuat" options={tab("Mevzuat", Scale)} listeners={rootOnRetap("/(tabs)/mevzuat")} />
        <Tabs.Screen name="ben" options={tab("Ben", User)} listeners={rootOnRetap("/(tabs)/ben")} />
      </Tabs>
      {/* Doc 57: bekleyen mağaza değerlendirme istemi, odak ekranı kapanınca burada açılır. */}
      <ReviewPromptHost />
      {/* Doc 59 §10: gelen düello/salon daveti hangi sekmede olunursa olunsun üstte çıkar. */}
      <DuelInviteHost />
    </>
  );
}

/**
 * Seçili sekmeye yeniden dokununca o sekmenin köküne dön (iOS alışkanlığı; beş sekmede aynı).
 * Başka sekmeden gelirken DOKUNULMAZ: sekmeler arası durum korunur, kaldığın ekrana dönersin.
 * Yığında kök varsa `popToTop`; derin bağlantıyla kök yığında yoksa kök ekran yerine konur.
 */
function rootOnRetap(root: Href) {
  type Nested = { key: string; index?: number; routes: { name: string }[] };
  return ({ navigation, route }: { navigation: { isFocused: () => boolean; dispatch: (action: { type: string; target?: string }) => void }; route: object }) => ({
    tabPress: () => {
      if (!navigation.isFocused()) return;
      const nested = (route as { state?: Nested }).state;
      if (!nested) return;
      const acik = nested.routes[nested.index ?? 0]?.name;
      if ((nested.index ?? 0) > 0) navigation.dispatch({ type: "POP_TO_TOP", target: nested.key });
      else if (acik && acik !== "index") router.replace(root);
    },
  });
}

function tab(title: string, Icon: ComponentType<IconProps>) {
  return {
    title,
    tabBarAccessibilityLabel: `${title} sekmesi`,
    tabBarIcon: ({ color }: { color: ColorValue }) => <Icon color={String(color)} size={size.icon} strokeWidth={size.iconStroke} />,
  };
}
