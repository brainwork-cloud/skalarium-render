// "HAL SEPELE" #1: spons cuci piring. Formula: larangan (hook) -> kelihatannya aman -> masuk ke dalam -> makin parah -> skala gila
// -> solusi yang salah -> solusi murah + pertanyaan yang nyambung ke awal (loop). Teks layar dari job.json (id/en).
import { E, clamp, lerp, seg, win, seeded, el, show, pop, makeSubs, timeline, boot } from '/lib/engine.js';
import { INK, bell, kanvas, at, rr, fs, circ, oval, mata, kala, kuman, spons, piring, bumi, garis, busa } from '/lib/kartun.js';
const css = document.createElement('style'); css.textContent = `
.subs{background:none!important;font-size:66px!important;bottom:400px!important;width:900px!important;left:520px!important;line-height:1.12!important;-webkit-text-stroke:14px ${INK};paint-order:stroke fill;text-shadow:none!important}
.subs span.on{color:#ffd23d!important}
.jd{left:50px;width:980px;top:215px;text-align:center;font-family:Anton;text-transform:uppercase;font-size:158px;line-height:1.02;color:#fff;-webkit-text-stroke:24px ${INK};paint-order:stroke fill;letter-spacing:1px}
.jd .m{color:#ff4b4b}.jd .k{color:#ffd23d}.jd .s{font-size:92px;display:block}
.ang{left:0;width:1080px;top:215px;text-align:center;font-family:Anton;font-size:300px;line-height:1;color:#ffd23d;-webkit-text-stroke:30px ${INK};paint-order:stroke fill}
.ang i{display:block;font-style:normal;font-size:104px;color:#fff;-webkit-text-stroke:22px ${INK}}
.src{left:60px;top:1700px;font-weight:700;font-size:28px;color:#fff;-webkit-text-stroke:7px ${INK};paint-order:stroke fill}`;
document.head.appendChild(css);

