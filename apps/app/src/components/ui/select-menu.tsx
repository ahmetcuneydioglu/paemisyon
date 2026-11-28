import * as Haptics from "expo-haptics";
import { Check, ChevronDown } from "lucide-react-native";
import { useRef, useState, type ComponentRef } from "react";
import { Modal, Pressable, useWindowDimensions, View } from "react-native";
import { COMPACT_TEXT_SCALE } from "@/theme/text-scale";
import { useTheme } from "@/theme/ThemeProvider";
import { size as tokenSize } from "@/theme/tokens";
import { AppText } from "./temel";

/**
 * Kompakt açılır seçim menüsü: seçili değeri gösteren düğme + düğmenin altına açılan seçenek listesi.
 * Az yer kaplayan TEK seçimler için (dönem, sıralama ölçütü); iki eşdeğer görünüm arası geçişte
 * `ChoiceTabs` kullanılır. Saf React Native (yerel menü kitaplığı yok): iOS ve Android'de aynı çalışır.
 * `label` ekranda görünmez; ekran okuyucuya "Dönem: Haftalık" diye okunur.
 */
export function SelectMenu<T extends string>({
  label,
  value,
  options,
  onChange,
  align = "end",
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
  /** Liste düğmenin hangi kenarına hizalanır. */
  align?: "start" | "end";
}) {
  const { colors, radius, space } = useTheme();
  const win = useWindowDimensions();
  const trigger = useRef<ComponentRef<typeof View>>(null);
  const [anchor, setAnchor] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const secili = options.find((o) => o.value === value);

  const open = () => {
    void Haptics.selectionAsync();
    trigger.current?.measureInWindow((x, y, w, h) => setAnchor({ x, y, w, h }));
  };
  const pick = (v: T) => {
    setAnchor(null);
    if (v !== value) {
      void Haptics.selectionAsync();
      onChange(v);
    }
  };

  return (
    <>
      <Pressable
        ref={trigger}
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${secili?.label ?? ""}`}
        accessibilityHint="Seçenekleri açar"
        accessibilityState={{ expanded: anchor != null }}
        hitSlop={6}
        onPress={open}
        style={({ pressed }) => ({
          minHeight: tokenSize.touchTarget,
          flexDirection: "row",
          alignItems: "center",
          gap: 6,
          paddingLeft: 14,
          paddingRight: space.s3,
          borderRadius: radius.control,
          borderWidth: 1,
          borderColor: anchor ? colors.accent : colors.line,
          backgroundColor: pressed ? colors.surfaceAlt : colors.surface,
        })}
      >
        <AppText variant="subhead" numberOfLines={1} maxFontSizeMultiplier={COMPACT_TEXT_SCALE}>
          {secili?.label ?? ""}
        </AppText>
        <ChevronDown size={18} strokeWidth={2} color={colors.inkSoft} style={{ transform: [{ rotate: anchor ? "180deg" : "0deg" }] }} />
      </Pressable>

      <Modal visible={anchor != null} transparent animationType="fade" statusBarTranslucent onRequestClose={() => setAnchor(null)} accessibilityViewIsModal>
        <Pressable accessibilityLabel="Menüyü kapat" onPress={() => setAnchor(null)} style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.25)" }} />
        {anchor ? (
          <View
            accessibilityRole="menu"
            accessibilityLabel={label}
            style={{
              position: "absolute",
              top: anchor.y + anchor.h + 6,
              ...(align === "end" ? { right: Math.max(space.s2, win.width - (anchor.x + anchor.w)) } : { left: Math.max(space.s2, anchor.x) }),
              minWidth: Math.max(anchor.w, 200),
              maxWidth: win.width - space.s2 * 2,
              borderRadius: radius.card,
              borderWidth: 1,
              borderColor: colors.line,
              backgroundColor: colors.surface,
              overflow: "hidden",
            }}
          >
            {options.map((o, i) => {
              const on = o.value === value;
              return (
                <Pressable
                  key={o.value}
                  accessibilityRole="menuitem"
                  accessibilityState={{ selected: on }}
                  onPress={() => pick(o.value)}
                  style={({ pressed }) => ({
                    minHeight: 48,
                    flexDirection: "row",
                    alignItems: "center",
                    gap: space.s3,
                    paddingHorizontal: space.s4,
                    paddingVertical: space.s2,
                    borderTopWidth: i ? 1 : 0,
                    borderTopColor: colors.line,
                    backgroundColor: pressed ? colors.surfaceAlt : on ? colors.accentSoft : colors.surface,
                  })}
                >
                  <AppText variant="subhead" tone={on ? "accentInk" : "ink"} style={{ flex: 1 }}>
                    {o.label}
                  </AppText>
                  {on ? <Check size={18} strokeWidth={2.25} color={colors.accentInk} /> : <View style={{ width: 18 }} />}
                </Pressable>
              );
            })}
          </View>
        ) : null}
      </Modal>
    </>
  );
}
