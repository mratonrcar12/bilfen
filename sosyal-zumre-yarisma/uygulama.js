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
    const yeni = d.soru === 0 && !Object.keys(d.isaret).length && !Object.keys(d.cevapAcik).length;
    if (yeni) takimEkrani();
    else sorulaGec();
  }
  function sorulaGec() {
    ekranGoster("ekranSoru");
    soruAc(Math.min(d.soru, SORULAR.length - 1));
  }

  // ---------------- grup isimleri ekranı ----------------
  function takimEkrani() {
    $("takimForm").innerHTML = AYARLAR.takimlar.map((varsayilan, t) => `
      <label class="takim-satir">
        ${AYARLAR.takimGorselleri[t] ? `<img src="${AYARLAR.takimGorselleri[t]}" alt="">` : ""}
        <input type="text" maxlength="28" placeholder="${kacis(varsayilan)}" value="${kacis(d.takimlar[t])}">
      </label>`).join("");
    ekranGoster("ekranTakim");
    setTimeout(() => $("dTakimBasla").focus(), 50);
  }
  function takimlariKaydet() {
    $("takimForm").querySelectorAll("input").forEach((inp, t) => {
      d.takimlar[t] = inp.value.trim() || AYARLAR.takimlar[t];
    });
    kaydet();
  }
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
  }
  function sureDuraklat() {
    if (!zm.calisiyor) return;
    zm.kalan = Math.max(0, zm.bitis - performance.now());
    zm.calisiyor = false;
    cancelAnimationFrame(zm.raf);
    calar.dur();
    sureCiz();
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
    $("ekranSoru").classList.add("degerlendir");
  }
  function ekSureVer() {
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
    if (zm.bitti) sureBaslat();   // süre bitmişse ek süreyle yeniden başlar
    sureCiz();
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
    d.cevapAcik[i] = !d.cevapAcik[i];
    kaydet();
    cevabiCiz();
    cevapDugmesi();
    if (d.cevapAcik[i] && !zm.bitti) sureBitti(false);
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

  function takimlariCiz() {
    const p = puanlar();
    const a = d.isaret[d.soru] || [];
    $("takimKartlari").innerHTML = d.takimlar.map((ad, t) => `
      <div class="takim ${a[t] === "d" ? "dogru" : a[t] === "y" ? "yanlis" : ""}">
        <div class="takim-ust">
          <span class="takim-ad" contenteditable="true" spellcheck="false" data-t="${t}" title="Adı değiştirmek için tıklayın">${kacis(ad)}</span>
          <span class="takim-puan">${p[t].puan} p</span>
        </div>
        <div class="takim-dugmeler">
          <button class="d ${a[t] === "d" ? "secili" : ""}" data-t="${t}" data-v="d">✓ Doğru</button>
          <button class="y ${a[t] === "y" ? "secili" : ""}" data-t="${t}" data-v="y">✗ Yanlış</button>
        </div>
      </div>`).join("");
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
  });
  $("takimKartlari").addEventListener("keydown", (e) => {
    if (e.target.classList.contains("takim-ad") && e.key === "Enter") { e.preventDefault(); e.target.blur(); }
  });
  $("takimKartlari").addEventListener("focusout", (e) => {
    if (!e.target.classList.contains("takim-ad")) return;
    const t = +e.target.dataset.t;
    d.takimlar[t] = e.target.textContent.trim() || AYARLAR.takimlar[t];
    kaydet();
    takimlariCiz();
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
    ekranGoster("ekranSkor");
    if (final && d.ses) { sesKilidiAc(); if (ac) Muzik.kutla(ac); }
  }
  function skordanDon() {
    Muzik.durdur();
    ekranGoster("ekranSoru");
    if (!zm.bitti && zm.kalan > 0) sureBaslat();
  }

  // ---------------- düğmeler ----------------
  $("dDuraklat").addEventListener("click", () => (zm.calisiyor ? sureDuraklat() : sureBaslat()));
  $("dEkSure").addEventListener("click", ekSureVer);
  $("dBitir").addEventListener("click", () => sureBitti(true));
  $("dCevap").addEventListener("click", cevapGoster);
  $("dOnceki").addEventListener("click", () => d.soru > 0 && soruAc(d.soru - 1));
  $("dSonraki").addEventListener("click", () => {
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
    const ses = d.ses;
    d = bos(); d.ses = ses; kaydet();
    takimlariCiz();
    sureKur(AYARLAR.soruSuresi);   // tüm müzikleri de durdurur
    ekranGoster("ekranKapak");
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
  takimlariCiz();
})();
