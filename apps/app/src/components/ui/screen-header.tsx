import { ChevronLeft, X } from "lucide-react-native";
import type { ReactNode } from "react";
import { View } from "react-native";
import { useTheme } from "@/theme/ThemeProvider";
import { IconButton } from "./icon-button";
import { AppText } from "./temel";

/**
 * Ortak ekran başlığı: geri/kapat düğmesi, başlık, isteğe bağlı alt satır ve sağ alan — düğme
 * biçimi, hizalar ve boşluklar TEK yerden. Yerel gezinme çubuğu kapalı ekranlarda kullanılır.
 *  · `layout="stacked"` (kök/liste ekranı): üstte düğme satırı (`trailing` sağında), altında büyük
 *    başlık ve başlığın sağında `right` (ör. dönem menüsü).
 *  · `layout="inline"` (form, sayfa, odak ekranı): düğme · başlık · `right` tek satırda.
 * `close`: modal/odak ekranı (X, "Kapat"); varsayılan yığın geri oku ("Geri").
 */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  close = false,
  backLabel,
  layout = "stacked",
  trailing,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  close?: boolean;
  backLabel?: string;
  layout?: "stacked" | "inline";
  /** Düğme satırının sağı (yalnız `stacked`). */
  trailing?: ReactNode;
  /** Başlığın sağı. */
  right?: ReactNode;
}) {
  const { space } = useTheme();
  const back = onBack ? <IconButton icon={close ? X : ChevronLeft} label={backLabel ?? (close ? "Kapat" : "Geri")} onPress={onBack} /> : null;
  const baslik = (
    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
      <AppText variant={layout === "stacked" ? "title" : "heading"} accessibilityRole="header" numberOfLines={2}>
        {title}
      </AppText>
      {subtitle ? (
        <AppText variant="bodySm" tone="soft" numberOfLines={2}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
  if (layout === "inline")
    return (
      <View style={{ flexDirection: "row", alignItems: "center", gap: space.s3 }}>
        {back}
        {baslik}
        {right}
      </View>
    );
  return (
    <View style={{ gap: space.s3 }}>
      {back || trailing ? (
        <View style={{ flexDirection: "row", alignItems: "center", gap: space.s2 }}>
          {back}
          <View style={{ flex: 1 }} />
          {trailing}
        </View>
      ) : null}
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: space.s3, flexWrap: "wrap" }}>
        {baslik}
        {right}
      </View>
    </View>
  );
}
