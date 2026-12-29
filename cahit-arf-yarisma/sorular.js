// =============================================================
//  YARIŞMA AYARLARI ve SORULAR
//  Bu dosyayı düzenleyerek soruları, süreyi ve takımları değiştirebilirsiniz.
// =============================================================
const AYARLAR = {
  baslik: "Ordinaryüs Profesör Cahit Arf",
  altBaslik: "İskenderun Liseleri · Anma Günü Etkinliği",

  // Açılış videosu. 100 MB'tan büyük dosyalar GitHub deposuna yüklenemez;
  // README.md'deki "Tanıtım videosu" bölümüne bakın. Buraya tam bir URL de yazılabilir.
  videoAdresi: "assets/tanitim.mp4",

  soruSuresi: 45,        // saniye
  ekSure: 10,            // "+10 sn" düğmesinin eklediği süre
  dogruPuani: 10,        // her doğru cevap kaç puan
  takimlar: ["Baby Jr.", "Maths Warrior", "Pisagor", "Steel Team", "Gauss Team"],
};

// soru ve cevap alanlarında HTML kullanılabilir.
// SÜRE MÜZİĞİ: her soru sırayla farklı bir parça çalar (Gerilim, Düşünce, Saat,
// Merak, Matematik, Dedektif). Bir soruya özel seçmek için o soruya ekleyin:
//   muzik: 3                      → 3. parça (Saat)
//   muzik: "assets/benim.mp3"     → kendi müzik dosyanız
const SORULAR = [
  {
    soru: "Okunuşunda <b>N</b> harfi bulunmayan üç basamaklı en büyük sayı kaçtır?",
    cevap: "979",
  },
  {
    soru: "Yarından önceki günden iki gün sonrası <b>cumartesidir</b>.<br>Yargıya göre bugün günlerden hangi gündür?",
    cevap: "Perşembe",
  },
  {
    soru: `<div class="dizi"><span>Mersin</span><span>Niğde</span><span>Eskişehir</span><span class="bos">?</span></div>
           Dizi hangi ilimiz ile devam etmek zorundadır?`,
    cevap: "Rize",
  },
  {
    soru: "Saatte “iki”, fakat saniyede “bir” olan şey nedir?",
    cevap: "A harfi",
  },
  {
    soru: `<div class="kutular"><span>M</span><span>N</span><span>M</span><span>H</span><span>T</span><span>A</span><span>E</span><span>E</span><span class="bos">?</span></div>
           Diziye göre soru işaretli yere hangi harf gelmelidir?`,
    cevap: "K <small>(Kasım ayı)</small>",
  },
  {
    soru: `<div class="ifade">x ∈ ℝ, x &lt; 4</div>
           Bilgiye göre 5x + 3 ifadesinin alabileceği <b>en büyük tam sayı</b> değeri kaçtır?`,
    cevap: "22",
  },
  {
    soru: "Dört nala giden ve dört nalından biri altın olan altı altın nallı atın kaç nalı altındır?",
    cevap: "6",
  },
  {
    soru: "Üç basamaklı, rakamları farklı en büyük çift tam sayı; iki basamaklı, rakamları farklı en küçük tek tam sayıdan kaç fazladır?",
    cevap: "1083",
  },
  {
    soru: "Babası çocuğunun kumbarasına her doğum gününde 7 TL atıyor. Çocuk 12 yaşına geldiğinde kumbarada 21 TL biriktiği görülüyor.<br><b>Bu olay nasıl gerçekleşir?</b>",
    cevap: "Çocuk 29 Şubat doğumludur",
  },
  {
    soru: "Dünyada <b>π</b> günü olarak kutlanan tarih nedir?",
    cevap: "14 Mart",
  },
  {
    soru: "3 adet 3 ile yazılabilecek en büyük sayı nedir?",
    cevap: "3<sup>33</sup>",
  },
  {
    soru: "Bir padişah 10 kuyumcuya 10 gramlık 10 tane altın bilye yaptırmak için emir veriyor. Fakat uyanık kuyumculardan birisi 9 gramlık, aynı büyüklükte 10 tane altın yapıyor. Sadece <b>1 kez</b> tartı kullanılarak hangi kuyumcunun üçkağıtçı olduğu nasıl anlaşılabilir?",
    cevap: `<span class="uzun">Padişah 1. kuyumcudan 1, 2. kuyumcudan 2, … 10. kuyumcudan 10 bilye alır ve toplam 55 bilyeyi tartar. Ağırlık 550 gram olması gerekirken kaç gram eksik çıkarsa o numaralı kuyumcu üçkağıtçıdır.</span>`,
  },
  {
    soru: `<div class="kucuk">A, B, C ve D sıfırdan farklı birer rakam ve ABCD, BCDA, BADC dört basamaklı sayılar olmak üzere</div>
           <div class="ifade tanim">
             <div><span class="ok" data-ok="←">ABCD</span> = BCDA</div>
             <div><span class="ok" data-ok="→">ABCD</span> = DABC</div>
             <div><span class="ok" data-ok="↔">ABCD</span> = BADC</div>
           </div>
           <div class="ifade"><span class="ok" data-ok="→">K513</span> + <span class="ok" data-ok="←">L481</span> = <span class="ok" data-ok="↔">688M</span></div>
           <div class="kucuk">eşitlikleri tanımlanıyor. Verilenlere göre <b>K + L + M</b> toplamı kaçtır?</div>`,
    cevap: "21",
  },
  {
    soru: `1'den 20'ye kadar olan tam sayıların kareleri soldan sağa doğru yan yana yazılarak
           <div class="ifade">A = 14916 … 361400</div>
           biçiminde bir A sayısı elde ediliyor. Bilgiye göre A sayısı kaç basamaklıdır?`,
    cevap: "48",
  },
  {
    soru: "Bir kurbağa, <b>21 metre</b> derinlikteki kuyunun dibinden her gündüz <b>2 metre</b> tırmanıyor ve her gece <b>1 metre</b> geri düşüyor.<br>Kurbağa <b>kaçıncı gün</b> kuyudan çıkar?",
    cevap: "20. gün",
  },
];