boot(async (info, D) => {
  const g = kanvas(), T = D.teks;
  const { L, end } = timeline(info, { b1: 0.12, b2: 0.1, b3: 0.12, b4: 0.2, b5: 0.15, b6: 0.15 }, 0.05);
  const [A, B, C, F, G, M, Z] = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'].map(k => L[k]);
  const END = end + 0.15;
  const jd = (h, st) => el(h, 'jd', st || {});
  const h1 = jd(T.hook), h2 = jd(T.bersih), h3 = jd(T.dalam), h6 = jd(T.mikro), h7 = jd(T.ganti), h8 = jd(T.akhir);
  const n4 = el('', 'ang'), n5 = el(`6×<i>${T.manusia}</i>`, 'ang'), src = el(T.sumber, 'src');
  const subs = makeSubs(info.map(x => L[x.key]), { maxW: 4 });
  const R = seeded(31), K = Array.from({ length: 330 }, () => [R(), R(), R()]);
  // urutan muncul kuman: menggandakan diri dari tengah
  const pos = K.map(([a, b], i) => { const rad = Math.sqrt((i + 0.5) / 330) * 1180, th = i * 2.39996; return { x: 540 + Math.cos(th) * rad * 0.8, y: 1000 + Math.sin(th) * rad, s: 0.62 + b * 0.5 }; });
  const bT = C.t0 + C.dur * 0.42;          // saat kamera sudah di dalam pori
  const mid7 = Z.t0 + Z.dur * 0.55;

  function dapur(t, gelap = 0) {
    g.fillStyle = '#8fd8ea'; g.fillRect(0, 0, 1080, 1920);
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 7;
    for (let x = 0; x <= 1080; x += 180) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 1330); g.stroke(); }
    for (let y = 70; y < 1330; y += 180) { g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke(); }
    g.fillStyle = '#5a4a8a'; g.fillRect(0, 1290, 1080, 630); g.fillStyle = '#7c69b8'; g.fillRect(0, 1290, 1080, 64); g.fillStyle = INK; g.fillRect(0, 1282, 1080, 10); g.fillRect(0, 1352, 1080, 8);
    if (gelap) { g.fillStyle = `rgba(40,10,50,${gelap})`; g.fillRect(0, 0, 1080, 1920); }
  }
  function adeganA(t) {
    const hit = L.b1.w(T.kunci), k = E.back(seg(t, hit, hit + 0.4));
    dapur(t);
    at(g, 540, 960, 1 + 0.05 * seg(t, 0, A.t1) + 0.12 * k, Math.sin(t * 40) * 0.008 * bell(t, 0.12, 0.18), () => {
      g.translate(-540, -960);
      garis(g, 640, 1010, t, 'rgba(255,75,75,.20)');
      const l = Math.sin(t * 9) * 5;
      piring(g, 250, 960 + l, 0.86, -0.15 + Math.sin(t * 9) * 0.03);
      kala(g, 250, 1200, 0.98, t, { wajah: 'kaget', kiri: 140, kanan: 140, lirik: [0.9, -0.5] });
      spons(g, 690, 1040, 1.02 + 0.03 * Math.sin(t * 8), t, { kotor: 1, r: -0.08, wajah: () => { mata(g, 0, 0, 40, -0.8, 0, 1, -1); g.beginPath(); g.moveTo(-54, 86); g.quadraticCurveTo(0, 60, 54, 86); g.quadraticCurveTo(0, 124, -54, 86); fs(g, '#5a1030', 9); } });
      for (let i = 0; i < 4; i++) { const u = (t * 0.6 + i / 4) % 1; g.beginPath(); const x = 520 + i * 110; g.moveTo(x, 780 - u * 120); g.bezierCurveTo(x + 40, 740 - u * 120, x - 40, 700 - u * 120, x, 650 - u * 120); fs(g, null, 13, `rgba(110,170,50,${Math.sin(u * 3.14) * 0.9})`); }
      for (let i = 0; i < 6; i++) { const p = seg(t, hit + i * 0.05, hit + 0.3 + i * 0.05); if (p > 0) kuman(g, 690 + Math.cos(i * 1.05 + 0.4) * 300 * E.back(p), 1030 + Math.sin(i * 1.05 + 0.4) * 230 * E.back(p), 0.62 * p, t, i); }
    });
  }
  function adeganB(t) {
    const u = t - B.t0, r = seg(t, B.t0 + B.dur * 0.62, B.t0 + B.dur * 0.62 + 0.25);
    dapur(t); garis(g, 560, 1000, t, 'rgba(255,255,255,.28)');
    const x = 610 + Math.sin(u * 9) * 60 * (1 - r);
    spons(g, x, 1030, 1.12, t, { kotor: 0.25 + r * 0.6, r: Math.sin(u * 9) * 0.06 * (1 - r) });
    for (let i = 0; i < 44; i++) { const [a, b, c] = K[i], v = (u * (0.35 + c * 0.4) + a) % 1; busa(g, x - 330 + b * 660 + Math.sin(u * 3 + i) * 14, 1200 - v * 520 * (0.4 + a), (16 + c * 42) * Math.min(1, u * 5), (1 - v) * (1 - r * 0.75)); }
    for (let i = 0; i < 5; i++) { const a = 1 - r, q = Math.abs(Math.sin(u * 5 + i * 1.3)) * a; at(g, 330 + i * 140, 800 + (i % 2) * 70, q, u, () => { g.beginPath(); for (let k = 0; k < 8; k++) { const d = k % 2 ? 14 : 52, th = k * Math.PI / 4; g.lineTo(Math.cos(th) * d, Math.sin(th) * d); } g.closePath(); fs(g, '#fff', 7); }); }
    kala(g, 200, 1210, 0.98, t, { wajah: r > 0.5 ? 'kaget' : 'yakin', kanan: 150, kiri: 30, lirik: [0.9, -0.2] });
  }
  function gua(t, z) { // dinding pori: cincin organik berlapis yang mendekat
    const gr = g.createRadialGradient(540, 960, 60, 540, 960, 1250); gr.addColorStop(0, '#ffb347'); gr.addColorStop(0.35, '#c9621f'); gr.addColorStop(1, '#4a1838'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
    const N = 7;
    for (let i = 0; i < N; i++) {
      const f = ((i + z) % N + N) % N / N, s = Math.pow(f, 1.7) * 3.1 + 0.12, idx = Math.floor((i + z) / N) * N - i;
      const c = [lerp(245, 122, f), lerp(170, 50, f), lerp(62, 48, f)].map(Math.round);
      if (f < 0.03) continue;
      g.save(); g.translate(540, 960); g.rotate(i * 1.3 + t * 0.03); g.beginPath(); g.rect(-3000, -3000, 6000, 6000);
      const P = 44; for (let k = P; k >= 0; k--) { const th = k / P * 6.2832, rad = s * (330 + 58 * Math.sin(th * 3 + i * 2) + 34 * Math.sin(th * 7 + i * 5)); g[k === P ? 'moveTo' : 'lineTo'](Math.cos(th) * rad, Math.sin(th) * rad * 1.35); } g.closePath();
      g.globalAlpha = Math.min(1, f * 6); g.fillStyle = `rgb(${c})`; g.fill('evenodd'); g.lineWidth = 7 + 12 * s; g.strokeStyle = '#3a1230'; g.stroke(); g.lineWidth = 4 * s; g.strokeStyle = 'rgba(255,230,160,.45)'; g.stroke(); g.restore();
    }
  }
  const URUT = [...Array(7).keys()];
  function adeganC(t) {
    const u = seg(t, C.t0, bT), z = E.i(u);
    if (u < 1) {
      dapur(t, u * 0.4);
      // kaca pembesar lalu menukik ke satu pori
      at(g, lerp(560, 540, z), lerp(1030, 960, z), 1.12 + z * 26, z * 0.5, () => spons(g, -30 * z, -20 * z, 1, t, { kotor: 0.85 }));
      const m = E.back(seg(u, 0, 0.28)) * (1 + z * 5);
      at(g, 560, 1000, m, -0.1, () => { g.beginPath(); g.moveTo(170, 170); g.lineTo(330, 330); fs(g, null, 66); g.beginPath(); g.moveTo(180, 180); g.lineTo(326, 326); fs(g, null, 42, '#ff4b4b'); circ(g, 0, 0, 230); fs(g, 'rgba(200,240,255,.22)', 44); circ(g, 0, 0, 230); fs(g, null, 24, '#fff'); });
    }
    const a = seg(u, 0.8, 1);
    if (a > 0) {
      g.save(); g.globalAlpha = a; gua(t, (t - bT) * 1.5 + 2);
      for (let i = 0; i < 9; i++) { const [p, q, r] = K[i + 60], y = 480 + q * 900 + Math.sin(t * 1.3 + i) * 26, x = 120 + p * 840; at(g, x, y, (0.7 + r * 0.6) * E.back(seg(t, bT + i * 0.06, bT + 0.35 + i * 0.06)), t * 0.5 + i, () => { if (i % 3 === 0) { rr(g, -46, -22, 92, 44, 22); fs(g, '#fff6dd', 8); } else if (i % 3 === 1) { g.beginPath(); g.moveTo(0, -56); g.bezierCurveTo(60, 10, 40, 56, 0, 56); g.bezierCurveTo(-40, 56, -60, 10, 0, -56); fs(g, '#7fd6ff', 8); } else { g.beginPath(); g.moveTo(-44, 24); g.lineTo(-10, -40); g.lineTo(48, -8); g.lineTo(22, 42); g.closePath(); fs(g, '#4fae49', 8); } }); }
      for (let i = 0; i < 7; i++) { const s = E.back(seg(t, bT + 0.7 + i * 0.16, bT + 1.05 + i * 0.16)); if (s > 0) kuman(g, 180 + (i * 311) % 760, 640 + (i * 197) % 620, 0.95 * s, t, i); }
      g.restore();
    }
  }
  function adeganF(t) {
    const u = seg(t, F.t0 - 0.05, F.t1 - 0.4), n = Math.round(3 * Math.pow(110, E.sine(u)));
    gua(t, 2 + (t - bT) * 1.5);
    const zoom = lerp(1.7, 0.95, E.io(u)), gc = Math.sin(t * 50) * 9 * bell(t, F.t1 - 0.6, 0.35);
    at(g, 540 + gc, 960, zoom, 0, () => { g.translate(-540, -960); for (let i = Math.min(n, 330) - 1; i >= 0; i--) { const p = pos[i], born = Math.log(Math.max(i, 3) / 3) / Math.log(110), s = clamp((E.sine(u) - born) * 14 + 0.15); if (p.y < -60 || p.y > 2000) continue; kuman(g, p.x + Math.sin(t * 3 + i) * 8, p.y, p.s * E.back(s), t, i, { wajah: i < 170 }); } });
    const v = g.createLinearGradient(0, 0, 0, 800); v.addColorStop(0, 'rgba(30,8,45,.85)'); v.addColorStop(1, 'rgba(30,8,45,0)'); g.fillStyle = v; g.fillRect(0, 0, 1080, 800);
    n4.innerHTML = `${Math.max(1, Math.round(54 * Math.pow(u, 1.6)))}<i>${T.miliar}</i>`;
  }
  function kubus(x, y, s, t) {
    at(g, x, y, s, 0, () => { g.beginPath(); g.moveTo(-90, -60); g.lineTo(-40, -110); g.lineTo(140, -110); g.lineTo(90, -60); g.closePath(); fs(g, '#ffe58a', 10); g.beginPath(); g.moveTo(90, -60); g.lineTo(140, -110); g.lineTo(140, 70); g.lineTo(90, 120); g.closePath(); fs(g, '#b98a22', 10); g.beginPath(); g.rect(-90, -60, 180, 180); fs(g, '#e2b23a', 10);
      for (const [a, b, r] of [[-50, -22, 15], [30, -30, 20], [60, 30, 13], [-60, 88, 13], [50, 92, 17]]) { oval(g, a, b, r, r * 0.75); fs(g, '#8f7426', 5); } rr(g, -88, -232, 226, 84, 20); fs(g, '#fff', 9); g.fillStyle = INK; g.font = '58px Anton'; g.textAlign = 'center'; g.fillText('1 cm³', 25, -168); mata(g, 0, 26, 24, -0.6, 0, 1, -1); g.beginPath(); g.moveTo(-26, 74); g.quadraticCurveTo(0, 96, 30, 68); fs(g, null, 9); });
  }
  function adeganG(t) { // timbangan: 6 Bumi vs 1 kubus kecil
    const u = t - G.t0; g.fillStyle = '#2a2f7a'; g.fillRect(0, 0, 1080, 1920); garis(g, 540, 1000, t, 'rgba(120,130,255,.20)');
    for (let i = 0; i < 40; i++) { const [a, b, c] = K[i + 100]; circ(g, a * 1080, b * 1900, 3 + c * 5); fs(g, `rgba(255,255,255,${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))})`, 0); }
    const land = i => 0.25 + i * 0.27, jt = land(6) + 0.35, k = E.back(seg(u, jt, jt + 0.35));
    const nb = [0, 1, 2, 3, 4, 5].filter(i => u > land(i) + 0.2).length;
    const th = lerp(-0.035 * nb, 0.13, k) + Math.sin(u * 22) * 0.03 * bell(u, jt + 0.4, 0.3);
    g.beginPath(); g.moveTo(540, 985); g.lineTo(430, 1290); g.lineTo(650, 1290); g.closePath(); fs(g, '#8f7bff', 12); g.fillStyle = '#171a4a'; g.fillRect(0, 1290, 1080, 700); g.fillStyle = INK; g.fillRect(0, 1284, 1080, 12);
    at(g, 540, 985, 1, th, () => {
      rr(g, -480, -22, 960, 44, 22); fs(g, '#ffc83d', 12);
      [[-3, 0], [-1, 0], [1, 0], [-2, 1], [0, 1], [-1, 2]].forEach(([a, b], i) => { const p = seg(u, land(i), land(i) + 0.22); if (p > 0) bumi(g, -262 + a * 66, -90 - b * 114 - (1 - E.i(p)) * 900, 63, t + i); });
      const p = seg(u, jt - 0.1, jt + 0.12); if (p > 0) kubus(330, -98 - (1 - E.i(p)) * 900 - 45, 0.86, t);
    });
    kala(g, 880, 1225 + 0, 0.0001, t);
  }
  function adeganM(t) {
    const u = t - M.t0, dg = M.dur * 0.36; g.fillStyle = '#ff9a5c'; g.fillRect(0, 0, 1080, 1920); garis(g, 540, 1000, t, 'rgba(255,235,150,.35)'); g.fillStyle = '#7a3b6b'; g.fillRect(0, 1290, 1080, 700); g.fillStyle = INK; g.fillRect(0, 1284, 1080, 12);
    const buka = E.io(seg(u, dg, dg + 0.35)), gt = u < dg ? Math.sin(u * 60) * 5 : 0;
    g.save(); g.translate(gt, 0);
    rr(g, 110, 760, 860, 520, 40); fs(g, '#e8ecf7', 14); rr(g, 160, 810, 590, 420, 26); fs(g, u < dg ? '#ffd76a' : '#4a3a6a', 11);
    g.save(); rr(g, 166, 816, 578, 408, 22); g.clip();
    if (u < dg) { for (let i = 0; i < 4; i++) { g.beginPath(); for (let x = 160; x <= 760; x += 12) g.lineTo(x, 870 + i * 95 + Math.sin(x * 0.04 + u * 18 + i) * 16); fs(g, null, 12, 'rgba(255,110,40,.6)'); } }
    spons(g, 455, 1090, 0.62, t, { kotor: 0.9, r: Math.sin(u * 5) * 0.05 }); g.restore();
    rr(g, 790, 810, 140, 74, 14); fs(g, '#1c2b2b', 8); g.fillStyle = '#6dff9a'; g.font = '56px Anton'; g.textAlign = 'center'; g.fillText(u < dg ? '0:0' + Math.max(1, 3 - Math.floor(u / dg * 3)) : '0:00', 860, 868); circ(g, 860, 980, 42); fs(g, '#b9c1da', 9); circ(g, 860, 1110, 42); fs(g, '#b9c1da', 9);
    g.restore();
    if (buka > 0) {
      for (let i = 0; i < 8; i++) { const v = seg(u, dg + 0.2 + i * 0.05, dg + 1.3 + i * 0.05); if (v > 0 && v < 1) { g.globalAlpha = 1 - v; kuman(g, 455 + Math.cos(i * 0.9) * 420 * v, 1050 + Math.sin(i * 0.9) * 380 * v, 0.6 * (1 - v * 0.5), t, i + 1, { warna: '#cfd3de' }); g.globalAlpha = 1; } }
      const s = E.back(seg(u, dg + 0.7, dg + 1.15)), b = 1 + 0.28 * seg(u, dg + 1.15, M.dur);
      kuman(g, 540, lerp(1050, 985, s), 3.1 * s * b, t, 3, { warna: '#7ed957', mahkota: true, marah: true });
      for (let i = 0; i < 7; i++) { const q = E.back(seg(u, dg + 1.3 + i * 0.09, dg + 1.6 + i * 0.09)); if (q > 0) kuman(g, 130 + i * 137, 1290 - (i % 2) * 40 + 20, 0.85 * q, t, 3, { warna: '#7ed957', marah: true }); }
    }
  }
  function adeganZ(t) {
    const u = t - Z.t0, m = mid7 - Z.t0; dapur(t); garis(g, 540, 1000, t, 'rgba(255,255,255,.3)');
    if (t < mid7) {
      const j = E.i(seg(u, 0.1, 0.6)); // spons lama masuk tong
      g.beginPath(); g.moveTo(95, 1010); g.lineTo(405, 1010); g.lineTo(372, 1300); g.lineTo(128, 1300); g.closePath(); 
      if (j < 1) spons(g, lerp(640, 250, j), lerp(850, 1080, j) - Math.sin(j * 3.14) * 220, 0.72 * (1 - j * 0.35), t, { kotor: 1, r: -j * 2.4 });
      g.beginPath(); g.moveTo(95, 1010); g.lineTo(405, 1010); g.lineTo(372, 1300); g.lineTo(128, 1300); g.closePath(); fs(g, '#6f7fa8', 12); rr(g, 74, 975, 352, 54, 20); fs(g, '#93a3cc', 12);
      const d = seg(u, 0.55, 0.85), sq = 1 + 0.18 * bell(u, 0.9, 0.09);
      if (d > 0) at(g, 730, 1130 - (1 - E.i(d)) * 1100, [sq, 2 - sq], 0, () => spons(g, 0, 0, 0.9, t, { kotor: 0, wajah: () => { mata(g, 0, 0, 38, 0, 0, 1); g.beginPath(); g.moveTo(-40, 66); g.quadraticCurveTo(0, 116, 40, 66); g.closePath(); fs(g, '#ff6b7d', 8); } }));
      const k = E.back(seg(u, 1.0, 1.35)); at(g, 700, 800, k, 0.05, () => { rr(g, -130, -110, 260, 230, 26); fs(g, '#fff', 11); rr(g, -130, -110, 260, 70, 26); fs(g, '#ff4b4b', 11); g.fillStyle = INK; g.font = '118px Anton'; g.textAlign = 'center'; g.fillText('7', 0, 92); g.fillStyle = '#fff'; g.font = '46px Anton'; g.fillText(T.hari, 0, -58); });
    } else { // kembali ke gambar awal supaya mulus berulang
      const hit = 99; const q = E.o5(seg(t, mid7, mid7 + 0.3));
      at(g, 540, 960, lerp(1.25, 1, q), 0, () => { g.translate(-540, -960); garis(g, 640, 1010, t, 'rgba(255,75,75,.20)'); const l = Math.sin(t * 9) * 5; piring(g, 250, 960 + l, 0.86, -0.15); kala(g, 250, 1200, 0.98, t, { wajah: 'jijik', kiri: 140, kanan: 140, lirik: [0.9, -0.3] });
        spons(g, 690, 1040, 1.02 + 0.03 * Math.sin(t * 8), t, { kotor: 1, r: -0.08, wajah: () => { mata(g, 0, 0, 40, -0.8, 0, 1, -1); g.beginPath(); g.moveTo(-54, 86); g.quadraticCurveTo(0, 60, 54, 86); g.quadraticCurveTo(0, 124, -54, 86); fs(g, '#5a1030', 9); } }); });
    }
  }
  const S = [[0, B.t0, adeganA], [B.t0, C.t0, adeganB], [C.t0, F.t0 - 0.05, adeganC], [F.t0 - 0.05, G.t0, adeganF], [G.t0, M.t0, adeganG], [M.t0, Z.t0, adeganM], [Z.t0, END + 1, adeganZ]];
  const dg = M.t0 + M.dur * 0.36, jt = G.t0 + 0.25 + 6 * 0.27 + 0.35;
  const cues = [{ t: 0, k: 'music', v: 1 }, { t: 0, k: 'stamp', v: 0.9 }, { t: L.b1.w(T.kunci), k: 'hit', v: 0.8 }, { t: B.t0, k: 'swish' }, { t: B.t0 + 0.3, k: 'shimmer', v: 0.8 }, { t: B.t0 + B.dur * 0.62, k: 'thud', v: 0.8 }, { t: C.t0 + 0.1, k: 'pop' }, { t: bT - 0.5, k: 'whoosh', v: 1.2 }, { t: bT + 0.7, k: 'pop' }, { t: bT + 1.0, k: 'pop' }, { t: F.t0, k: 'rise', v: 1.2 }, { t: F.t1 - 0.7, k: 'boom', v: 1 }, ...[0, 1, 2, 3, 4, 5].map(i => ({ t: G.t0 + 0.45 + i * 0.27, k: 'thud', v: 0.5 })), { t: jt, k: 'boom', v: 0.9 }, { t: M.t0, k: 'swish' }, { t: dg, k: 'ding' }, { t: dg + 0.75, k: 'hit', v: 0.9 }, { t: Z.t0 + 0.1, k: 'whoosh' }, { t: Z.t0 + 0.6, k: 'thud', v: 0.6 }, { t: Z.t0 + 0.85, k: 'pop' }, { t: Z.t0 + 1.05, k: 'ding', v: 0.7 }, { t: mid7, k: 'stamp', v: 0.8 }];
  const dr = (d, t, a, b) => { const i = E.back(seg(t, a, a + 0.2)), o = t < b ? 1 : 0; show(d, t < a ? 0 : o, `scale(${lerp(1.35, 1, i).toFixed(3)}) rotate(${(-1.5 + (1 - i) * 3).toFixed(2)}deg)`); };
  return {
    duration: END, cues, scenes: S.map(([a, b]) => ({ a, b: Math.min(b, END) })),
    marks: { lines: info.map(x => [x.key, L[x.key].t0]), cover: 0.6, beds: [] },
    render(t) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, 1080, 1920);
      (S.find(s => t >= s[0] && t < s[1]) || S[S.length - 1])[2](t);
      dr(h1, t, -1, B.t0); dr(h2, t, B.t0, C.t0); dr(h3, t, bT, F.t0 - 0.05); dr(n4, t, F.t0 - 0.05, G.t0); dr(n5, t, jt, M.t0); dr(h6, t, dg + 0.8, Z.t0); dr(h7, t, Z.t0 + 0.9, mid7); dr(h8, t, mid7, END + 1);
      show(src, (t > F.t0 && t < G.t0) || (t > dg && t < Z.t0) ? 0.95 : 0);
      subs.update(t);
    },
  };
});
