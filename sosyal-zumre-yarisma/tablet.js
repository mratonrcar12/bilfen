(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const kacis = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const HARFLER = "ABCDEFGH";

  // bu tabletin kimliği: sayfa yenilense de aynı kalır, takım yeri korunur
  const oku = (k) => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const yaz = (k, v) => { try { sessionStorage.setItem(k, v); } catch {} };
  let cihaz = oku("cihaz");
  if (!cihaz) { cihaz = Math.random().toString(36).slice(2) + Date.now().toString(36); yaz("cihaz", cihaz); }

  // kod her tablette elle girilir; yalnızca sayfa yenilenince yeniden sorulmaz
  let oda = oku("oda") || "";
  let girisZamani = Date.now(), kodHatasi = "";
  let hat = null, d = null, sonDurum = 0, bitis = 0;
  let secim = null;        // { anahtar, harf } : son dokunulan şık
  let istenen = null;      // istenen takım
  let hata = "", cizilen = "";
  try { secim = JSON.parse(oku("secim")); } catch {}

  const benim = () => (d ? d.sahip.indexOf(cihaz) : -1);
  const anahtar = () => d.oturum + ":" + d.soru;
  const secilen = () => (secim && secim.anahtar === anahtar() ? secim.harf : null);
  const kalan = () => Math.max(0, bitis - performance.now());

  function baglan() {
    girisZamani = Date.now();
    hat = Baglanti.ac(oda, {
      mesaj(tur, v) {
        if (tur !== "durum") return;
        d = v; sonDurum = Date.now(); yaz("oda", oda);
        bitis = performance.now() + v.kalan;
        if (benim() >= 0) { istenen = null; hata = ""; }
        else if (istenen !== null && d.sahip[istenen] && d.bagli[istenen]) { istenen = null; hata = "Bu takımı başka bir tablet seçti."; }
        ciz();
      },
      durum(h) { if (h) selam(); ciz(); },
    });
  }
  function kodaDon(neden) {
    if (hat) hat.kapat();
    hat = null; d = null; oda = ""; istenen = null; hata = ""; kodHatasi = neden;
    yaz("oda", "");
    ciz();
    const g = document.querySelector(".kod"); if (g) g.focus();
  }
  function selam() { hat && hat.gonder("nabiz", { cihaz }); }

  // ---- sürekli: hayattayım mesajı, onaylanmamış istekleri yineleme ----
  setInterval(selam, 3000);
  setInterval(() => {
    if (!hat || !d) return;
    if (istenen !== null) hat.gonder("katil", { cihaz, takim: istenen });
    cevabiYolla();
  }, 900);
  setInterval(() => {
    if (d) sureCiz();
    // bağlantı var ama bu kodda ana ekran yok: kod yanlış girilmiş
    else if (oda && hat && hat.hazir && Date.now() - girisZamani > 7000) kodaDon("Bu kodla açık bir yarışma bulunamadı. Kodu kontrol edin.");
    uyariCiz();
  }, 200);

  function cevabiYolla() {
    const t = benim(), h = secilen();
    if (t < 0 || !h || d.cevapladi[t] || (d.faz !== "soru" && d.faz !== "bekle")) return;
    hat.gonder("cevap", { cihaz, takim: t, oturum: d.oturum, soru: d.soru, harf: h });
  }

  // ekran kendiliğinden kararmasın
  let kilit = null;
  async function uyanikTut() {
    try { if (!kilit || kilit.released) kilit = await navigator.wakeLock.request("screen"); } catch {}
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden) { uyanikTut(); selam(); } });

  // ---- dokunuşlar ----
  $("sahne").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    uyanikTut();
    if (b.dataset.kod) kodaDon("");
    else if (b.dataset.takim) {
      istenen = +b.dataset.takim; hata = "";
      hat.gonder("katil", { cihaz, takim: istenen });
      ciz();
    } else if (b.dataset.harf) {
      if (d.faz !== "soru" || kalan() <= 0 || secilen() || d.cevapladi[benim()]) return;
      secim = { anahtar: anahtar(), harf: b.dataset.harf };
      yaz("secim", JSON.stringify(secim));
      if (navigator.vibrate) navigator.vibrate(40);
      cevabiYolla();
      ciz();
    }
  });
  $("sahne").addEventListener("submit", (e) => {
    e.preventDefault();
    const k = e.target.querySelector("input").value.replace(/\D/g, "");
    if (k.length !== 4) { kodaDon("Kod 4 haneli olmalı."); return; }
    oda = k; kodHatasi = "";
    baglan(); ciz();
  });

  // ---- çizim ----
  function uyariCiz() {
    const y = !oda ? "" : !hat || !hat.hazir ? "Bağlantı kuruluyor…"
      : d && Date.now() - sonDurum > 7000 ? "Ana ekrandan haber alınamıyor, bekleniyor…" : "";
    $("uyari").hidden = !y; $("uyari").textContent = y;
  }
  function sureCiz() {
    const s = document.querySelector(".sure");
    if (!s) return;
    const sn = Math.ceil((d.faz === "soru" ? kalan() : d.kalan) / 1000);
    s.textContent = sn;
    s.classList.toggle("az", sn <= 10);
    if (d.faz === "soru" && kalan() <= 0) document.querySelectorAll(".siklar button").forEach((b) => { b.disabled = true; });
  }
  const orta = (simge, baslik, alt, ek = "") =>
    `<div class="orta"><div class="simge">${simge}</div><h1>${baslik}</h1>${alt ? `<p>${alt}</p>` : ""}${ek}</div>`;

  function sahne() {
    if (!oda) return `<form class="orta"><h1>Yarışma kodu</h1><p>${kodHatasi || "Ana ekranda yazan 4 haneli kodu girin."}</p>
      <input class="kod" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Yarışma kodu"><button class="dugme">Bağlan</button></form>`;
    if (!d) return orta("📡", "Yarışmaya bağlanılıyor", `Kod: ${oda}`, `<button class="dugme" data-kod="1">Kodu değiştir</button>`);
    const t = benim();
    if (t < 0) return `<h1>Takımınızı seçin</h1><p>${kacis(hata) || "Seçtiğiniz takım adına cevap vereceksiniz."}</p>
      <div class="takimlar">${d.takimlar.map((ad, k) => {
        const dolu = d.sahip[k] && d.bagli[k];
        const g = d.gorseller[k];
        return `<button data-takim="${k}" ${dolu ? "disabled" : ""} ${g ? `style="background-image:url('${encodeURI(g)}')"` : ""}>
          <span>${kacis(ad)}${dolu ? "<small>Bağlandı</small>" : istenen === k ? "<small>Bağlanıyor…</small>" : ""}</span></button>`;
      }).join("")}</div>`;
    if (d.faz === "lobi") return orta("✅", kacis(d.takimlar[t]), "Hazırsınız. Yarışmanın başlaması bekleniyor.");
    if (d.faz === "skor" || d.faz === "son") {
      const s = d.takimlar.map((ad, k) => ({ ad, k, p: d.puanlar[k] })).sort((a, b) => b.p - a.p);
      const birinci = d.faz === "son" && d.puanlar[t] > 0 && d.puanlar[t] === s[0].p;
      return orta(birinci ? "🏆" : "📊", birinci ? "Birinci oldunuz!" : d.faz === "son" ? "Yarışma bitti" : "Puan durumu", "",
        `<ol class="siralama">${s.map((x) => `<li class="${x.k === t ? "ben" : ""}"><span>${kacis(x.ad)}</span><span>${x.p}</span></li>`).join("")}</ol>`);
    }
    if (d.faz === "cevap") {
      const h = d.secimler[t], isaret = d.isaretler[t];
      const alt = d.dogru ? `Doğru cevap: ${d.dogru}) ${d.secenekler[HARFLER.indexOf(d.dogru)]}` : "";
      if (isaret === "d") return orta("✔", `Doğru! +${d.puan} puan`, alt);
      if (isaret === "y") return orta(h || !d.secenekler ? "✘" : "⏱", h ? `Cevabınız: ${h}. Yanlış` : d.secenekler ? "Cevap vermediniz" : "Yanlış", alt);
      return orta("👀", "Ana ekrana bakın", alt);
    }
    // soru / durak / bekle
    if (!d.secenekler) return `<div class="soru-ust"><span>Soru ${d.soru + 1} / ${d.toplam}</span><span class="sure"></span></div>
      <div class="soru">${d.metin}</div>` + orta("🗣", "Sözlü soru", "Cevabınızı öğretmeninize söyleyin.");
    const h = secilen(), alindi = d.cevapladi[t];
    const bilgi = alindi ? "✓ Cevabınız alındı" : h ? "Gönderiliyor…" : d.faz === "bekle" ? "Süre doldu" : d.faz === "durak" ? "Süre duraklatıldı" : "";
    return `<div class="soru-ust"><span>Soru ${d.soru + 1} / ${d.toplam} · ${kacis(d.ders)}</span><span class="sure"></span></div>
      <div class="soru">${d.metin}</div>
      <div class="siklar">${d.secenekler.map((x, k) => `<button data-harf="${HARFLER[k]}" class="${h === HARFLER[k] ? "secili" : ""}"
        ${h || alindi || d.faz !== "soru" ? "disabled" : ""}><i>${HARFLER[k]}</i><span>${x}</span></button>`).join("")}</div>
      <div class="bilgi" role="status">${bilgi}</div>`;
  }
  function ciz() {
    const t = benim();
    const yeni = sahne();
    if (yeni !== cizilen) { cizilen = yeni; $("sahne").innerHTML = yeni; }   // değişmeyen ekran yeniden kurulmaz, dokunuş kaybolmaz
    $("takimAdi").textContent = t >= 0 ? d.takimlar[t] : "Sosyal Zümre Bilgi Yarışması";
    $("takimPuani").hidden = t < 0;
    if (t >= 0) $("takimPuani").textContent = d.puanlar[t] + " puan";
    const i = t >= 0 && d.faz === "cevap" ? d.isaretler[t] : null;
    document.body.className = i === "d" ? "dogru" : i === "y" ? "yanlis" : "";
    if (d) sureCiz();
    uyariCiz();
  }

  if (oda) baglan();
  ciz();
})();
