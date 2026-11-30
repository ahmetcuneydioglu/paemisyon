export type NavigationIconName =
  | "today"
  | "library"
  | "mevzuat"
  | "exam"
  | "archive"
  | "duel"
  | "leaderboard"
  | "performance"
  | "profile";

export interface NavChild {
  href: string;
  label: string;
}

export interface NavItem {
  href: string;
  label: string;
  icon: NavigationIconName;
  also: string[];
  children?: NavChild[];
  /** Mobil web alt barında gizle (5-bölge ilkesi korunur; masaüstünde görünür). */
  desktopOnly?: boolean;
  /** Yalnız bu özellik kullanıcıya açıksa çizilir (karar sunucuda; kabuk yalnız sorar). */
  requires?: "duel";
}

/**
 * Ürünün ana bölgeleri — web ve mobil navigasyonun tek kaynağı.
 * Mobil alt bar beş bölge gösterir (Expo sekme çubuğuyla aynı); bir bölge
 * eklenecekse ya `desktopOnly` olur ya da yerini başkasına verir.
 */
export const APP_NAV_ITEMS: NavItem[] = [
  // Liderlik tablosu Bugün'ün altına alındı (kullanıcı kararı): günlük
  // döngünün parçası değil, ara sıra bakılan bir yer. Alt bardaki yerini
  // Çıkmış Sorular aldı.
  {
    href: "/bugun",
    label: "Bugün",
    icon: "today",
    also: ["/liderlik", "/planim"],
    children: [
      { href: "/bugun", label: "Bugünün planı" },
      { href: "/planim", label: "Haftalık plan" },
      { href: "/liderlik", label: "Liderlik tablosu" },
    ],
  },
  {
    href: "/kutuphane",
    label: "Kütüphane",
    icon: "library",
    also: ["/ozet"],
    children: [
      { href: "/kutuphane", label: "Dersler" },
      { href: "/kanunlar", label: "Mevzuat" },
      { href: "/kutuphane/yanlislar", label: "Yanlışlarım" },
      { href: "/kutuphane/favoriler", label: "Favorilerim" },
      {
        href: "/seans?mode=review&scope=Yanl%C4%B1%C5%9F+tekrar%C4%B1",
        label: "Akıllı Tekrar",
      },
    ],
  },
  // Mevzuat Merkezi (Doc 29): platformun temel özelliği — birinci seviye.
  // Mobil alt bara sığmıyor; oraya Kütüphane > Mevzuat çocuğu üzerinden gidilir.
  {
    href: "/kanunlar",
    label: "Mevzuat",
    icon: "mevzuat",
    also: ["/kanun"],
    desktopOnly: true,
  },
  {
    href: "/denemeler",
    label: "Denemeler",
    icon: "exam",
    also: ["/sinav", "/sonuc", "/siralama"],
  },
  // Çıkmış sorular kendi bölgesi (kullanıcı kararı): sınav öncesi her gün
  // açılan içerik, denemenin alt başlığı olarak gömülmez. Mobil alt bar Expo
  // sekme çubuğuyla aynı BEŞ bölgeyi taşır (Doc 49/11 W-C); çıkmış sorulara dar
  // ekranda Kütüphane ve ⌘K üzerinden gidilir.
  {
    href: "/paem-cikmis-sorular",
    label: "Çıkmış Sorular",
    icon: "archive",
    also: [],
    desktopOnly: true,
  },
  // Düello (Doc 59/01, kullanıcı kararı 1 Ara 2026): Kütüphane'nin altında değil, kendi bölgesi.
  // Yalnız düello hesaba açıksa çizilir; mobil alt bar beş bölgede kalır (giriş Bugün kartı ve ⌘K).
  {
    href: "/duello",
    label: "Düello",
    icon: "duel",
    also: [],
    children: [
      { href: "/duello", label: "Merkez" },
      { href: "/duello/siralama", label: "Sıralama" },
      { href: "/duello/istatistik", label: "İstatistik" },
    ],
    desktopOnly: true,
    requires: "duel",
  },
  {
    href: "/performans",
    label: "Performans",
    icon: "performance",
    also: [],
    children: [
      { href: "/performans", label: "Genel bakış" },
      { href: "/performans/konu-haritasi", label: "Konu haritası" },
    ],
  },
  { href: "/profil", label: "Ben", icon: "profile", also: [] },
];

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  return [item.href, ...item.also].some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Yol bir bölgeye düşmüyorsa (ör. /tasarim) undefined — üst şerit o zaman ad basmaz. */
export function findNavItem(pathname: string): NavItem | undefined {
  return APP_NAV_ITEMS.find((item) => isNavItemActive(item, pathname));
}

export function activeNavItem(pathname: string): NavItem {
  return (
    APP_NAV_ITEMS.find((item) => isNavItemActive(item, pathname)) ??
    APP_NAV_ITEMS[0]
  );
}
