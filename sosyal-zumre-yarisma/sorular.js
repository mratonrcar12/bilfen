// =============================================================
//  YARIŞMA AYARLARI ve SORULAR
//  Bu dosyayı düzenleyerek soruları, süreyi ve takımları değiştirebilirsiniz.
// =============================================================
const AYARLAR = {
  soruSuresi: 60,        // saniye
  ekSure: 10,            // "+10 sn" düğmesinin eklediği süre
  dogruPuani: 10,        // her doğru cevap kaç puan
  takimlar: ["Pandalar", "Arsuzlular", "Döner Severler", "Eflatun"],
  takimGorselleri: ["assets/takimlar/1.jpg", "assets/takimlar/2.jpg", "assets/takimlar/3.jpg", "assets/takimlar/4.jpg"],
};

// ŞIKLI SORU:   secenekler: [...] ve dogru: "C"   (A, B, C ... kendiliğinden yazılır)
// AÇIK UÇLU:    cevap: "..."   (tabletten cevaplanamaz, puanı elle verilir)
// GÖRSEL:       gorsel: "assets/sorular/01.jpg"   (istenmiyorsa satırı silin)
//               birden çok görsel: gorsel: [{ src: "...", yazi: "..." }, ...]
// MÜZİK:        her soru sırayla farklı parça çalar. Özel seçim için muzik: 3 ya da muzik: "assets/benim.mp3"
// DERS:         soru numarasının yanında görünür.
const SORULAR = [
  // 1
  {
    ders: "Tarih",
    soru: "Tarih bilimiyle ilgili aşağıdaki cümlelerden hangisi <b>yanlıştır</b>?",
    secenekler: [
      "Toplumda aidiyet duygusu geliştirir.",
      "Toplumsal ve milli kimliğin oluşmasını sağlar.",
      "Olaylara tek taraflı bakılması gerektiğini öğretir.",
      "Olaylara sebep sonuç açısından bakar.",
      "İnsanlarda empati duygusunun gelişmesini sağlar.",
    ],
    dogru: "C",
    gorsel: "assets/sorular/01.jpg",
  },
  // 2
  {
    ders: "Coğrafya",
    soru: "Dünyanın Yedi Harikası'ndan biri olan ve tamamen insan eliyle inşa edilen, uzaydan görülebildiği (şehir efsanesi olsa da) söylenen devasa yapı hangi ülkededir?",
    secenekler: ["Çin", "Hindistan", "Mısır", "Brezilya"],
    dogru: "A",
    gorsel: "assets/sorular/02.jpg",
  },
  // 3
  {
    ders: "Din Kültürü",
    soru: "İslam dinine göre “İlk gelen emir!” deyince aklımıza ne gelir?",
    secenekler: ["Yaz", "Dinle", "Oku", "Anlat"],
    dogru: "C",
    gorsel: "assets/sorular/03.jpg",
  },
  // 4
  {
    ders: "Felsefe",
    soru: "<b>Philosophia</b> (felsefe) kelimesinin anlamı nedir?",
    secenekler: ["Doğa bilgisi", "Bilgelik sevgisi", "İnsan sevgisi", "Konuşma sanatı"],
    dogru: "B",
    gorsel: "assets/sorular/04.jpg",
  },
  // 5
  {
    ders: "Bilişim",
    soru: "Bir öğrenci “Hocam kod çalışmıyor ama dün çalışıyordu.” diyor. En olası sebep nedir?",
    secenekler: [
      "Bilgisayar gece fikrini değiştirmiştir",
      "Kodda küçük ama kritik bir hata vardır",
      "İnternet kodu kıskanmıştır",
      "RAM dinlenmek istemiştir",
      "Klavye harfleri yanlış basmıştır",
    ],
    dogru: "B",
    gorsel: "assets/sorular/05.jpg",
  },
  // 6
  {
    ders: "Tarih",
    soru: "Tarih bilimi ne ile başlar?",
    secenekler: [
      "Hz. İsa’nın doğumu ile başlar.",
      "Hz. Muhammed’in hicreti ile başlar.",
      "“T” harfi ile başlar.",
      "Ateşin bulunması ile başlar.",
      "Yazının icat edilmesi ile başlar.",
    ],
    dogru: "E",
    gorsel: "assets/sorular/06.jpg",
  },
  // 7
  {
    ders: "Coğrafya",
    soru: "Haritalarda bozulmaları en aza indirmek için kullanılan “Projeksiyon” yöntemlerinden hangisi, kutuplara yakın bölgeleri (örneğin Grönland) olduğundan çok daha büyük gösterir?",
    secenekler: ["Silindirik Projeksiyon", "Konik Projeksiyon", "Düzlem Projeksiyon", "Eşit Alanlı Projeksiyon"],
    dogru: "A",
    gorsel: "assets/sorular/07.jpg",
  },
  // 8
  {
    ders: "Din Kültürü",
    soru: "İslam’a göre insanı diğer varlıklardan ayıran en önemli özellik nedir?",
    secenekler: ["Hızlı koşması", "Konuşması", "Akıl sahibi olması", "Güçlü olması"],
    dogru: "C",
    gorsel: "assets/sorular/08.jpg",
  },
  // 9
  {
    ders: "Felsefe",
    soru: "Felsefe tarihinin ilk filozofu olarak kim kabul edilir?",
    secenekler: ["Sokrates", "Platon", "Aristoteles", "Thales"],
    dogru: "D",
    gorsel: "assets/sorular/09.jpg",
  },
  // 10
  {
    ders: "Bilişim",
    soru: "Bir yazılım geliştirici hata (bug) bulduğunda ilk yapması gereken nedir?",
    secenekler: ["Bilgisayarı suçlamak", "Klavyeyi değiştirmek", "Hatayı analiz etmek", "Programı silmek", "Format atmak"],
    dogru: "C",
    gorsel: "assets/sorular/10.jpg",
  },
  // 11
  {
    ders: "Tarih",
    soru: "Kitabeleri ve üzerindeki yazıları şekil ve içerik bakımından inceleyen bilim dalı nedir?",
    secenekler: ["Diplomatik", "Epigrafi", "Paleografya", "Filoloji", "Etnografya"],
    dogru: "B",
    gorsel: "assets/sorular/11.jpg",
  },
  // 12
  {
    ders: "Coğrafya",
    soru: "Türkiye'nin yerel saatini belirlediğimiz “Iğdır'ın boylamı” olan 3. saat dilimi, hangi boylam derecesine denk gelmektedir?",
    secenekler: ["15° Doğu", "30° Doğu", "45° Doğu", "60° Doğu"],
    dogru: "C",
    gorsel: "assets/sorular/12.jpg",
  },
  // 13
  {
    ders: "Din Kültürü",
    soru: "İslam’da doğru bilgiye ulaşmak için hangisi şarttır?",
    secenekler: ["Çok takipçi", "Popüler olmak", "Kaynağı araştırmak", "Hızlı paylaşmak"],
    dogru: "C",
    gorsel: "assets/sorular/13.jpg",
  },
  // 14
  {
    ders: "Felsefe",
    soru: "Felsefe ilk olarak nerede ortaya çıkmıştır?",
    secenekler: ["Antik Yunan", "Roma", "Mısır", "Mezopotamya"],
    dogru: "A",
    gorsel: "assets/sorular/14.jpg",
  },
  // 15
  {
    ders: "Bilişim",
    soru: "Bir algoritma neden adım adım ve açık yazılmalıdır?",
    secenekler: [
      "Öğretmen daha hızlı not versin diye",
      "Bilgisayar tahmin yürütmeyi sevmediği için",
      "Kod daha uzun görünsün diye",
      "Ekran dolsun diye",
      "İnternet hızlansın diye",
    ],
    dogru: "B",
    gorsel: "assets/sorular/15.jpg",
  },
  // 16
  {
    ders: "Tarih",
    soru: "Resimde Anadolu’nun Türk yurdu olmasında rol oynayan askeri gelişmeler sırasıyla verilmiştir. <b>2, 3 ve 4</b> numaralı noktalarda verilen olayların adları nelerdir?",
    secenekler: [
      "Pasinler Savaşı, Malazgirt Savaşı, Miryokefalon Savaşı",
      "Malazgirt Savaşı, Miryokefalon Savaşı, Pasinler Savaşı",
      "Miryokefalon Savaşı, Pasinler Savaşı, Malazgirt Savaşı",
      "Dandanakan Savaşı, Malazgirt Savaşı, Miryokefalon Savaşı",
      "Pasinler Savaşı, Malazgirt Savaşı, Kösedağ Savaşı",
    ],
    dogru: "A",
    gorsel: "assets/sorular/16.jpg",
  },
  // 17
  {
    ders: "Coğrafya",
    soru: "İzlanda'da 2010 yılında patlayarak tüm Avrupa hava trafiğini felç eden “Eyjafjallajökull” volkanı, hangi jeolojik oluşumun sonucudur?",
    secenekler: ["Erozyon", "Levha Hareketleri", "Gelgit Olayları", "Karstik Aşınma"],
    dogru: "B",
    gorsel: "assets/sorular/17.jpg",
  },
  // 18
  {
    ders: "Din Kültürü",
    soru: "“Emanete riayet etmeyenin imanı yoktur.” sözü hangi değeri öne çıkarır?",
    secenekler: ["Dürüstlük", "Sorumluluk bilinci", "Güvenilirlik", "Sadakat"],
    dogru: "C",
    gorsel: "assets/sorular/18.jpg",
  },
  // 19
  {
    ders: "Felsefe",
    soru: "Yaşadığı dönemde kendisine “ben Atina’da yaşayan bir at sineğiyim” diyen ünlü filozof kimdir?",
    secenekler: ["Platon", "Diyojen", "Sokrates", "Epikuros"],
    dogru: "C",
    gorsel: "assets/sorular/19.jpg",
  },
  // 20
  {
    ders: "Bilişim",
    soru: "Bir öğrenci projeyi USB bellekte getiriyor ama dosya açılmıyor. En mantıklı sebep nedir?",
    secenekler: [
      "USB utanmıştır.",
      "Veri geçişi olmamıştır.",
      "Bilgisayar projeyi beğenmemiştir.",
      "USB çok yorulmuştur.",
      "Mouse izin vermemiştir.",
    ],
    dogru: "B",
    gorsel: "assets/sorular/20.jpg",
  },
  // 21
  {
    ders: "Tarih",
    soru: "Resimlerde verilen mimari eserler Anadolu’da kurulan ilk Türk beyliklerinden hangisine aittir?",
    secenekler: ["Danişmentliler Beyliği", "Mengücekliler Beyliği", "Artuklular Beyliği", "Saltuklular Beyliği", "Çaka Beyliği"],
    dogru: "D",
    gorsel: [
      { src: "assets/sorular/21-1.jpg", yazi: "Erzurum Üç Kümbetler" },
      { src: "assets/sorular/21-2.jpg", yazi: "Erzurum Mamahatun Türbesi" },
      { src: "assets/sorular/21-3.jpg", yazi: "Erzurum Tepsi Minare" },
    ],
  },
  // 22
  {
    ders: "Coğrafya",
    soru: "Dünya'nın “Mavi Bilye” veya “Mavi Gezegen” olarak adlandırılmasının temel sebebi olan hidrosfer (su küre), yer yüzeyinin yaklaşık yüzde kaçını kaplar?",
    secenekler: ["%29", "%50", "%71", "%85"],
    dogru: "C",
    gorsel: "assets/sorular/22.jpg",
  },
  // 23
  {
    ders: "Din Kültürü",
    soru: "Gerçek özgürlük hangisidir?",
    secenekler: [
      "Dış baskılardan tamamen bağımsız hareket edebilmek",
      "Toplumsal kuralları reddederek kendi yolunu çizmek",
      "Bilinçli ve sorumluluk sahibi tercihler yapabilmek",
      "İsteklerini sınırlamadan yaşayabilmek",
    ],
    dogru: "C",
    gorsel: "assets/sorular/23.jpg",
  },
  // 24
  {
    ders: "Felsefe",
    soru: `<div class="kucuk">Sokrates’in bir grup Atinalı tarafından kentin ilahlarına inanmaması ve gençlerin ahlakını bozması iddialarıyla suçlanması, Atina demokrasisi tarafından yargılanması ve cezalandırılması sürecini konu alan Sokratik diyaloglardan oluşan esere “Sokrates’in Savunması” adı verilir.</div>
           Sokrates’in Savunması’nı kim yazmıştır?`,
    secenekler: ["Aristoteles", "Platon / Eflatun", "Sokrates", "Epikuros"],
    dogru: "B",
    gorsel: "assets/sorular/24.jpg",
  },
  // 25
  {
    ders: "Bilişim",
    soru: "Bir programda “if–else” yapısı kullanılmasının temel amacı nedir?",
    secenekler: [
      "Karar verebilmesini sağlamak.",
      "Programı sürdürülebilir yapmak.",
      "Kod sayısını artırmak ve karmaşıklaştırmak.",
      "Ekranı renklendirmek.",
      "İnterneti hızlandırmak.",
    ],
    dogru: "A",
    gorsel: "assets/sorular/25.jpg",
  },
  // 26
  {
    ders: "Tarih",
    soru: "Resimde görülen Haçlı Seferleri hangi şehri almak için düzenlenmiştir?",
    secenekler: ["İstanbul", "Antakya", "Kudüs", "Şam", "Konya"],
    dogru: "C",
    gorsel: "assets/sorular/26.jpg",
  },
  // 27
  {
    ders: "Coğrafya",
    soru: "Dünya üzerindeki “Sıcak Su Kaynakları” (gayzerler) ve depremlerin dağılımı ile hangisi arasında doğrudan bir paralellik vardır?",
    secenekler: ["Okyanus Akıntıları", "Levha Sınırları", "Bitki Örtüsü", "Yıllık Yağış Miktarı"],
    dogru: "B",
    gorsel: "assets/sorular/27.jpg",
  },
  // 28
  {
    ders: "Din Kültürü",
    soru: "Camilerin külliye şeklinde yapılması neyi gösterir?",
    secenekler: ["Sadece ibadet", "Dinin hayatla iç içe olması", "Turizm", "Mimari gösteriş"],
    dogru: "B",
    gorsel: "assets/sorular/28.jpg",
  },
  // 29
  {
    ders: "Felsefe",
    soru: "Felsefe tarihinin en çok bilinen sözlerinden biri olan “Düşünüyorum, öyleyse varım.” sözünün sahibi ünlü filozof kimdir?",
    secenekler: ["Kant", "Nietzsche", "Spinoza", "Descartes"],
    dogru: "D",
    gorsel: "assets/sorular/29.jpg",
  },
  // 30
  {
    ders: "Bilişim",
    soru: "Öğrenci kod yazarken noktalı virgülü unutursa en muhtemel sonuç nedir?",
    secenekler: ["Bilgisayar sinirlenir.", "Program hata verir.", "İnternet kesilir.", "Ekran kararır.", "Fare çalışmaz."],
    dogru: "B",
    gorsel: "assets/sorular/30.jpg",
  },
];
