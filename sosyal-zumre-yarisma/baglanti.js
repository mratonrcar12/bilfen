// Ana ekran ile tabletler arasındaki canlı bağlantı (Supabase Realtime yayını).
// Veritabanına hiçbir şey yazılmaz; mesajlar yalnızca o an odada olan cihazlara iletilir.
// Anahtar, tarayıcıda kullanılmak üzere üretilmiş herkese açık anahtardır.
const Baglanti = (() => {
  "use strict";
  const ADRES = "wss://vsvsqeketgokdkqnvgjt.supabase.co/realtime/v1/websocket"
    + "?apikey=sb_publishable_hOT3_Ouud1KqfGIt2JnhjA_VhoeBBcA&vsn=1.0.0";

  // odaya girer; kopunca kendiliğinden yeniden bağlanır
  function ac(oda, { mesaj, durum }) {
    const konu = "realtime:sosyal-zumre-" + oda;
    let ws, no = 0, katilNo, hazir = false, kapali = false, deneme = 0, nabiz, sonGelen = 0;
    const yolla = (o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
    const ayarla = (h) => { if (h !== hazir) { hazir = h; durum && durum(h); } };

    function baglan() {
      if (kapali) return;
      const s = ws = new WebSocket(ADRES);
      sonGelen = Date.now();
      s.onopen = () => {
        katilNo = String(++no);
        yolla({ topic: konu, event: "phx_join", ref: katilNo, join_ref: katilNo,
          payload: { config: { broadcast: { ack: false, self: false }, presence: { key: "", enabled: false }, private: false } } });
      };
      s.onmessage = (e) => {
        if (s !== ws) return;
        sonGelen = Date.now();
        let m; try { m = JSON.parse(e.data); } catch { return; }
        if (m.event === "phx_reply" && m.ref === katilNo) {
          if (m.payload.status === "ok") { deneme = 0; ayarla(true); }
          else s.close();
        } else if (m.topic === konu && (m.event === "phx_error" || m.event === "phx_close")) s.close();
        else if (m.topic === konu && m.event === "broadcast") mesaj(m.payload.event, m.payload.payload || {});
      };
      s.onclose = () => { if (s === ws) yenidenDene(); };
    }
    function yenidenDene() {
      ayarla(false);
      const eski = ws; ws = null;
      try { eski && eski.close(); } catch {}
      if (!kapali) setTimeout(() => { if (!ws) baglan(); }, Math.min(5000, 400 * 2 ** deneme++));
    }
    nabiz = setInterval(() => {
      if (!ws) return;
      if (Date.now() - sonGelen > 20000) return yenidenDene();   // hat sessizce kopmuş
      yolla({ topic: "phoenix", event: "heartbeat", payload: {}, ref: String(++no) });
    }, 7000);
    // tablet uykudan uyandığında beklemeden dene
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && ws && Date.now() - sonGelen > 12000) yenidenDene();
    });
    baglan();

    return {
      gonder(tur, veri) {
        if (!hazir) return false;
        yolla({ topic: konu, event: "broadcast", ref: String(++no), join_ref: katilNo,
          payload: { type: "broadcast", event: tur, payload: veri } });
        return true;
      },
      get hazir() { return hazir; },
      kapat() { kapali = true; clearInterval(nabiz); ayarla(false); const s = ws; ws = null; if (s) s.close(); },
    };
  }
  return { ac };
})();
