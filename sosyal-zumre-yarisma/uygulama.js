(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const KAYIT = "sosyalZumreYarisma.v1";
  const CEVRE = 2 * Math.PI * 52;

  // ---------------- durum (tarayıcıda saklanır, sayfa yenilense de kaybolmaz) ----------------
  const bos = () => ({
    soru: 0,
    takimlar: AYARLAR.takimlar.slice(),
    isaret: {},          // { soruIndex: ["d" | "y" | null, ...] }
    cevapAcik: {},       // { soruIndex: true }
    ses: true,
    cevaplar: {},        // { soruIndex: ["A" | null, ...] } tabletlerden gelen
    puanlandi: {},       // { soruIndex: true } otomatik puan bir kez verilir, elle düzeltme ezilmez
    sahip: AYARLAR.takimlar.map(() => null),   // takımı seçen tabletin kimliği
    oda: String(1000 + Math.floor(Math.random() * 9000)),
    oturum: Math.random().toString(36).slice(2),
  });
  let d;
  try { d = Object.assign(bos(), JSON.parse(localStorage.getItem(KAYIT)) || {}); } catch { d = bos(); }
  const kaydet = () => localStorage.setItem(KAYIT, JSON.stringify(d));

  // ---------------- ekranlar ----------------
  function ekranGoster(ad) {
    document.querySelectorAll(".ekran").forEach((e) => e.classList.remove("aktif"));
    $(ad).classList.add("aktif");
  }

  // ---------------- açılış ----------------
  document.querySelectorAll(".js-basla").forEach((b) => b.addEventListener("click", yarismayaBasla));

  function tamEkranaGir() {
    const el = document.documentElement;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    try {
      const p = (el.requestFullscreen || el.webkitRequestFullscreen).call(el);
      if (p && p.catch) p.catch(() => {});
    } catch {}
  }

  function yarismayaBasla() {
    tamEkranaGir();   // tıklama anında çağrılmalı; tarayıcı yalnızca kullanıcı tıklamasıyla izin verir
    sesKilidiAc();
    takimEkrani();
  }
  let soruAcildi = false;   // bu sayfada soru ekranı açıldı mı (açıldıysa kaldığı saniyeden sürer)
  function sorulaGec() {
    if (soruAcildi) { takimlariCiz(); return skordanDon(); }
    soruAcildi = true;
    ekranGoster("ekranSoru");
    soruAc(Math.min(d.soru, SORULAR.length - 1));
  }

  // ---------------- grup isimleri ekranı ----------------
  const yeniMi = () => !soruAcildi && d.soru === 0 && !Object.keys(d.cevapAcik).length;
  function takimEkrani() {
    $("takimForm").innerHTML = AYARLAR.takimlar.map((varsayilan, t) => `
      <label class="takim-satir">
        ${AYARLAR.takimGorselleri[t] ? `<img src="${AYARLAR.takimGorselleri[t]}" alt="">` : ""}
        <input type="text" maxlength="28" placeholder="${kacis(varsayilan)}" value="${kacis(d.takimlar[t])}" title="Adı değiştirmek için üzerine yazın">
        <span class="tablet-durum"></span>
      </label>`).join("");
    karekodCiz();
    $("dTakimBasla").textContent = yeniMi() ? "Yarışmayı Başlat ▶" : "Yarışmaya Dön ▶";
    katilimCiz();
    ekranGoster("ekranTakim");
  }
  function takimlariKaydet() {
    $("takimForm").querySelectorAll("input").forEach((inp, t) => {
      d.takimlar[t] = inp.value.trim() || AYARLAR.takimlar[t];
    });
    kaydet();
  }
  $("takimForm").addEventListener("input", () => { takimlariKaydet(); yayinla(); });
  $("takimForm").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cikar]");
    if (!b) return;
    e.preventDefault();
    d.sahip[+b.dataset.cikar] = null; kaydet(); katilimCiz(); yayinla();
  });
  $("takimForm").addEventListener("submit", (e) => e.preventDefault());
  $("takimForm").addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const girisler = [...$("takimForm").querySelectorAll("input")];
    const k = girisler.indexOf(e.target);
    if (k < girisler.length - 1) girisler[k + 1].focus();
    else $("dTakimBasla").click();
  });
  $("dTakimBasla").addEventListener("click", () => {
    tamEkranaGir();   // grup ekranında tam ekrandan çıkıldıysa yeniden gir
    sesKilidiAc();
    takimlariKaydet();
    sorulaGec();
  });

  // ---------------- süre ----------------
  const zm = { toplam: 0, kalan: 0, bitis: 0, calisiyor: false, bitti: false, raf: 0, muzikBasladi: false };

  // ---- süre müziği: her soruda farklı parça (muzik.js) ya da sorular.js'de verilen dosya ----
  const dosyaCalar = $("sureMuzik");
  const calar = {
    kaynak(i) {
      const m = SORULAR[i].muzik;
      if (typeof m === "string") return { dosya: m };
      return { parca: typeof m === "number" ? m - 1 : i };
    },
    ad(i) {
      const k = this.kaynak(i);
      return k.dosya ? k.dosya.split("/").pop().replace(/\.[^.]+$/, "") : Muzik.parcaAdi(k.parca);
    },
    cal(devam) {
      if (!d.ses) return;
      sesKilidiAc();
      const k = this.kaynak(d.soru);
      if (k.dosya) {
        if (dosyaCalar.getAttribute("src") !== k.dosya) dosyaCalar.src = k.dosya;
        if (!devam) dosyaCalar.currentTime = 0;
        dosyaCalar.play().catch(() => {});
      } else if (ac) {
        devam ? Muzik.devam(ac, k.parca) : Muzik.baslat(ac, k.parca);
      }
    },
    dur() { dosyaCalar.pause(); Muzik.durdur(); },
  };

  function sureKur(saniye) {
    cancelAnimationFrame(zm.raf);
    zm.toplam = saniye * 1000;
    zm.kalan = zm.toplam;
    zm.calisiyor = false;
    zm.bitti = false;
    zm.muzikBasladi = false;
    calar.dur();
    Muzik.sonOn(false);
    sureCiz();
  }
  function sureBaslat() {
    if (zm.calisiyor || zm.kalan <= 0) return;
    zm.calisiyor = true;
    zm.bitti = false;
    zm.bitis = performance.now() + zm.kalan;
    calar.cal(zm.muzikBasladi);
    zm.muzikBasladi = true;
    dongu();
    yayinla();
  }
  function sureDuraklat() {
    if (!zm.calisiyor) return;
    zm.kalan = Math.max(0, zm.bitis - performance.now());
    zm.calisiyor = false;
    cancelAnimationFrame(zm.raf);
    calar.dur();
    sureCiz();
    yayinla();
  }
  function dongu() {
    zm.kalan = Math.max(0, zm.bitis - performance.now());
    if (zm.kalan <= 0) return sureBitti(true);
    Muzik.sonOn(zm.kalan <= 10000);
    sureCiz();
    zm.raf = requestAnimationFrame(dongu);
  }
  function sureBitti(sesli) {
    cancelAnimationFrame(zm.raf);
    zm.kalan = 0;
    zm.calisiyor = false;
    zm.bitti = true;
    calar.dur();
    if (sesli && d.ses) zil();
    sureCiz();
    yayinla();
    // son anda dokunulan cevap yoldaysa yetişsin diye çok kısa beklenir, sonra cevap ve puanlar açılır
    const i = d.soru;
    clearTimeout(zm.sonuc);
    zm.sonuc = setTimeout(() => sonucAc(i), 900);
  }

  // cevabı gösterir ve tabletten oynayan takımların puanını kendiliğinden verir
  function sonucAc(i) {
    clearTimeout(zm.sonuc);
    if (i !== d.soru || d.cevapAcik[i]) return;
    d.cevapAcik[i] = true;
    const s = SORULAR[i];
    if (s.secenekler && !d.puanlandi[i]) {
      const a = d.isaret[i] || (d.isaret[i] = d.takimlar.map(() => null));
      const c = d.cevaplar[i] || [];
      d.takimlar.forEach((_, t) => {
        if (c[t]) a[t] = c[t] === s.dogru ? "d" : "y";
        else if (d.sahip[t]) a[t] = "y";      // tableti var ama cevap vermedi
      });
      d.puanlandi[i] = true;
    }
    kaydet();
    $("ekranSoru").classList.add("degerlendir");
    takimlariCiz();
    cevabiCiz();
    cevapDugmesi();
    sureCiz();
    yayinla();
  }
  function ekSureVer() {
    if (zm.bitti) return;   // cevap açıldıktan sonra süre uzatılmaz
    const ek = AYARLAR.ekSure * 1000;
    if (zm.calisiyor) {
      zm.bitis += ek;
      zm.kalan = zm.bitis - performance.now();
    } else {
      zm.kalan += ek;
    }
    zm.toplam = Math.max(zm.toplam, zm.kalan);
    const h = $("sureHalka");
    h.classList.remove("ek-anim"); void h.offsetWidth; h.classList.add("ek-anim");
    sureCiz();
    yayinla();
  }
  function sureCiz() {
    const sn = Math.ceil(zm.kalan / 1000);
    $("sureSayi").textContent = sn;
    const oran = zm.toplam ? zm.kalan / zm.toplam : 0;
    $("sureYay").style.strokeDashoffset = CEVRE * (1 - oran);
    const h = $("sureHalka");
    h.classList.toggle("az", zm.calisiyor && sn <= 10);
    h.classList.toggle("bitti", zm.bitti);
    h.classList.toggle("durdu", !zm.calisiyor && !zm.bitti);
    $("sureDurum").textContent = zm.bitti ? "süre doldu" : zm.calisiyor ? "saniye" : "duraklatıldı";
    const dd = $("dDuraklat");
    dd.textContent = zm.calisiyor ? "⏸ Duraklat" : "▶ Başlat / Devam";
    dd.disabled = zm.bitti || zm.kalan <= 0;
    $("dBitir").disabled = zm.bitti;
    $("dEkSure").disabled = zm.bitti;
  }

  // bitiş sesi (dosya gerektirmez)
  let ac;
  function sesKilidiAc() {
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch {}
  }
  function zil() {
    if (!ac) return;
    const t = ac.currentTime;
    [0, 0.28, 0.56].forEach((g, i) => {
      const o = ac.createOscillator(), v = ac.createGain();
      o.type = "square";
      o.frequency.value = i === 2 ? 330 : 440;
      v.gain.setValueAtTime(0.0001, t + g);
      v.gain.exponentialRampToValueAtTime(0.25, t + g + 0.02);
      v.gain.exponentialRampToValueAtTime(0.0001, t + g + (i === 2 ? 0.7 : 0.22));
      o.connect(v).connect(ac.destination);
      o.start(t + g); o.stop(t + g + 0.75);
    });
  }

  // ---------------- soru ----------------
  function soruAc(i) {
    clearTimeout(zm.sonuc);
    d.soru = i; kaydet();
    const s = SORULAR[i];
    $("soruSayac").textContent = `Soru ${i + 1} / ${SORULAR.length}`;
    $("soruNo").textContent = i + 1;
    $("muzikAdi").textContent = "♪ " + calar.ad(i);
    const m = $("soruMetni");
    m.innerHTML = s.soru;
    m.style.animation = "none"; void m.offsetWidth; m.style.animation = "belir .5s ease";
    $("soruDers").textContent = s.ders || "";
    const sikli = Array.isArray(s.secenekler);
    $("secenekler").hidden = !sikli;
    $("secenekler").innerHTML = sikli ? s.secenekler.map((x, k) =>
      `<li data-harf="${HARFLER[k]}"><b>${HARFLER[k]}</b><span>${x}</span></li>`).join("") : "";
    const g = !s.gorsel ? [] : Array.isArray(s.gorsel) ? s.gorsel : [{ src: s.gorsel }];
    $("soruGorsel").innerHTML = g.map((x) =>
      `<figure><img src="${x.src}" alt="">${x.yazi ? `<figcaption>${x.yazi}</figcaption>` : ""}</figure>`).join("");
    $("soruGorsel").hidden = !g.length;
    $("soruGovde").className = "soru-govde" + (g.length > 1 ? " cok-gorsel" : g.length ? " gorselli" : "");
    $("cevapMetni").innerHTML = s.cevap || "";
    cevabiCiz();
    onYukle(i + 1);
    cevapDugmesi();
    $("dOnceki").disabled = i === 0;
    $("dSonraki").textContent = i === SORULAR.length - 1 ? "Sonuçları Göster 🏆" : "Sonraki Soru ▶";

    const tamamlandi = d.cevapAcik[i] || (d.isaret[i] || []).some(Boolean);
    $("ekranSoru").classList.toggle("degerlendir", !!tamamlandi);
    sureKur(AYARLAR.soruSuresi);
    if (tamamlandi) { zm.kalan = 0; zm.bitti = true; sureCiz(); }
    else sureBaslat();
    takimlariCiz();
    sigdir();
    yayinla();
  }

  const HARFLER = "ABCDEFGH";
  // şıklı soruda doğru şık yeşile döner, açık uçlu soruda cevap kutusu açılır
  function cevabiCiz() {
    const s = SORULAR[d.soru], acik = !!d.cevapAcik[d.soru], sikli = Array.isArray(s.secenekler);
    $("cevapKutu").hidden = sikli || !acik;
    $("secenekler").classList.toggle("acik", acik);
    $("secenekler").querySelectorAll("li").forEach((li) =>
      li.classList.toggle("dogru", acik && li.dataset.harf === s.dogru));
    sigdir();
  }
  // soru, kutuya sığana kadar yazıları küçült (kaydırma çubuğu çıkmasın)
  const kart = document.querySelector(".soru-kart");
  function sigdir() {
    let o = 1;
    kart.style.setProperty("--olcek", o);
    while (o > 0.55 && kart.scrollHeight > kart.clientHeight + 1) {
      o -= 0.05;
      kart.style.setProperty("--olcek", o);
    }
  }
  new ResizeObserver(sigdir).observe(kart);
  $("soruGorsel").addEventListener("load", sigdir, true);
  // sıradaki sorunun görseli beklemeden gelsin
  function onYukle(i) {
    const g = SORULAR[i] && SORULAR[i].gorsel;
    (Array.isArray(g) ? g.map((x) => x.src) : g ? [g] : []).forEach((src) => { new Image().src = src; });
  }

  function cevapGoster() {
    const i = d.soru;
    if (!d.cevapAcik[i] && !d.puanlandi[i]) {
      if (!zm.bitti) sureBitti(false);
      return sonucAc(i);
    }
    d.cevapAcik[i] = !d.cevapAcik[i];
    kaydet();
    cevabiCiz();
    cevapDugmesi();
    yayinla();
  }
  function cevapDugmesi() { $("dCevap").textContent = d.cevapAcik[d.soru] ? "Cevabı Gizle" : "Cevabı Göster"; }

  // ---------------- takımlar ve puan ----------------
  function puanlar() {
    return d.takimlar.map((_, t) => {
      let dogru = 0, yanlis = 0;
      Object.values(d.isaret).forEach((a) => { if (a[t] === "d") dogru++; else if (a[t] === "y") yanlis++; });
      return { dogru, yanlis, puan: dogru * AYARLAR.dogruPuani };
    });
  }

  let cizilenKart = "";
  function takimlariCiz() {
    const p = puanlar();
    const a = d.isaret[d.soru] || [];
    const c = d.cevaplar[d.soru] || [];
    const s = SORULAR[d.soru], sikli = !!s.secenekler;
    const sonuc = $("ekranSoru").classList.contains("degerlendir");
    const cevaplayan = c.filter(Boolean).length;
    $("degBaslik").textContent = sonuc ? "Sonuç" : sikli ? `Cevaplayan: ${cevaplayan} / ${d.takimlar.length}` : "Sözlü soru";
    $("degAciklama").textContent = sonuc
      ? (sikli ? "Puanlar otomatik verildi. Gerekirse ✓ / ✗ ile düzeltebilirsiniz." : "Her takım için doğru ya da yanlış işaretleyin.")
      : sikli && cevaplayan === d.takimlar.length ? "Herkes cevapladı. Süreyi bitirebilirsiniz." : "";
    const kartlar = d.takimlar.map((ad, t) => {
      const ust = `<div class="takim-ust">
          <span class="takim-ad" ${sonuc ? 'contenteditable="true" spellcheck="false" title="Adı değiştirmek için tıklayın"' : ""} data-t="${t}">${kacis(ad)}</span>
          <span class="takim-puan">${a[t] === "d" && sonuc ? `<em>+${AYARLAR.dogruPuani}</em> ` : ""}${p[t].puan} p</span>
        </div>`;
      if (!sonuc) {
        const [sinif, yazi] = c[t] ? ["cevapladi", "✓ Cevapladı"]
          : !d.sahip[t] ? ["yok", "Tablet yok"] : !bagliMi(t) ? ["yok", "Bağlantı koptu"]
          : sikli ? ["bekliyor", "Düşünüyor…"] : ["bekliyor", "Bağlı"];
        return `<div class="takim ${sinif}">${ust}<div class="takim-cevap">${yazi}</div></div>`;
      }
      return `<div class="takim ${a[t] === "d" ? "dogru" : a[t] === "y" ? "yanlis" : ""}">${ust}
        <div class="takim-dugmeler ${sikli ? "harfli" : ""}">
          ${sikli ? `<b title="Tabletten verilen cevap">${c[t] || "–"}</b>` : ""}
          <button class="d ${a[t] === "d" ? "secili" : ""}" data-t="${t}" data-v="d">✓ Doğru</button>
          <button class="y ${a[t] === "y" ? "secili" : ""}" data-t="${t}" data-v="y">✗ Yanlış</button>
        </div>
      </div>`;
    }).join("");
    if (kartlar !== cizilenKart) $("takimKartlari").innerHTML = cizilenKart = kartlar;   // değişmediyse animasyon tekrarlanmasın
    $("miniSkor").innerHTML = d.takimlar.map((ad, t) => `<div>${kacis(ad)}<b>${p[t].puan}</b></div>`).join("");
  }

  $("takimKartlari").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-v]");
    if (!b) return;
    const t = +b.dataset.t, v = b.dataset.v;
    const a = d.isaret[d.soru] || (d.isaret[d.soru] = d.takimlar.map(() => null));
    a[t] = a[t] === v ? null : v;
    kaydet();
    takimlariCiz();
    yayinla();
  });
  $("takimKartlari").addEventListener("keydown", (e) => {
    if (e.target.classList.contains("takim-ad") && e.key === "Enter") { e.preventDefault(); e.target.blur(); }
  });
  $("takimKartlari").addEventListener("focusout", (e) => {
    if (!e.target.classList.contains("takim-ad")) return;
    const t = +e.target.dataset.t;
    d.takimlar[t] = e.target.textContent.trim() || AYARLAR.takimlar[t];
    cizilenKart = "";
    kaydet();
    takimlariCiz();
    yayinla();
  });

  const kacis = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------------- puan tablosu ----------------
  function skorGoster(final) {
    sureDuraklat();
    const p = puanlar();
    const sirali = d.takimlar.map((ad, t) => ({ ad, ...p[t] })).sort((x, y) => y.puan - x.puan || x.yanlis - y.yanlis);
    let sira = 0, onceki = null;
    $("skorListe").innerHTML = sirali.map((s, k) => {
      if (s.puan !== onceki) { sira = k + 1; onceki = s.puan; }
      return `<li class="${sira === 1 && s.puan > 0 ? "lider" : ""}" style="animation-delay:${k * 0.12}s">
        <span class="sira">${sira === 1 && s.puan > 0 ? "🏆" : sira + "."}</span>
        <span class="ad">${kacis(s.ad)}</span>
        <span class="detay">${s.dogru} doğru · ${s.yanlis} yanlış</span>
        <span class="puan">${s.puan} puan</span>
      </li>`;
    }).join("");
    $("skorBaslik").textContent = final ? "Yarışma Sonucu" : "Puan Tablosu";
    $("skorAlt").textContent = final
      ? "Tüm takımları tebrik ederiz!"
      : `${d.soru + 1}. soruya kadar · her doğru cevap ${AYARLAR.dogruPuani} puan`;
    $("dSkorGeri").textContent = final ? "Son Soruya Dön" : "Yarışmaya Dön";
    sonMu = !!final;
    ekranGoster("ekranSkor");
    yayinla();
    if (final && d.ses) { sesKilidiAc(); if (ac) Muzik.kutla(ac); }
  }
  function skordanDon() {
    Muzik.durdur();
    ekranGoster("ekranSoru");
    if (!zm.bitti && zm.kalan > 0) sureBaslat();
    yayinla();
  }

  // ---------------- tabletler ----------------
  let sonMu = false;
  const sonGorulme = {};     // { tablet kimliği: zaman }
  const bagliMi = (t) => !!d.sahip[t] && Date.now() - (sonGorulme[d.sahip[t]] || 0) < 9000;

  function faz() {
    const ekran = document.querySelector(".ekran.aktif").id;
    if (ekran === "ekranSkor") return sonMu ? "son" : "skor";
    if (ekran !== "ekranSoru") return "lobi";
    if (d.cevapAcik[d.soru]) return "cevap";
    return zm.calisiyor ? "soru" : zm.bitti ? "bekle" : "durak";
  }
  // tabletlere yarışmanın o anki tam durumu gider; doğru cevap ve seçimler ancak cevap açılınca eklenir
  function yayinla() {
    if (!hat) return;
    const s = SORULAR[d.soru], f = faz(), acik = f === "cevap", c = d.cevaplar[d.soru] || [];
    hat.gonder("durum", {
      oturum: d.oturum, faz: f, soru: d.soru, toplam: SORULAR.length, ders: s.ders || "",
      metin: s.soru, secenekler: s.secenekler || null,
      kalan: Math.round(zm.calisiyor ? Math.max(0, zm.bitis - performance.now()) : zm.kalan),
      takimlar: d.takimlar, gorseller: AYARLAR.takimGorselleri, sahip: d.sahip,
      bagli: d.takimlar.map((_, t) => bagliMi(t)),
      cevapladi: d.takimlar.map((_, t) => !!c[t]),
      puanlar: puanlar().map((x) => x.puan), puan: AYARLAR.dogruPuani,
      dogru: acik ? s.dogru || null : null,
      secimler: acik ? d.takimlar.map((_, t) => c[t] || null) : [],
      isaretler: acik ? d.takimlar.map((_, t) => (d.isaret[d.soru] || [])[t] || null) : [],
    });
  }
  function tabletMesaji(tur, v) {
    if (typeof v.cihaz !== "string") return;
    const ilk = !sonGorulme[v.cihaz];
    sonGorulme[v.cihaz] = Date.now();
    if (tur === "nabiz") { if (ilk) tazele(); return; }
    const t = v.takim;
    if (!(Number.isInteger(t) && t >= 0 && t < d.takimlar.length)) return;
    if (tur === "katil") {
      if (d.sahip[t] !== v.cihaz) {
        if (bagliMi(t)) return yayinla();      // yer dolu
        d.sahip = d.sahip.map((x) => (x === v.cihaz ? null : x));
        d.sahip[t] = v.cihaz;
        kaydet();
      }
      tazele();
    } else if (tur === "cevap") {
      const s = SORULAR[d.soru], c = d.cevaplar[d.soru] || (d.cevaplar[d.soru] = d.takimlar.map(() => null));
      const gecerli = v.oturum === d.oturum && v.soru === d.soru && d.sahip[t] === v.cihaz && s.secenekler
        && HARFLER.slice(0, s.secenekler.length).includes(v.harf) && String(v.harf).length === 1
        && !d.cevapAcik[d.soru] && !d.puanlandi[d.soru];
      if (gecerli && !c[t]) { c[t] = v.harf; kaydet(); }   // ilk cevap geçerlidir
      tazele();
    }
  }
  function tazele() {
    // ad düzenlenirken kartlar yeniden çizilip imleç kaybolmasın
    if (!document.activeElement || !document.activeElement.isContentEditable) takimlariCiz();
    katilimCiz();
    yayinla();
  }
  let hat = null, bagliOzet = "";
  function odayaBaglan() {
    hat = Baglanti.ac(d.oda, { mesaj: tabletMesaji, durum() { katilimCiz(); yayinla(); } });
  }
  setInterval(() => {
    const ozet = d.takimlar.map((_, t) => +bagliMi(t)).join("");
    if (ozet !== bagliOzet) { bagliOzet = ozet; tazele(); } else yayinla();
  }, 2000);

  function katilimAdresi() {
    // dosyadan açıldıysa tabletler bu bilgisayara ulaşamaz; yayındaki sayfaya yönlendir
    const kok = location.protocol === "file:" ? "https://mratonrcar12.github.io/bilfen/sosyal-zumre-yarisma/" : location.href;
    return new URL("tablet.html", kok).href;
  }
  function karekodCiz() {
    const q = qrcode(0, "M");
    q.addData(katilimAdresi());
    q.make();
    $("karekod").innerHTML = q.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
    $("katilimAdres").textContent = katilimAdresi().replace(/^https?:\/\//, "");
    $("odaKodu").textContent = d.oda;
  }
  function katilimCiz() {
    const n = d.takimlar.filter((_, t) => bagliMi(t)).length;
    // yarışma bütün tabletler bağlanınca başlar; başladıktan sonra kopan tablet dönüşü engellemez
    $("dTakimBasla").disabled = yeniMi() && n < d.takimlar.length;
    $("tabletSayisi").textContent = `${n}/${d.takimlar.length}`;
    $("dTablet").classList.toggle("tehlike", n < d.takimlar.length && d.sahip.some((x, t) => x && !bagliMi(t)));
    $("katilimDurum").textContent = !hat || !hat.hazir ? "İnternet bağlantısı kuruluyor…"
      : n === d.takimlar.length ? "Bütün takımlar bağlandı" : `${n} / ${d.takimlar.length} takım bağlandı`;
    document.querySelectorAll("#takimForm .tablet-durum").forEach((e, t) => {
      const b = bagliMi(t);
      e.className = "tablet-durum" + (b ? " bagli" : "");
      e.innerHTML = b ? `✓ Tablet bağlandı <button type="button" data-cikar="${t}" title="Bu tableti takımdan çıkar">Çıkar</button>`
        : d.sahip[t] ? "Bağlantı koptu" : "Tablet bekleniyor";
    });
  }
  $("dTablet").addEventListener("click", () => { sureDuraklat(); takimEkrani(); yayinla(); });

  // ---------------- düğmeler ----------------
  $("dDuraklat").addEventListener("click", () => (zm.calisiyor ? sureDuraklat() : sureBaslat()));
  $("dEkSure").addEventListener("click", ekSureVer);
  $("dBitir").addEventListener("click", () => sureBitti(true));
  $("dCevap").addEventListener("click", cevapGoster);
  $("dOnceki").addEventListener("click", () => d.soru > 0 && soruAc(d.soru - 1));
  $("dSonraki").addEventListener("click", () => {
    // sonucu açılmamış soru atlanmaz: ilk basış cevabı ve puanları açar
    if (!d.cevapAcik[d.soru] && !d.puanlandi[d.soru]) return cevapGoster();
    if (d.soru < SORULAR.length - 1) soruAc(d.soru + 1);
    else skorGoster(true);
  });
  $("dSkor").addEventListener("click", () => skorGoster(false));
  $("dSkorGeri").addEventListener("click", skordanDon);
  $("dYeniden").addEventListener("click", sifirla);
  $("dSifirla").addEventListener("click", sifirla);
  $("dSes").addEventListener("click", () => {
    d.ses = !d.ses; kaydet(); sesDugmesi();
    if (!d.ses) calar.dur(); else if (zm.calisiyor) calar.cal(true);
  });
  $("dTamEkran").addEventListener("click", tamEkran);
  $("kapakTamEkran").addEventListener("click", tamEkran);
  function sesDugmesi() { $("dSes").textContent = d.ses ? "🔊" : "🔇"; }
  function tamEkranda() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function tamEkran() {
    if (tamEkranda()) {
      try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (e) {}
    } else tamEkranaGir();
  }
  function tamEkranYazisi() {
    $("kapakTamEkran").title = tamEkranda() ? "Tam ekrandan çık (F)" : "Tam ekran (F)";
  }
  document.addEventListener("fullscreenchange", tamEkranYazisi);
  document.addEventListener("webkitfullscreenchange", tamEkranYazisi);
  function sifirla() {
    if (!confirm("Tüm puanlar, işaretler ve takım adları silinip yarışma baştan başlatılsın mı?")) return;
    const { ses, oda, sahip } = d;                       // tabletler bağlı kalır
    d = Object.assign(bos(), { ses, oda, sahip }); kaydet();
    clearTimeout(zm.sonuc);
    soruAcildi = false;
    $("ekranSoru").classList.remove("degerlendir");
    takimlariCiz();
    sureKur(AYARLAR.soruSuresi);   // tüm müzikleri de durdurur
    ekranGoster("ekranKapak");
    yayinla();
  }

  // klavye kısayolları
  document.addEventListener("keydown", (e) => {
    if (e.target.isContentEditable || e.target.tagName === "INPUT") return;
    if (e.key === "f" || e.key === "F") return tamEkran();
    const soruda = $("ekranSoru").classList.contains("aktif");
    if (!soruda) return;
    switch (e.key) {
      case " ": e.preventDefault(); zm.calisiyor ? sureDuraklat() : sureBaslat(); break;
      case "t": case "T": case "+": ekSureVer(); break;
      case "e": case "E": if (!zm.bitti) sureBitti(true); break;
      case "c": case "C": cevapGoster(); break;
      case "s": case "S": skorGoster(false); break;
      case "ArrowRight": $("dSonraki").click(); break;
      case "ArrowLeft": $("dOnceki").click(); break;
    }
  });

  sesDugmesi();
  sureKur(AYARLAR.soruSuresi);
  kaydet();          // oda kodu yenilemede aynı kalsın
  takimlariCiz();
  odayaBaglan();
})();
