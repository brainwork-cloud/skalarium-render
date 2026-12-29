// Kerangka episode "HAL SEPELE" (29 Des 2026). Tiap topik = tpl/sepele-<nama>.js yang hanya berisi 7 adegan gambar.
// Alur: b1 larangan, b2 ganjalan, b3 masuk ke dalam, b4 angka besar, b5 perbandingan skala, b6 solusi yang salah, b7 solusi murah + pertanyaan (kembali ke gambar b1).
// Teks layar dari job.json `teks`: h1 h2 h3, n4 [dari, ke] + p4/e4/d4/s4, n5/s5, h6 h7 h8, sumber.
import { E, clamp, lerp, seg, el, show, makeSubs, timeline, boot } from '/lib/engine.js';
import { INK, bell, kanvas, garis } from '/lib/kartun.js';
const CSS = `
.subs{background:none!important;font-size:66px!important;bottom:400px!important;width:900px!important;left:520px!important;line-height:1.12!important;-webkit-text-stroke:14px ${INK};paint-order:stroke fill;text-shadow:none!important}
.subs span.on{color:#ffd23d!important}
.jd{left:20px;width:1040px;top:215px;text-align:center;font-family:Anton;text-transform:uppercase;font-size:150px;line-height:1.04;color:#fff;-webkit-text-stroke:24px ${INK};paint-order:stroke fill;letter-spacing:1px;white-space:nowrap}
.jd .m{color:#ff4b4b}.jd .k{color:#ffd23d}
.ang{left:0;width:1080px;top:205px;text-align:center;font-family:Anton;font-size:290px;line-height:1;color:#ffd23d;-webkit-text-stroke:30px ${INK};paint-order:stroke fill;white-space:nowrap}
.ang i{display:block;font-style:normal;font-size:100px;color:#fff;-webkit-text-stroke:22px ${INK};margin-top:6px}
.src{left:60px;top:1700px;font-weight:700;font-size:28px;color:#fff;-webkit-text-stroke:7px ${INK};paint-order:stroke fill}`;
export function episode(buat) {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  boot(async (info, D) => {
    const g = kanvas(), T = D.teks, id = D.bahasa !== 'en';
    const { L, end } = timeline(info, { b1: 0.12, b2: 0.1, b3: 0.12, b4: 0.2, b5: 0.15, b6: 0.15 }, 0.05);
    const B = [null, ...['b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'].map(k => L[k])], END = end + 0.15;
    const mid = B[7].t0 + B[7].dur * 0.56, t5 = B[5].t0 + B[5].dur * 0.42, t6 = B[6].t0 + B[6].dur * 0.42, t7 = B[7].t0 + 0.75, t3 = B[3].t0 + B[3].dur * 0.35;
    const ep = buat({ g, T, L, B, D, mid, t5, t6 });
    // judul mengecil sendiri bila terlalu lebar
    const mk = (h, c = 'jd') => { const d = el(h, c); const s = document.createElement('span'); s.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; s.className = c; s.innerHTML = h; s.style.width = 'auto'; s.style.left = '0'; document.getElementById('ov').appendChild(s); const lw = s.offsetWidth; s.remove(); d._k = Math.min(1, 985 / lw); const W0 = Math.max(1040, lw + 60); d.style.width = W0 + 'px'; d.style.left = (540 - W0 / 2) + 'px'; d.style.transformOrigin = '50% 0'; return d; };
    const H = { h1: mk(T.h1), h2: mk(T.h2), h3: mk(T.h3), h6: mk(T.h6), h7: mk(T.h7), h8: mk(T.h8) };
    const angka = v => { const s = Math.abs(v).toFixed(T.d4 || 0).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, id ? '.' : ','); return (T.p4 || '') + s.join(id ? ',' : '.') + (T.e4 || ''); };
    const n4 = mk(`${angka(Math.max(...T.n4))}<i>${T.s4}</i>`, 'ang'), n5 = mk(`${T.n5}<i>${T.s5}</i>`, 'ang'), src = el(T.sumber, 'src');
    const subs = makeSubs(info.map(x => L[x.key]), { maxW: 4 });
    const S = [[0, B[2].t0, 1], [B[2].t0, B[3].t0, 2], [B[3].t0, B[4].t0 - 0.05, 3], [B[4].t0 - 0.05, B[5].t0, 4], [B[5].t0, B[6].t0, 5], [B[6].t0, B[7].t0, 6], [B[7].t0, mid, 7], [mid, END + 1, 8]];
    const dr = (d, t, a, b) => { const i = E.back(seg(t, a, a + 0.2)); show(d, t < a || t >= b ? 0 : 1, `scale(${(d._k * lerp(1.35, 1, i)).toFixed(3)}) rotate(${(-1.5 + (1 - i) * 3).toFixed(2)}deg)`); };
    const cues = [{ t: 0, k: 'music', v: 1 }, { t: 0, k: 'stamp', v: 0.9 }, { t: B[1].t0 + B[1].dur * 0.55, k: 'hit', v: 0.6 }, { t: B[2].t0, k: 'swish' }, { t: B[3].t0 + 0.1, k: 'whoosh', v: 1.1 }, { t: t3, k: 'pop' }, { t: B[4].t0, k: 'rise', v: 1.2 }, { t: B[4].t1 - 0.7, k: 'boom', v: 1 }, { t: B[5].t0, k: 'swish' }, { t: t5, k: 'boom', v: 0.9 }, { t: B[6].t0, k: 'swish' }, { t: t6, k: 'hit', v: 0.9 }, { t: B[7].t0, k: 'whoosh' }, { t: t7, k: 'ding', v: 0.8 }, { t: mid, k: 'stamp', v: 0.8 }, ...(ep.cues || [])];
    return {
      duration: END, cues, scenes: S.map(([a, b]) => ({ a, b: Math.min(b, END) })),
      marks: { lines: info.map(x => [x.key, L[x.key].t0]), cover: 0.6, beds: [] },
      render(t) {
        g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, 1080, 1920);
        const s = S.find(x => t >= x[0] && t < x[1]) || S[7], n = s[2];
        g.save();
        // dorongan kamera kecil di awal tiap adegan supaya selalu ada gerak
        const z = 1 + 0.10 * (1 - E.o5(seg(t, s[0], s[0] + 0.35))) + 0.035 * seg(t, s[0], s[1]);
        g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
        if (n === 8) ep.a1(t, t - mid, true); else ep['a' + n](t, t - s[0], false, s[1] - s[0]);
        g.restore();
        dr(H.h1, t, -1, B[2].t0); dr(H.h2, t, B[2].t0, B[3].t0); dr(H.h3, t, t3, B[4].t0 - 0.05);
        const k = E.o(seg(t, B[4].t0 + 0.1, B[4].t1 - 0.6)); if (t > B[4].t0 - 0.1 && t < B[5].t0) n4.innerHTML = `${angka(lerp(T.n4[0], T.n4[1], k))}<i>${T.s4}</i>`;
        dr(n4, t, B[4].t0 - 0.05, B[5].t0); dr(n5, t, t5, B[6].t0); dr(H.h6, t, t6, B[7].t0); dr(H.h7, t, t7, mid); dr(H.h8, t, mid, END + 1);
        show(src, (t > B[4].t0 && t < B[5].t0) || (t > t6 && t < B[7].t0) ? 0.95 : 0);
        subs.update(t);
      },
    };
  });
}
// latar polos berpola sinar + lantai
export function latar(g, t, atas, sinar, lantai = '#5a4a8a', y = 1290) { g.fillStyle = atas; g.fillRect(-200, -200, 1480, 2320); garis(g, 540, 1000, t, sinar); if (lantai) { g.fillStyle = lantai; g.fillRect(-200, y, 1480, 900); g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(-200, y, 1480, 60); g.fillStyle = INK; g.fillRect(-200, y - 8, 1480, 11); } }
export { E, clamp, lerp, seg, INK, bell };
