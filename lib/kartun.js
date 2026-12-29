// Pustaka kartun 2D Skalarium (29 Des 2026): benda dan tokoh datar bergaris tebal untuk format "HAL SEPELE".
import { E, clamp, lerp, seg, seeded } from '/lib/engine.js';
export const INK = '#1b1330';
export const bell = (t, c, w) => Math.exp(-(((t - c) / w) ** 2));
export function kanvas() {
  document.getElementById('gl').style.display = 'none';
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
  Object.assign(c.style, { position: 'absolute', left: 0, top: 0 });
  document.getElementById('wrap').insertBefore(c, document.getElementById('ov'));
  return c.getContext('2d');
}
export function at(g, x, y, s, r, fn) { g.save(); g.translate(x, y); g.rotate(r); Array.isArray(s) ? g.scale(s[0], s[1]) : g.scale(s, s); fn(); g.restore(); }
export function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
export function fs(g, fill, lw = 9, ink = INK) { if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = ink; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); } }
export const circ = (g, x, y, r) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); };
export const oval = (g, x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, 7); };

// mata kartun: lirik dx,dy; buka 0..1; alis: -1 marah, 1 cemas
export function mata(g, x, y, r, dx, dy, buka = 1, alis = 0) {
  for (const s of [-1, 1]) {
    oval(g, x + s * r * 1.08, y, r, r * Math.max(0.06, buka)); fs(g, '#fff', r * 0.16);
    if (buka > 0.3) { circ(g, x + s * r * 1.08 + dx * r * 0.45, y + dy * r * 0.45, r * 0.46); fs(g, INK, 0); circ(g, x + s * r * 1.08 + dx * r * 0.45 - r * 0.15, y + dy * r * 0.45 - r * 0.17, r * 0.14); fs(g, '#fff', 0); }
    if (alis) { g.beginPath(); g.moveTo(x + s * r * 0.35, y - r * (1.25 - 0.3 * -alis * -1)); g.lineTo(x + s * r * 1.9, y - r * (1.35 + 0.35 * -alis)); fs(g, null, r * 0.3); }
  }
}
// Kala: cincin kuning. wajah: senyum | kaget | jijik | yakin. tangan kiri/kanan dalam derajat (0 = turun, 90 = datar, 150 = naik)
export function kala(g, x, y, s, t, { wajah = 'senyum', kiri = 20, kanan = 20, lirik = [0, 0], r = 0 } = {}) {
  const nap = Math.sin(t * 5) * 0.012;
  at(g, x, y, s, r, () => {
    oval(g, 0, 172, 100, 16); fs(g, 'rgba(20,10,40,.25)', 0);
    for (const k of [-1, 1]) { g.beginPath(); g.moveTo(k * 40, 90); g.lineTo(k * 42, 160); g.lineTo(k * 64, 162); fs(g, null, 22); g.beginPath(); g.moveTo(k * 40, 90); g.lineTo(k * 42, 158); fs(g, null, 10, '#e0a51a'); }
    for (const [k, d] of [[-1, kiri], [1, kanan]]) {
      const a = d * Math.PI / 180, x0 = k * 92, y0 = 20, x1 = x0 + k * Math.sin(a) * 92, y1 = y0 + Math.cos(a) * 92;
      const mx = (x0 + x1) / 2 + k * 18, my = (y0 + y1) / 2 + 10;
      g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); fs(g, null, 27); g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); fs(g, null, 13, '#ffc83d');
      circ(g, x1, y1, 19); fs(g, '#ffc83d', 8);
    }
    g.save(); g.scale(1 - nap, 1 + nap);
    circ(g, 0, 0, 116); fs(g, '#ffc83d', 10); g.beginPath(); g.arc(0, 0, 100, 3.5, 4.6); fs(g, null, 9, '#fff0b8');
    circ(g, 0, 2, 82); fs(g, '#16204a', 8);
    const kedip = Math.sin(t * 1.7) > 0.985 ? 0.1 : 1;
    if (wajah === 'kaget') { mata(g, 0, -14, 27, lirik[0], lirik[1], 1.12); oval(g, 0, 40, 15, 20); fs(g, '#ff6b7d', 6, '#fff'); }
    else if (wajah === 'jijik') { mata(g, 0, -12, 24, lirik[0], lirik[1], 0.62, 1); g.beginPath(); g.moveTo(-28, 42); g.quadraticCurveTo(-14, 24, 0, 40); g.quadraticCurveTo(14, 54, 28, 36); fs(g, null, 8, '#fff'); oval(g, 12, 52, 11, 15); fs(g, '#7ed957', 5, '#fff'); }
    else if (wajah === 'yakin') { mata(g, 0, -12, 24, lirik[0], lirik[1], 0.7); g.beginPath(); g.moveTo(-26, 32); g.quadraticCurveTo(6, 58, 32, 24); fs(g, null, 9, '#fff'); }
    else { mata(g, 0, -12, 25, lirik[0], lirik[1], kedip); g.beginPath(); g.moveTo(-26, 30); g.quadraticCurveTo(0, 62, 26, 30); g.closePath(); fs(g, '#ff6b7d', 6, '#fff'); }
    g.restore();
  });
}
const RB = seeded(77), BIN = Array.from({ length: 60 }, () => [RB(), RB(), RB()]);
// kuman: jenis 0 batang, 1 bulat, 2 berduri
export function kuman(g, x, y, s, t, i = 0, { warna, wajah = true, mahkota = false, marah = false } = {}) {
  const b = BIN[i % 60], W = warna || ['#7ed957', '#ff6bab', '#8f7bff', '#ff9a3d', '#39d0c8'][i % 5], j = i % 3;
  at(g, x, y, s, Math.sin(t * 3 + i * 1.7) * 0.18 + (j === 0 ? b[0] * 2 - 1 : 0), () => {
    const q = 1 + Math.sin(t * 7 + i) * 0.05; g.scale(q, 2 - q);
    g.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283 + 0.3, w = Math.sin(t * 9 + k + i) * 0.2, rx = j === 0 ? 74 : 54; g.moveTo(Math.cos(a) * rx * 0.85, Math.sin(a) * 44); g.lineTo(Math.cos(a + w) * (rx + 30), Math.sin(a + w) * 76); } fs(g, null, 9);
    if (j === 0) { rr(g, -78, -48, 156, 96, 48); } else circ(g, 0, 0, 58);
    fs(g, W, 9);
    g.beginPath(); g.ellipse(-22, -26, 22, 9, -0.4, 0, 7); fs(g, 'rgba(255,255,255,.45)', 0);
    if (wajah) { mata(g, 0, -8, 15, Math.sin(t + i), 0.2, 1, marah ? -1 : 0); g.beginPath(); g.moveTo(-18, 18); g.quadraticCurveTo(0, 38, 18, 18); g.closePath(); fs(g, '#5a1030', 5); }
    if (mahkota) { g.beginPath(); g.moveTo(-44, -50); g.lineTo(-52, -104); g.lineTo(-22, -78); g.lineTo(0, -116); g.lineTo(22, -78); g.lineTo(52, -104); g.lineTo(44, -50); g.closePath(); fs(g, '#ffc83d', 8); }
  });
}
const RP = seeded(5), PORI = Array.from({ length: 34 }, () => [RP() * 2 - 1, RP() * 2 - 1, 0.35 + RP() * 0.65]);
// spons cuci piring; kotor 0..1
export function spons(g, x, y, s, t, { kotor = 1, r = 0, wajah = null } = {}) {
  const mix = (a, b, k) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); return 'rgb(' + [16, 8, 0].map(o => Math.round(lerp((A >> o) & 255, (B >> o) & 255, k))).join() + ')'; };
  const K = mix('#ffd84d', '#c9a63a', kotor), K2 = mix('#e8b52c', '#8f7426', kotor), H = mix('#3ecf7a', '#4a7d3c', kotor);
  at(g, x, y, s, r, () => {
    rr(g, -255, -150, 510, 300, 46); fs(g, K, 12);
    g.save(); rr(g, -249, -144, 498, 288, 42); g.clip();
    g.fillStyle = 'rgba(120,70,0,.18)'; g.fillRect(-255, 60, 510, 90);
    for (const p of PORI) { oval(g, p[0] * 232, p[1] * 118 + 24, 25 * p[2], 18 * p[2]); fs(g, K2, 5); }
    if (kotor > 0.2) for (let i = 0; i < 9; i++) { const p = PORI[i + 9]; oval(g, p[1] * 220, p[0] * 100 + 20, 46 * p[2] * kotor, 26 * p[2] * kotor, p[0]); fs(g, `rgba(92,110,40,${0.5 * kotor})`, 0); }
    g.restore();
    rr(g, -262, -196, 524, 92, 34); fs(g, H, 12);
    g.beginPath(); for (let i = 0; i < 13; i++) { const X = -232 + i * 38; g.moveTo(X, -172); g.lineTo(X + 18, -130); } fs(g, null, 5, 'rgba(10,40,20,.35)');
    if (wajah) wajah();
  });
}
export function piring(g, x, y, s, r = 0) { at(g, x, y, s, r, () => { circ(g, 0, 0, 190); fs(g, '#fdfdff', 11); circ(g, 0, 0, 126); fs(g, '#e9eefb', 6, '#b9c4e2'); oval(g, -30, 20, 58, 34, 0.5); fs(g, '#d9743a', 0); oval(g, 44, -20, 34, 20, -0.4); fs(g, '#e69a4c', 0); }); }
export function bumi(g, x, y, r, t, muka = true) {
  g.save(); g.translate(x, y); circ(g, 0, 0, r); fs(g, '#3fa9f5', r * 0.09); circ(g, 0, 0, r * 0.955); g.clip(); g.fillStyle = '#57c84d';
  const o = (t * r * 0.35) % (r * 4);
  for (let k = -1; k < 2; k++) for (const [a, b, w, h, q] of [[-0.7, -0.4, 0.5, 0.42, 0.4], [-0.45, 0.45, 0.28, 0.46, 0.2], [0.7, -0.3, 0.62, 0.5, -0.3], [0.8, 0.4, 0.3, 0.4, 0], [1.7, 0.45, 0.36, 0.22, 0.2], [2.1, -0.4, 0.6, 0.4, 0]]) { oval(g, a * r + k * r * 4 + o - r, b * r, w * r, h * r, q); g.fill(); }
  g.beginPath(); g.arc(-r * 0.1, -r * 0.1, r * 1.15, 0.2, 1.9); g.lineWidth = r * 0.4; g.strokeStyle = 'rgba(10,20,80,.22)'; g.stroke(); g.restore();
  if (muka) { mata(g, x, y - r * 0.05, r * 0.2, 0.4, 0.2, 1); g.beginPath(); g.moveTo(x - r * 0.16, y + r * 0.38); g.quadraticCurveTo(x, y + r * 0.24, x + r * 0.16, y + r * 0.38); fs(g, null, r * 0.06); }
}
export function garis(g, x, y, t, warna, n = 18) { g.save(); g.translate(x, y); g.rotate(t * 0.12); g.fillStyle = warna; for (let i = 0; i < n; i++) { g.rotate(6.2832 / n); g.beginPath(); g.moveTo(0, 0); g.lineTo(-150, 2300); g.lineTo(150, 2300); g.fill(); } g.restore(); }
export function busa(g, x, y, r, a = 1) { circ(g, x, y, r); fs(g, `rgba(255,255,255,${0.75 * a})`, r * 0.12, `rgba(120,170,230,${a})`); circ(g, x - r * 0.35, y - r * 0.35, r * 0.2); fs(g, `rgba(255,255,255,${a})`, 0); }
// ---- benda tambahan (29 Des)
export function panah(g, x0, y0, x1, y1, w, warna) { const a = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0); at(g, x0, y0, 1, a, () => { const h = w * 1.9; g.beginPath(); g.moveTo(0, -w / 2); g.lineTo(d - h, -w / 2); g.lineTo(d - h, -w * 1.15); g.lineTo(d, 0); g.lineTo(d - h, w * 1.15); g.lineTo(d - h, w / 2); g.lineTo(0, w / 2); g.closePath(); fs(g, warna, 10); }); }
export function silang(g, x, y, s) { at(g, x, y, s, 0, () => { for (const [w, c] of [[74, INK], [46, '#ff4b4b']]) { g.beginPath(); g.moveTo(-80, -80); g.lineTo(80, 80); g.moveTo(80, -80); g.lineTo(-80, 80); fs(g, null, w, c); } }); }
export function centang(g, x, y, s) { at(g, x, y, s, 0, () => { for (const [w, c] of [[74, INK], [46, '#4fd36b']]) { g.beginPath(); g.moveTo(-80, 0); g.lineTo(-20, 60); g.lineTo(90, -70); fs(g, null, w, c); } }); }
export function teks(g, s, x, y, px, warna = '#fff', lw = 0) { g.font = `${px}px Anton`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.strokeText(s, x, y); } g.fillStyle = warna; g.fillText(s, x, y); g.textBaseline = 'alphabetic'; }
export function wajahJahat(g, x, y, s) { at(g, x, y, s, 0, () => { mata(g, 0, 0, 40, 0, 0.1, 1, -1); g.beginPath(); g.moveTo(-54, 66); g.quadraticCurveTo(0, 96, 54, 66); g.quadraticCurveTo(0, 150, -54, 66); fs(g, '#5a1030', 9); }); }
export function wajahSenang(g, x, y, s) { at(g, x, y, s, 0, () => { mata(g, 0, 0, 36, 0, 0, 1); g.beginPath(); g.moveTo(-40, 62); g.quadraticCurveTo(0, 112, 40, 62); g.closePath(); fs(g, '#ff6b7d', 8); }); }
export function tetes(g, x, y, s, warna = '#4fb7ff', muka = false, t = 0) { at(g, x, y, s, 0, () => { g.beginPath(); g.moveTo(0, -80); g.bezierCurveTo(70, 0, 62, 70, 0, 70); g.bezierCurveTo(-62, 70, -70, 0, 0, -80); fs(g, warna, 9); g.beginPath(); g.ellipse(-24, 22, 9, 20, 0.3, 0, 7); fs(g, 'rgba(255,255,255,.7)', 0); if (muka) { mata(g, 4, 12, 15, 0, 0, 1); g.beginPath(); g.arc(4, 36, 11, 0.2, 2.9); fs(g, null, 6); } }); }
export function kasur(g, x, y, s) { at(g, x, y, s, 0, () => { rr(g, -520, -230, 90, 420, 26); fs(g, '#a8623a', 12); rr(g, -470, 40, 960, 130, 20); fs(g, '#a8623a', 12); rr(g, -480, -70, 970, 150, 60); fs(g, '#f3f0ff', 12); rr(g, -190, -84, 690, 180, 60); fs(g, '#6f7fe8', 12); g.beginPath(); for (let i = 0; i < 4; i++) { g.moveTo(-90 + i * 150, -78); g.quadraticCurveTo(-60 + i * 150, 10, -90 + i * 150, 88); } fs(g, null, 6, 'rgba(30,30,120,.35)'); rr(g, -440, -140, 230, 110, 50); fs(g, '#fff', 11); }); }
export function matahari(g, x, y, r, t) { at(g, x, y, 1, t * 0.4, () => { for (let i = 0; i < 12; i++) { g.rotate(0.5236); rr(g, -9, -r * 1.55, 18, r * 0.4, 9); fs(g, '#ffd23d', 6); } }); circ(g, x, y, r); fs(g, '#ffd23d', 9); }
