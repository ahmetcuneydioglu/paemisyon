/**
 * Uygunsuz ad süzgeci (Doc 59 §13) — başkalarının gördüğü, kullanıcının yazdığı kısa adlar için
 * (salon adı, görünen ad). Tek yer; kural istemcide yaşamaz.
 *
 * Tasarım: yanlış alarm, kaçan kelimeden pahalıdır ("Klasik Tim", "Sık Tekrar", "Tamamına Hâkim",
 * "Oynayarak Öğren" geçmeli). Bu yüzden üç ayrı liste var:
 *  · TAM: sözcük yalnız tek başına yasak (kısa ve başka sözcüklerin içinde geçen kökler);
 *  · ON EK: sözcük bununla başlıyorsa yasak (çekimli hâller);
 *  · ICINDE: nerede geçerse geçsin yasak (başka sözcüğün parçası olamayacak kadar belirgin).
 * Süzgeç her şeyi yakalamaz; kaçanı şikâyet yolu ve panel kapatır (`duel_reports`).
 *
 * Normalleştirme: küçük harf (tr), rakam/işaret yerine harf (0→o, 1→i, 3→e, 4→a, 5→s, 7→t, @→a,
 * $→s), yinelenen harf teke iner ("siiik" → "sik"). `ı` ile `i` AYRI tutulur: "sık", "sıkı",
 * "sıkıntı" gündelik sözcüklerdir.
 */

const HARF: Record<string, string> = {
  '0': 'o',
  '1': 'i',
  '3': 'e',
  '4': 'a',
  '5': 's',
  '7': 't',
  '@': 'a',
  $: 's',
  ç: 'c',
  ğ: 'g',
  ö: 'o',
  ş: 's',
  ü: 'u',
  â: 'a',
  î: 'i',
  û: 'u',
};

const TAM = [
  'sik',
  'sg',
  'amk',
  'amq',
  'aq',
  'mq',
  'oc',
  'pic',
  'pici',
  'picler',
  'piclik',
  'got',
  'gotu',
  'gotun',
  'gote',
  'gotlek',
  'yarak',
  'yarrak',
  'yarram',
  'dalyarak',
  'tasak',
  'tasagi',
  'sıktır',
  'porno',
  'porn',
  'seks',
  'sex',
  'sikko',
  'salak',
  'gerizekali',
  'gerizekalı',
  'serefsiz',
  'haysiyetsiz',
];

const ON_EK = [
  'siktir',
  'siktig',
  'sikey',
  'siker',
  'sikis',
  'sikim',
  'sikic',
  'sikik',
  'sikti',
  'sikil',
  'amina',
  'amına',
  'amcik',
  'amcık',
  'amcig',
  'amcıg',
  'orospu',
  'orosbu',
  'pezeven',
  'yarag',
  'yarrag',
  'yarakl',
  'gotver',
  'gotos',
  'ibne',
  'pust',
  'kahpe',
  'kaltak',
  'gavat',
  'kavat',
  'surtuk',
  'fuck',
  'bitch',
  'motherf',
  'nigg',
  'fahise',
  'serefsiz',
];

const ICINDE = [
  'orospu',
  'orosbu',
  'pezevenk',
  'siktir',
  'sikeyim',
  'sikerim',
  'amcik',
  'amcık',
  'aminakoy',
  'amınakoy',
  'ananisik',
  'ananısik',
  'anasinisik',
  'anasınısik',
  'gotveren',
  'fuck',
];

/** Karşılaştırma biçimi: küçük harf, harf eşlemeleri, yalnız harfler, yinelenen harf teke. */
function duzle(raw: string): string {
  let out = '';
  for (const ch of raw.toLocaleLowerCase('tr')) out += HARF[ch] ?? ch;
  return out;
}
const tekle = (s: string) => s.replace(/(.)\1+/gu, '$1');
const LISTE = {
  tam: new Set(TAM.map(tekle)),
  onEk: ON_EK.map(tekle),
  icinde: ICINDE.map(tekle),
};

function sozcukYasak(w: string): boolean {
  return LISTE.tam.has(w) || LISTE.onEk.some((p) => w.startsWith(p));
}

/** Ad uygunsuz bir sözcük taşıyor mu? */
export function uygunsuzAd(raw: string | null | undefined): boolean {
  const duz = duzle(raw ?? '');
  const sozcukler = duz
    .split(/[^\p{L}]+/u)
    .filter(Boolean)
    .map(tekle);
  if (sozcukler.length === 0) return false;
  if (sozcukler.some(sozcukYasak)) return true;
  const bitisik = tekle(sozcukler.join(''));
  if (LISTE.icinde.some((k) => bitisik.includes(k))) return true;
  // Harf harf yazım ("s.i.k", "a m k"): bütün parçalar tek harfse birleşik hâli sözcük gibi denetlenir.
  if (sozcukler.length > 1 && sozcukler.every((w) => w.length === 1)) return sozcukYasak(bitisik);
  return false;
}
