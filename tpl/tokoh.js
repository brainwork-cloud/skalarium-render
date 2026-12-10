// Tokoh tetap Skalarium: "Kala" (10 Des 2026, uji format berkarakter).
// Kala ikut menebak di tiap video TEBAK DULU, selalu yakin, dan tebakannya meleset. Cerita kecil yang sama di tiap episode:
// penasaran -> yakin (pilih opsi salah) -> mulai ragu saat hitungan -> kaget saat jawaban -> malu + ajak penonton berkomentar.
// Dipakai template tebak-25d bila job.json berisi "tokoh": true atau {"tebak": 0|1|2}. Tanpa field itu video tidak berubah.
import { E, clamp, seg } from '/lib/engine.js';

const TEKS = {
  id: { kenal: 'Aku Kala ikut nebak!', yakin: h => `Gampang. Pasti <b>${h}</b>!`, ragu: 'Eh... kok angkanya gitu?', salah: 'Yah, salah lagi!', ajak: 'Kamu bener nggak?<br>Tulis di komentar' },
  en: { kenal: "I'm Kala, guessing too!", yakin: h => `Easy. It's <b>${h}</b>!`, ragu: 'Wait... those numbers?', salah: 'Aw, wrong again!', ajak: 'Did you get it?<br>Tell me in the comments' },
};

const CSS = `
#tokoh{position:absolute;left:30px;top:1440px;width:290px;height:290px;transform-origin:50% 100%;will-change:transform}
#tokoh svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 14px 18px rgba(0,0,0,.55))}
#tokoh .x{opacity:0}
#tkb{position:absolute;left:330px;top:1500px;max-width:690px;padding:22px 34px 24px;border-radius:34px 34px 34px 8px;background:#fff;color:#0b1020;
  font:700 46px/1.22 Poppins,sans-serif;letter-spacing:-.3px;transform-origin:0 100%;box-shadow:0 12px 30px rgba(0,0,0,.5);opacity:0}
#tkb b{display:inline-block;background:#ffc83d;border-radius:12px;padding:0 16px;margin:0 2px}
`;

const SVG = `<svg viewBox="0 0 250 250" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="125" cy="240" rx="70" ry="9" fill="rgba(0,0,0,.35)"/>
  <g id="tk-kaki"><rect x="88" y="206" width="24" height="30" rx="12" fill="#e0a51a"/><rect x="138" y="206" width="24" height="30" rx="12" fill="#e0a51a"/></g>
  <g id="tk-tgn-l"><rect x="14" y="128" width="44" height="22" rx="11" fill="#e0a51a"/></g>
  <g id="tk-tgn-r"><rect x="192" y="128" width="44" height="22" rx="11" fill="#e0a51a"/></g>
  <circle cx="125" cy="124" r="96" fill="#ffc83d"/>
  <circle cx="125" cy="124" r="96" fill="none" stroke="#fff3c4" stroke-width="5" opacity=".7"/>
  <circle cx="125" cy="124" r="66" fill="#0d1430"/>
  <circle cx="125" cy="124" r="66" fill="none" stroke="#e0a51a" stroke-width="5"/>
  <g id="tk-pipi" class="x"><ellipse cx="88" cy="146" rx="13" ry="8" fill="#ff7d8e" opacity=".8"/><ellipse cx="162" cy="146" rx="13" ry="8" fill="#ff7d8e" opacity=".8"/></g>
  <g id="tk-penasaran"><circle cx="100" cy="116" r="15" fill="#fff"/><circle cx="150" cy="116" r="15" fill="#fff"/><circle id="tk-p1" cx="103" cy="116" r="7" fill="#0d1430"/><circle id="tk-p2" cx="153" cy="116" r="7" fill="#0d1430"/>
    <path d="M108 150 Q125 162 142 150" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
  <g id="tk-yakin" class="x"><path d="M86 120 Q100 102 114 120" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M136 120 Q150 102 164 120" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M100 142 Q125 176 150 142 Z" fill="#fff"/></g>
  <g id="tk-ragu" class="x"><circle cx="100" cy="116" r="15" fill="#fff"/><circle cx="150" cy="116" r="15" fill="#fff"/><circle cx="106" cy="109" r="7" fill="#0d1430"/><circle cx="156" cy="109" r="7" fill="#0d1430"/>
    <path d="M110 156 L140 152" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M186 70 q10 16 0 24 q-10 -8 0 -24z" fill="#7fd6ff"/></g>
  <g id="tk-kaget" class="x"><circle cx="98" cy="112" r="19" fill="#fff"/><circle cx="152" cy="112" r="19" fill="#fff"/><circle cx="98" cy="112" r="6" fill="#0d1430"/><circle cx="152" cy="112" r="6" fill="#0d1430"/>
    <ellipse cx="125" cy="158" rx="12" ry="15" fill="#fff"/></g>
  <g id="tk-malu" class="x"><path d="M86 108 L112 118 L86 128" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M164 108 L138 118 L164 128" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M104 156 q7 -9 14 0 q7 9 14 0 q7 -9 14 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
</svg>`;

