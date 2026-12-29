# Sosyal Zümre Bilgi Yarışması

4 takımın kendi tabletinden cevapladığı canlı bilgi yarışması. Ana ekran `index.html`, tablet ekranı `tablet.html`.

- **Akış:** Ana ekranda karekod ve 4 haneli kod çıkar → her tablette kod girilir ve takım seçilir → 4 tablet bağlanınca **Yarışmayı Başlat** açılır → 30 soru (60 sn, müzikli). Tabletten cevap gelince ana ekranda **Cevapladı** yazar; süre bitince doğru cevap açılır ve puanlar otomatik verilir. Gerekirse ✓ / ✗ ile düzeltilir.
- **Kurallar:** İlk dokunuş kesindir. Takım başına tek tablet; kopan tabletin yerine başka tablet girebilir.
- **Bağlantı:** `baglanti.js`, `yilbasi-mesaj` ile aynı Supabase projesinin canlı yayınını kullanır; veritabanına kayıt yapmaz. İnternet gerekir. Proje duraklatılmışsa Supabase panelinden yeniden başlatın.
- **Düzenleme:** Sorular, şıklar, doğru cevaplar, süre, puan ve takım adları `sorular.js` dosyasındadır. Görseller `assets/sorular/` klasöründedir.
- **Kayıt:** Puanlar tarayıcıda saklanır; sayfa yenilense de kaybolmaz. **↺** yarışmayı sıfırlar.

| Tuş | İşlev |
|---|---|
| Boşluk | Duraklat / devam |
| T veya + | +10 saniye |
| E | Süreyi bitir |
| C | Cevabı göster / gizle |
| S | Puan tablosu |
| → / ← | Sonraki / önceki soru |
| F | Tam ekran |
