import { ChevronDown } from "lucide-react-native";
import { useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { Pressable, ScrollView, View, type StyleProp, type ViewStyle } from "react-native";
import { COMPACT_TEXT_SCALE } from "@/theme/text-scale";
import { useTheme } from "@/theme/ThemeProvider";
import { size as tokenSize } from "@/theme/tokens";
import { AppText } from "./temel";

/**
 * İçerik ekrana sığmadığında "aşağıda devamı var" ipucu gösteren kaydırma alanı. Uzun soru ve
 * şıklarda son seçeneklerin fark edilmemesini önler: metin küçültülmez, alan kayar, ipucu görünür.
 *  · `resetKey` değişince (yeni soru) kaydırma başa döner.
 *  · İpucuna dokunmak sona kaydırır; sona varınca ipucu kaybolur.
 */
export function HintScrollView({
  children,
  hint,
  resetKey,
  contentContainerStyle,
  style,
}: {
  children: ReactNode;
  /** Ekran dışında içerik kaldığında gösterilen kısa metin, ör. "Aşağıda şık var". */
  hint: string;
  resetKey?: string | number;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, space } = useTheme();
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const [box, setBox] = useState(0);
  const [outer, setOuter] = useState(0);
  const [content, setContent] = useState(0);
  // Konum `resetKey` ile birlikte tutulur: anahtar değişince eski konum kendiliğinden geçersiz olur.
  const [pos, setPos] = useState<{ key: string | number | undefined; y: number }>({ key: resetKey, y: 0 });
  const offset = pos.key === resetKey ? pos.y : 0;

  useEffect(() => {
    ref.current?.scrollTo({ y: 0, animated: false });
  }, [resetKey]);

  // İpucu alanın altına yerleşip kaydırma kutusunu daralttığı için karar DIŞ yüksekliğe göre verilir:
  // içerik ipucu olmadan sığıyorsa ipucu hiç çıkmaz (kendi kendini tetikleyen döngü olmaz).
  const sigiyor = outer > 0 && content <= outer + 8;
  const kalan = content - (offset + box);
  const more = box > 0 && !sigiyor && kalan > 24;
  return (
    <View style={[{ flex: 1 }, style]} onLayout={(e) => setOuter(e.nativeEvent.layout.height)}>
      <ScrollView
        ref={ref}
        style={{ flex: 1 }}
        contentContainerStyle={contentContainerStyle}
        showsVerticalScrollIndicator
        scrollEventThrottle={64}
        onLayout={(e) => setBox(e.nativeEvent.layout.height)}
        onContentSizeChange={(_, h) => setContent(h)}
        onScroll={(e) => setPos({ key: resetKey, y: e.nativeEvent.contentOffset.y })}
      >
        {children}
      </ScrollView>
      {more ? (
        // Kaydırma alanının ALTINA yerleşir (üstüne binmez): ipucu hiçbir şıkkın metnini kapatmaz.
        <View style={{ alignItems: "center", paddingTop: space.s2, borderTopWidth: 1, borderTopColor: colors.line }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`${hint}. Aşağı kaydır`}
            hitSlop={8}
            onPress={() => ref.current?.scrollToEnd({ animated: true })}
            style={({ pressed }) => ({
              minHeight: tokenSize.touchTarget - 8,
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              paddingHorizontal: 14,
              borderRadius: 20,
              borderWidth: 1,
              borderColor: colors.accent,
              backgroundColor: pressed ? colors.accentSoft : colors.surface,
            })}
          >
            <AppText variant="bodySm" tone="accentInk" maxFontSizeMultiplier={COMPACT_TEXT_SCALE}>
              {hint}
            </AppText>
            <ChevronDown size={16} strokeWidth={2} color={colors.accentInk} />
          </Pressable>
        </View>
      ) : null}
    </View>
  );
}