export function pasangTokoh({ ov, job, lang, benar, optT, tCount, tDive, tAns, tOut, END }) {
  const cfg = typeof job.tokoh === 'object' && job.tokoh ? job.tokoh : {};
  const tebak = Number.isInteger(cfg.tebak) && cfg.tebak !== benar ? clamp(cfg.tebak, 0, 2) : (benar + 1) % 3;
  const X = TEKS[lang] || TEKS.id;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const box = document.createElement('div'); box.id = 'tokoh'; box.innerHTML = SVG; ov.appendChild(box);
  const bub = document.createElement('div'); bub.id = 'tkb'; ov.appendChild(bub);
  const g = id => box.querySelector('#tk-' + id);
  const muka = ['penasaran', 'yakin', 'ragu', 'kaget', 'malu'].map(k => [k, g(k)]);
  const tOpt = optT[optT.length - 1] + 0.7;
  // babak wajah: [mulai, selesai, wajah]
  const babak = [
    [0.5, tOpt, 'penasaran'],
    [tOpt, tDive + 0.9, 'yakin'],
    [tDive + 0.9, tAns, 'ragu'],
    [tAns, tAns + 1.6, 'kaget'],
    [tAns + 1.6, END + 1, 'malu'],
  ];
  // balon ucapan: [teks, mulai, selesai]
  const balon = [
    [X.kenal, 0.9, Math.min(4.2, tOpt - 0.3)],
    [X.yakin('ABC'[tebak]), tOpt + 0.1, tDive - 0.1],
    [X.ragu, tDive + 1.3, tDive + 5.2],
    [X.salah, tAns + 0.35, tOut - 0.15],
    [X.ajak, tOut + 0.5, END + 1],
  ];
  let teksKini = '';
  return function tokoh(t) {
    const masuk = E.o5(seg(t, 0.5, 1.0));
    const b = babak.find(x => t >= x[0] && t < x[1]) || (t < 0.5 ? null : babak[babak.length - 1]);
    const wajah = b ? b[2] : 'penasaran';
    for (const [k, n] of muka) n.style.opacity = k === wajah ? 1 : 0;
    g('pipi').style.opacity = wajah === 'malu' ? 1 : 0;
    // gerak: napas pelan, lompat saat kaget, goyang saat yakin
    const sejak = b ? t - b[0] : 0;
    const napas = Math.sin(t * 2.6) * 5;
    const lompat = wajah === 'kaget' ? -Math.sin(clamp(sejak / 0.55) * Math.PI) * 70 : wajah === 'yakin' ? -Math.abs(Math.sin(sejak * 6)) * 14 * (1 - seg(sejak, 0.8, 1.4)) : 0;
    const miring = wajah === 'ragu' ? -7 : wajah === 'malu' ? Math.sin(t * 5) * 3 : Math.sin(t * 1.3) * 2.5;
    const gepeng = wajah === 'kaget' ? 1 + Math.sin(clamp(sejak / 0.55) * Math.PI) * 0.08 : 1 + Math.sin(t * 2.6) * 0.012;
    box.style.opacity = masuk;
    box.style.transform = `translateY(${(1 - masuk) * 300 + napas + lompat}px) rotate(${miring}deg) scale(${2 - gepeng}, ${gepeng})`;
    g('tgn-r').setAttribute('transform', wajah === 'yakin' ? 'rotate(-48 196 139)' : wajah === 'kaget' ? 'rotate(-70 196 139)' : wajah === 'malu' ? `rotate(${-20 + Math.sin(t * 9) * 16} 196 139)` : '');
    g('tgn-l').setAttribute('transform', wajah === 'kaget' ? 'rotate(70 54 139)' : '');
    const lirik = Math.sin(t * 0.9) * 3;
    g('p1').setAttribute('cx', 103 + lirik); g('p2').setAttribute('cx', 153 + lirik);
    // balon ucapan
    let a = 0;
    const u = balon.find(x => t >= x[1] && t < x[2]);
    if (u) {
      if (teksKini !== u[0]) { bub.innerHTML = u[0]; teksKini = u[0]; }
      a = E.o5(seg(t, u[1], u[1] + 0.28)) * (1 - seg(t, u[2] - 0.18, u[2]));
    }
    bub.style.opacity = a;
    bub.style.transform = `translateY(${napas * 0.4}px) scale(${0.6 + 0.4 * a})`;
  };
}
