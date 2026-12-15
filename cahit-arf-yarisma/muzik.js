// =============================================================
//  SÜRE MÜZİKLERİ
//  Tarayıcı tarafından anlık üretilen özgün parçalar (dosya gerekmez,
//  telif sorunu yoktur). Her soruda sıradaki parça çalar; son 10 saniyede
//  tempo artar ve kalp atışı eklenir.
// =============================================================
const Muzik = (() => {
  let ac, ana, cikis, gurultu;
  let parca = null, adim = 0, sonraki = 0, zamanlayici = 0, son10 = false;

  const mf = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function hazirla(ctx) {
    if (ac) return;
    ac = ctx;
    const komp = ac.createDynamicsCompressor();
    komp.threshold.value = -18; komp.ratio.value = 4;
    ana = ac.createGain();
    ana.gain.value = 0.55;
    ana.connect(komp).connect(ac.destination);
    gurultu = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
    const v = gurultu.getChannelData(0);
    for (let i = 0; i < v.length; i++) v[i] = Math.random() * 2 - 1;
  }

  // ---------- çalgılar ----------
  function ton(m, t, sure, { tip = "sine", ses = 0.2, atak = 0.005, filtre = 0, q = 1 } = {}) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = tip; o.frequency.value = mf(m);
    let son = o;
    if (filtre) {
      const f = ac.createBiquadFilter();
      f.type = "lowpass"; f.frequency.value = filtre; f.Q.value = q;
      o.connect(f); son = f;
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(ses, t + atak);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    son.connect(g).connect(cikis);
    o.start(t); o.stop(t + sure + 0.05);
  }
  function davul(t, ses = 0.7, ust = 140, alt = 42) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.setValueAtTime(ust, t);
    o.frequency.exponentialRampToValueAtTime(alt, t + 0.12);
    g.gain.setValueAtTime(ses, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(cikis);
    o.start(t); o.stop(t + 0.32);
  }
  function sus(t, ses = 0.08, sure = 0.04, frekans = 7000, tip = "highpass") {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = gurultu;
    f.type = tip; f.frequency.value = frekans;
    g.gain.setValueAtTime(ses, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    s.connect(f).connect(g).connect(cikis);
    s.start(t, Math.random() * 0.5); s.stop(t + sure + 0.02);
  }
  function tik(t, frekans = 1500, ses = 0.12) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.frequency.value = frekans;
    g.gain.setValueAtTime(ses, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
    o.connect(g).connect(cikis);
    o.start(t); o.stop(t + 0.05);
  }
  function akor(notalar, t, sure, ses = 0.05) {
    notalar.forEach((m) => ton(m, t, sure, { tip: "sawtooth", ses, atak: 0.25, filtre: 900 }));
  }

  // ---------- parçalar (her adım 1/16 nota) ----------
  const PARCALAR = [
    {
      ad: "Gerilim", bpm: 112, uzunluk: 64,
      cal(a, t, s) {
        const kok = [45, 41, 48, 40][Math.floor(a / 16)];
        const b = a % 16;
        if (b % 2 === 0) ton(kok - 12 + (b % 4 === 2 ? 12 : 0), t, s * 1.8, { tip: "sawtooth", ses: 0.16, filtre: 500 });
        if (b % 4 === 0) davul(t, b === 0 ? 0.8 : 0.5);
        sus(t, b % 4 === 2 ? 0.07 : 0.03);
        if (b === 4 || b === 12) ton(kok + 19, t, s * 3, { tip: "square", ses: 0.05, filtre: 2200 });
        if (b === 0) akor([kok + 12, kok + 15 + (kok === 40 ? 1 : 0), kok + 19], t, s * 16, 0.03);
      },
    },
    {
      ad: "Düşünce", bpm: 86, uzunluk: 64, kazanc: 1.4,
      cal(a, t, s) {
        const akorlar = [[50, 53, 57], [46, 50, 53], [53, 57, 60], [45, 49, 52]];
        const k = akorlar[Math.floor(a / 16)];
        const b = a % 16;
        const arp = [k[0], k[1], k[2], k[0] + 12, k[2], k[1], k[0] + 12, k[1] + 12];
        ton(arp[b % 8] + 12, t, s * 2.2, { tip: "triangle", ses: 0.11 });
        if (b === 0) { akor(k, t, s * 16, 0.035); ton(k[0] - 12, t, s * 15, { tip: "sine", ses: 0.2, atak: 0.05 }); }
        if (b % 4 === 0) tik(t, 2400, 0.04);
      },
    },
    {
      ad: "Saat", bpm: 100, uzunluk: 32, kazanc: 1.4,
      cal(a, t, s) {
        const b = a % 16;
        if (b % 4 === 0) tik(t, (a / 4) % 2 ? 900 : 1300, 0.16);
        const melodi = [64, null, 67, null, 69, 71, null, 69, 67, null, 64, null, 62, 64, null, null,
                        64, null, 67, null, 71, 74, null, 71, 69, null, 67, null, 69, null, 64, null];
        const m = melodi[a];
        if (m) ton(m, t, s * 1.6, { tip: "triangle", ses: 0.12, atak: 0.002 });
        if (b === 0) ton(a < 16 ? 40 : 36, t, s * 14, { tip: "sine", ses: 0.25, atak: 0.02 });
        if (b === 8) ton(a < 16 ? 47 : 43, t, s * 6, { tip: "sine", ses: 0.18 });
      },
    },
    {
      ad: "Merak", bpm: 128, uzunluk: 64,
      cal(a, t, s) {
        const kok = [43, 43, 39, 41][Math.floor(a / 16)];
        const b = a % 16;
        if (b % 2 === 0) ton(kok + ((b / 2) % 2 ? 12 : 0), t, s * 0.9, { tip: "square", ses: 0.12, filtre: 900, atak: 0.002 });
        if (b === 0 || b === 10) davul(t, 0.6);
        if (b === 4 || b === 12) sus(t, 0.18, 0.12, 1800, "bandpass");
        if (b % 2 === 1) sus(t, 0.025);
        const zil = { 0: 79, 6: 77, 10: 74, 14: 70 };
        if (zil[b] && Math.floor(a / 16) % 2 === 0) ton(zil[b] + (kok - 43), t, s * 3, { tip: "sine", ses: 0.08 });
      },
    },
    {
      ad: "Matematik", bpm: 120, uzunluk: 64,
      cal(a, t, s) {
        const akorlar = [[48, 51, 55], [44, 48, 51], [51, 55, 58], [46, 50, 53]];
        const k = akorlar[Math.floor(a / 16)];
        const b = a % 16;
        const dizi = [k[0], k[1], k[2], k[0] + 12, k[1] + 12, k[0] + 12, k[2], k[1]];
        const acilim = 700 + 1800 * (0.5 + 0.5 * Math.sin((a / 64) * Math.PI * 2));
        ton(dizi[b % 8] + 12, t, s * 0.9, { tip: "sawtooth", ses: 0.07, filtre: acilim, q: 6, atak: 0.003 });
        if (b % 4 === 0) davul(t, 0.65);
        if (b % 4 === 2) sus(t, 0.06, 0.05);
        if (b === 0) ton(k[0] - 12, t, s * 15, { tip: "sawtooth", ses: 0.1, filtre: 300 });
      },
    },
    {
      ad: "Dedektif", bpm: 94, uzunluk: 32, kazanc: 1.8,
      cal(a, t, s) {
        const b = a % 16;
        const yuruyen = [38, 41, 43, 44, 45, 43, 41, 40];
        if (b % 4 === 0) ton(yuruyen[a / 4], t, s * 3.2, { tip: "triangle", ses: 0.3, atak: 0.01 });
        if (b % 4 === 3) sus(t, 0.04, 0.08, 4000);
        if (b === 6 || b === 14) {
          const k = a < 16 ? [62, 65, 69] : [61, 64, 67];
          k.forEach((m) => ton(m, t, s * 1.2, { tip: "triangle", ses: 0.045, atak: 0.003 }));
        }
        if (b === 0 && a === 16) ton(74, t, s * 6, { tip: "sine", ses: 0.06 });
      },
    },
  ];

  // ---------- sonuç ekranı: kutlama (Do majör fanfar) ----------
  function bakir(m, t, sure, ses = 0.09) {          // nefesli çalgı benzeri ses
    ton(m, t, sure, { tip: "sawtooth", ses, atak: 0.03, filtre: 2400, q: 2 });
    ton(m + 12, t, sure * 0.8, { tip: "square", ses: ses * 0.25, atak: 0.03, filtre: 3000 });
  }
  function zilCarp(t, ses = 0.22) { sus(t, ses, 1.6, 5000); }

  const KUTLAMA = {
    ad: "Kutlama", bpm: 132, uzunluk: 64, kazanc: 0.8,
    cal(a, t, s) {
      const b = a % 16, olcu = Math.floor(a / 16);
      const akorlar = [[60, 64, 67], [65, 69, 72], [67, 71, 74], [60, 64, 67]];
      const k = akorlar[olcu];
      // fanfar melodisi
      const melodi = [
        { 0: 67, 3: 67, 4: 72, 8: 76, 12: 74 },
        { 0: 72, 4: 69, 6: 72, 8: 77, 12: 76 },
        { 0: 74, 4: 71, 6: 74, 8: 79, 12: 77 },
        { 0: 76, 4: 74, 6: 76, 8: 79 },
      ][olcu];
      if (melodi[b]) bakir(melodi[b], t, s * (olcu === 3 && b === 8 ? 7.5 : 3.5));
      // akor vuruşları
      if (b % 4 === 2) k.forEach((m) => ton(m, t, s * 1.4, { tip: "triangle", ses: 0.05, atak: 0.004 }));
      if (b === 0) k.forEach((m) => ton(m - 12, t, s * 14, { tip: "sawtooth", ses: 0.03, atak: 0.15, filtre: 1200 }));
      // bas
      if (b % 4 === 0) ton(k[0] - 24, t, s * 3, { tip: "triangle", ses: 0.3, atak: 0.01 });
      // davullar
      if (b % 4 === 0) davul(t, 0.6);
      if (b === 4 || b === 12) sus(t, 0.2, 0.14, 1800, "bandpass");
      if (b % 2 === 1) sus(t, 0.03);
      if (b === 0 && olcu === 0) zilCarp(t);
      if (olcu === 3 && b >= 12) davul(t, 0.25 + (b - 12) * 0.1, 220, 120); // tamtam geçişi
    },
  };

  // ---------- zamanlayıcı ----------
  function planla() {
    while (sonraki < ac.currentTime + 0.12) {
      const s = 60 / (parca.bpm * (son10 ? 1.18 : 1)) / 4;
      parca.cal(adim % parca.uzunluk, sonraki, s);
      if (son10) {
        if (adim % 4 === 0) { davul(sonraki, 0.55, 90, 40); davul(sonraki + s * 0.9, 0.35, 90, 40); }
        if (adim % 2 === 0) ton(88, sonraki, 0.05, { tip: "square", ses: 0.025, filtre: 4000 });
      }
      adim++;
      sonraki += s;
    }
  }

  // her çalış kendi kanalını kullanır; durunca kanal kısılıp kopar,
  // böylece önceden planlanmış notalar sonradan duyulmaz
  function calismaBaslat() {
    clearInterval(zamanlayici);
    if (ac.state === "suspended") ac.resume();
    cikis = ac.createGain();
    cikis.gain.value = parca.kazanc || 1;
    cikis.connect(ana);
    sonraki = ac.currentTime + 0.05;
    zamanlayici = setInterval(planla, 25);
    planla();
  }

  return {
    parcaSayisi: PARCALAR.length,
    parcaAdi: (i) => PARCALAR[i % PARCALAR.length].ad,
    baslat(ctx, i) {
      hazirla(ctx);
      this.durdur();
      parca = PARCALAR[i % PARCALAR.length];
      adim = 0;
      calismaBaslat();
    },
    kutla(ctx) {
      hazirla(ctx);
      this.durdur();
      parca = KUTLAMA;
      adim = 0;
      son10 = false;
      calismaBaslat();
    },
    devam(ctx, i) {                      // duraklatılan parçayı kaldığı yerden sürdür
      if (!parca || PARCALAR[i % PARCALAR.length] !== parca) return this.baslat(ctx, i);
      this.durdur();
      calismaBaslat();
    },
    durdur() {
      clearInterval(zamanlayici);
      zamanlayici = 0;
      if (cikis) {
        const eski = cikis, t = ac.currentTime;
        eski.gain.setValueAtTime(eski.gain.value, t);
        eski.gain.linearRampToValueAtTime(0.0001, t + 0.08);
        setTimeout(() => eski.disconnect(), 150);
        cikis = null;
      }
    },
    sifirla() { this.durdur(); parca = null; adim = 0; son10 = false; },
    sonOn(acik) { son10 = acik; },
  };
})();
