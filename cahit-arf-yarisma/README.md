# Ordinaryüs Prof. Cahit Arf Anma Günü · Bilgi Yarışması

5 takımlı, projeksiyonda sunulan yarışma sitesi. Kurulum gerektirmez; düz HTML/CSS/JS.

## Akış
1. **Açılış:** "Tanıtım Videosunu Oynat" → video oynar. Sağ altta her zaman **Yarışmaya Başla** düğmesi vardır (video bitince yanıp söner).
2. **Sorular** tek tek gelir, 45 saniyelik sayaç otomatik başlar (müzikli).
   - **+10 sn**: her basışta 10 saniye ekler (süre bittiyse yeniden başlatır).
   - **Süreyi Bitir**: sayacı hemen sonlandırır.
   - **Duraklat / Devam**.
3. Süre bitince (ya da **Cevabı Göster**'e basınca) **Takım Değerlendirmesi** paneli açılır:
   her takım için **✓ Doğru / ✗ Yanlış** işaretlenir. Aynı düğmeye tekrar basmak işareti kaldırır.
4. Son sorudan sonra **Sonuçları Göster** → sıralamalı sonuç ekranı.

Takım adları değerlendirme panelinde adın üzerine tıklanarak değiştirilebilir.
Puanlar tarayıcıda saklanır; sayfa yenilense de kaybolmaz. **↺** düğmesi yarışmayı sıfırlar.

### Klavye kısayolları (soru ekranında)
| Tuş | İşlev |
|---|---|
| Boşluk | Duraklat / devam |
| T veya + | +10 saniye |
| E | Süreyi bitir |
| C | Cevabı göster / gizle |
| S | Puan tablosu |
| → / ← | Sonraki / önceki soru |
| F | Tam ekran |

## Düzenleme
Sorular, süre (45 sn), ek süre (10 sn), doğru puanı (10) ve takım adları **`sorular.js`** dosyasındadır.

## Süre müzikleri
Süre akarken her soruda sırayla farklı bir parça çalar: **Gerilim, Düşünce, Saat, Merak, Matematik, Dedektif**.
Parçalar `muzik.js` içinde tarayıcıda üretilir (dosya gerekmez, telif sorunu yoktur). Son 10 saniyede tempo
artar ve kalp atışı eklenir. Sonuç ekranında da özgün bir **kutlama** fanfarı çalar. Bir soruya özel parça ya da kendi müzik dosyanızı `sorular.js`'de `muzik:` alanıyla seçebilirsiniz.

## Tanıtım videosu (önemli)
`assets/tanitim.mp4`, sunumdaki 105 MB'lık videonun sıkıştırılmış hâlidir (45 MB, 720p). GitHub tek dosyada 100 MB üstünü kabul etmez; videoyu değiştirirseniz bu sınırın altında tutun.

**Yedek:** Video yüklenemezse açılış ekranında **"Bilgisayardan video seç"** düğmesi çıkar; dosyayı doğrudan seçip oynatabilirsiniz.

## Yayın adresi
Bu proje `bilfen` deposunun `cahit-arf-yarisma/` klasöründedir. GitHub Pages açıksa
(*Settings → Pages → Deploy from a branch → `main` / root*) site şu adreste çalışır:
https://mratonrcar12.github.io/bilfen/cahit-arf-yarisma/

Yerelde denemek için klasörde: `python -m http.server` → http://localhost:8000
