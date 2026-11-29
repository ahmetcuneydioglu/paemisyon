import { uygunsuzAd } from './uygunsuz-ad';

describe('uygunsuzAd', () => {
  it.each([
    'Klasik Tim',
    'Sık Tekrar',
    'Sıkı Çalışanlar',
    'Sıkıntı Yok',
    'Amasya 05',
    'Tamamına Hâkim',
    'Götür Beni',
    'Oynayarak Öğren',
    'Anayasa Kampı',
    'PAEM 2027',
    'Piknik Ekibi',
    'Ceza Hukuku Gecesi',
    'Komiserler',
    'Misyon Koruma',
    'Ocak Denemesi',
    'Picasso',
    'Yarı Final',
    'Amirler Salonu',
    'Sekiz Kişi',
    'Aşk ile PAEM',
    '',
  ])('temiz: %s', (ad) => expect(uygunsuzAd(ad)).toBe(false));

  it.each([
    'siktir git',
    'SİKTİR',
    'siiiktir',
    's.i.k.t.i.r',
    'S1kt1r',
    'amk salonu',
    'a m k',
    '0r0spu',
    'Orospu Çocukları',
    'pezevenkler',
    'amına koyim',
    'aminakoyim',
    'götveren',
    'piç',
    'yarrak',
    'ibneler',
    'fuck you',
    'xXsikerimXx',
    'şerefsizler',
  ])('uygunsuz: %s', (ad) => expect(uygunsuzAd(ad)).toBe(true));

  it('null ve boşluk güvenli', () => {
    expect(uygunsuzAd(null)).toBe(false);
    expect(uygunsuzAd('   ')).toBe(false);
  });
});
