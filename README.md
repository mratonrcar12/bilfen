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

## Tanıtım videosu (önemli)
`assets/tanitim.mp4` **105 MB**'tır; GitHub tek dosyada **100 MB** üstünü kabul etmez, bu yüzden `.gitignore` ile depodan hariç tutuldu. Seçenekler:

- **GitHub Release (önerilen):** Depoda *Releases → Draft a new release* açın, `tanitim.mp4`'ü ek olarak yükleyin (2 GB'a kadar). Dosyanın indirme bağlantısını kopyalayıp `sorular.js` içindeki `videoAdresi` satırına yazın.
- **YouTube / Drive yerine** videoyu sıkıştırıp (100 MB altı, örn. HandBrake ile) `assets/` içine koyup `.gitignore`'daki satırı silin.
- **Etkinlik günü yedek:** Video bulunamazsa açılış ekranında **"Bilgisayardan video seç"** düğmesi çıkar; dosyayı doğrudan seçip oynatabilirsiniz.

## GitHub Pages ile yayınlama
1. GitHub'da yeni bir depo açın (örn. `cahit-arf-yarisma`).
2. Bu klasördeki dosyaları yükleyin (`git push` ya da web arayüzünde *Add file → Upload files*).
3. *Settings → Pages → Source: Deploy from a branch → `main` / root* seçin.
4. Birkaç dakika sonra site `https://KULLANICI.github.io/cahit-arf-yarisma/` adresinde açılır.

Yerelde denemek için klasörde: `python -m http.server` → http://localhost:8000
