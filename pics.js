/* RANGIERSIGNALS – selbst gezeichnete Signalbilder (nach den Abbildungen im Signalbuch) */
const PIC = (() => {
  const W = '#ffffff', K = '#111317', Y = '#f5c400', R = '#d62828', B = '#1d5fbf', G = '#5b6470';
  const DAY = '<rect width="200" height="240" rx="20" fill="#e8e8ed"/>';
  const NIGHT = '<rect width="200" height="240" rx="20" fill="#0e1526"/>';
  const defs = '';
  const svg = (body, night) => `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" role="img">${defs}${night ? NIGHT : DAY}${body}</svg>`;
  const pole = (y0, x = 100) => `<rect x="${x - 4}" y="${y0}" width="8" height="${232 - y0}" fill="${G}"/>`;
  const ground = '<rect x="10" y="226" width="180" height="6" rx="3" fill="#8a95a3" opacity=".6"/>';
  const head = (x, y, ang, c) => {
    const a = 0.5, l = 16;
    const p1 = [x - l * Math.cos(ang - a), y - l * Math.sin(ang - a)], p2 = [x - l * Math.cos(ang + a), y - l * Math.sin(ang + a)];
    return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${c}"/>`;
  };
  const arrow = (x1, y1, x2, y2, both, c = K) => {
    const ang = Math.atan2(y2 - y1, x2 - x1);
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="7" stroke-linecap="round"/>` +
      head(x2 + 6 * Math.cos(ang), y2 + 6 * Math.sin(ang), ang, c) + (both ? head(x1 - 6 * Math.cos(ang), y1 - 6 * Math.sin(ang), ang + Math.PI, c) : '');
  };
  /* Bogen von a0 nach a1 (Grad, 0 = rechts, im Uhrzeigersinn), Spitze am Ende (und optional am Anfang) */
  const arc = (cx, cy, r, a0, a1, both, c = K) => {
    const rad = d => d * Math.PI / 180, pt = d => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];
    const [x0, y0] = pt(a0), [x1, y1] = pt(a1), large = Math.abs(a1 - a0) > 180 ? 1 : 0, sw = a1 > a0 ? 1 : 0;
    const dir = sw ? 1 : -1;
    let s = `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} ${sw} ${x1.toFixed(1)},${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
    s += head(x1 + 5 * Math.cos(rad(a1 + 90 * dir)), y1 + 5 * Math.sin(rad(a1 + 90 * dir)), rad(a1) + dir * Math.PI / 2, c);
    if (both) s += head(x0 - 5 * Math.cos(rad(a0 + 90 * dir)), y0 - 5 * Math.sin(rad(a0 + 90 * dir)), rad(a0) - dir * Math.PI / 2, c);
    return s;
  };
  const lantern = (x, y, c = '#fffbe6') => `<g><path d="M${x - 7},${y - 15} Q${x},${y - 26} ${x + 7},${y - 15}" fill="none" stroke="#9aa3ad" stroke-width="3"/><circle cx="${x}" cy="${y}" r="26" fill="${c}" opacity=".18"/><rect x="${x - 11}" y="${y - 15}" width="22" height="30" rx="4" fill="#2b3038" stroke="#9aa3ad" stroke-width="2"/><circle cx="${x}" cy="${y}" r="8" fill="${c}"/></g>`;
  const glow = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r * 2}" fill="${c}" opacity=".22"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const dim = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2a2f37" stroke="#3b424c" stroke-width="2"/>`;
  const W_ = '#fff';
  /* Scheibensignal: schwarze Tafel, weiße Scheibe, schwarzer Streifen (Winkel) */
  const disc = (rot, bar = true) => pole(150) + `<rect x="42" y="36" width="116" height="116" rx="6" fill="${K}"/><circle cx="100" cy="94" r="46" fill="${W}"/>` +
    (bar ? `<rect x="58" y="86" width="84" height="16" fill="${K}" transform="rotate(${rot} 100 94)"/>` : '') + ground;
  const abdForm = rot => pole(160) + `<circle cx="100" cy="96" r="64" fill="${K}" stroke="#2b2f36" stroke-width="3"/><rect x="44" y="86" width="112" height="20" rx="3" fill="${W}" stroke="${K}" stroke-width="4" transform="rotate(${rot} 100 96)"/>` + ground;
  const octa = inner => {
    const pts = [], r = 82; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; pts.push((100 + r * Math.cos(a)).toFixed(1) + ',' + (112 + r * Math.sin(a)).toFixed(1)); }
    return `<polygon points="${pts.join(' ')}" fill="#15181d" stroke="#3b424c" stroke-width="4"/>` + inner;
  };
  const dots = list => list.map(([x, y]) => glow(x, y, 7, W_)).join('');
  const line = (x1, y1, x2, y2, n) => { const a = []; for (let i = 0; i < n; i++) a.push([x1 + (x2 - x1) * i / (n - 1), y1 + (y2 - y1) * i / (n - 1)]); return a; };
  const zpBox = on => `<rect x="94" y="200" width="12" height="32" fill="${G}"/><rect x="66" y="22" width="68" height="182" rx="14" fill="#15181d" stroke="#3b424c" stroke-width="4"/>` +
    [62, 113, 164].map((y, i) => on[i] ? glow(100, y, 17, W_) : dim(100, y, 17)).join('');
  const diamond = (cx, cy, s, inner) => {
    const p = d => `${cx},${cy - d} ${cx + d},${cy} ${cx},${cy + d} ${cx - d},${cy}`;
    return `<polygon points="${p(s)}" fill="${K}"/><polygon points="${p(s - 5)}" fill="${W}"/><polygon points="${p(s - 10)}" fill="${B}"/>` + inner;
  };
  const person = armsUp => `<g stroke="${K}" stroke-width="7" stroke-linecap="round" fill="none"><circle cx="100" cy="92" r="14" fill="${K}"/><line x1="100" y1="108" x2="100" y2="168"/><line x1="100" y1="168" x2="82" y2="218"/><line x1="100" y1="168" x2="118" y2="218"/>` +
    (armsUp ? '<line x1="100" y1="118" x2="84" y2="40"/><line x1="100" y1="118" x2="116" y2="40"/>' : '') + '</g>';
  const sound = pat => {
    const parts = pat.split('_'); let rows = '';
    const ww = { L: 70, M: 38, S: 14 }, gap = 10;
    parts.forEach((p, ri) => {
      const total = [...p].reduce((s, c) => s + ww[c], 0) + gap * (p.length - 1); let x = 100 - total / 2;
      const y = parts.length === 1 ? 105 : 50 + ri * 42;
      [...p].forEach(c => { rows += c === 'S' ? `<circle cx="${x + 7}" cy="${y}" r="8" fill="#e5484d"/>` : `<rect x="${x}" y="${y - 7}" width="${ww[c]}" height="14" rx="7" fill="#e5484d"/>`; x += ww[c] + gap; });
    });
    return `<svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="200" height="240" rx="20" fill="#14161b"/><g fill="none" stroke="#8a95a3" stroke-width="5" stroke-linecap="round"><path d="M70,206 h40 a16,16 0 0 0 0-32 h-40 z" fill="#2b3038"/><line x1="126" y1="190" x2="150" y2="190"/></g>${rows}</svg>`;
  };

  const wnBox = pts => pole(170) + `<rect x="50" y="50" width="100" height="120" rx="8" fill="#2a2f37" stroke="#3b424c" stroke-width="3"/>` + pts.map(([x, y]) => glow(100 + (x - 100) * 0.75, 110 + (y - 110) * 0.75, 9, '#fff')).join('');
  const M = {
    ra1t: () => svg(arrow(100, 45, 100, 195, true)),
    ra1n: () => svg(arrow(100, 45, 100, 195, true, '#e8edf3') + lantern(58, 120), true),
    ra2t: () => svg(arrow(32, 120, 168, 120, true)),
    ra2n: () => svg(arrow(32, 140, 168, 140, true, '#e8edf3') + lantern(100, 82), true),
    ra3t: () => svg(arrow(22, 120, 88, 120, true) + arrow(112, 120, 178, 120, true)),
    ra3n: () => svg(arrow(22, 150, 88, 150, true, '#e8edf3') + arrow(112, 150, 178, 150, true, '#e8edf3') + lantern(100, 82), true),
    ra4t: () => svg(arrow(40, 80, 130, 80) + arrow(40, 122, 130, 122) + arrow(160, 120, 160, 200)),
    ra4n: () => svg(arrow(70, 80, 140, 80, false, '#e8edf3') + arrow(70, 122, 140, 122, false, '#e8edf3') + arrow(168, 120, 168, 200, false, '#e8edf3') + lantern(36, 100), true),
    ra5t: () => svg(arc(100, 120, 62, -60, 250)),
    ra5n: () => svg(arc(100, 120, 62, -60, 250, false, '#e8edf3') + lantern(100, 120), true),
    ra6f: () => svg(abdForm(0)), ra7f: () => svg(abdForm(-40)), ra8f: () => svg(abdForm(-90)),
    ra6l: () => svg(octa(dots(line(48, 112, 152, 112, 7))), true),
    ra7l: () => svg(octa(dots(line(58, 150, 142, 74, 7))), true),
    ra8l: () => svg(octa(dots(line(100, 54, 100, 170, 7))), true),
    ra9l: () => svg(octa(dots([...line(82, 60, 82, 168, 6), ...line(104, 60, 150, 60, 3)])), true),
    ra10a: () => svg(pole(150) + `<path d="M48,152 V84 A52,52 0 0 1 152,84 V152 Z" fill="${W}" stroke="${K}" stroke-width="3"/><g font-family="Arial Narrow,Arial,sans-serif" font-weight="700" font-size="19" fill="${K}" text-anchor="middle"><text x="100" y="90">Halt für</text><text x="100" y="112">Rangier-</text><text x="100" y="134">fahrten</text></g>` + ground),
    ra10b: () => svg(pole(150) + `<path d="M48,152 V84 A52,52 0 0 1 152,84 V152 Z" fill="${W}" stroke="${K}" stroke-width="3"/>` + ground),
    ra11: () => svg(pole(140) + `<text x="100" y="138" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="128" text-anchor="middle" fill="${Y}" stroke="${K}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">W</text>` + ground),
    ra11b: () => svg(pole(140) + `<polygon points="28,34 172,34 100,150" fill="${W}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><text x="100" y="100" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="58" text-anchor="middle" fill="${K}">W</text>` + ground),
    ra12: () => svg(`<g stroke="#7b8592" stroke-width="5"><line x1="20" y1="232" x2="96" y2="40"/><line x1="64" y1="232" x2="104" y2="40"/><line x1="136" y1="232" x2="96" y2="40"/><line x1="180" y1="232" x2="104" y2="40"/></g><path d="M86,214 V162 A14,14 0 0 1 114,162 V214 Z" fill="${R}" stroke="${W}" stroke-width="5"/><rect x="86" y="176" width="28" height="10" fill="${W}"/><rect x="86" y="198" width="28" height="10" fill="${W}"/>`),
    ra13: () => svg(pole(150) + `<circle cx="100" cy="92" r="56" fill="${W}" stroke="${K}" stroke-width="3"/><polygon points="58,82 112,82 112,64 146,92 112,120 112,102 58,102" fill="${B}"/>` + ground),
    sh0: () => svg(disc(0)),
    sh0r: () => svg(pole(150) + `<rect x="42" y="56" width="116" height="76" rx="6" fill="${K}"/><circle cx="72" cy="94" r="20" fill="${W}"/><circle cx="128" cy="94" r="20" fill="${W}"/>` + ground),
    sh1f: () => svg(disc(-40)),
    sh1l: () => svg(`<rect x="94" y="196" width="12" height="36" fill="${G}"/><rect x="36" y="64" width="128" height="136" rx="22" fill="#15181d" stroke="#3b424c" stroke-width="4"/>` + glow(70, 162, 15, W_) + glow(130, 104, 15, W_), true),
    sh2t: () => svg(pole(150) + `<rect x="46" y="40" width="108" height="112" rx="4" fill="${W}"/><rect x="56" y="50" width="88" height="92" fill="${R}"/>` + ground),
    sh2n: () => svg(pole(150) + `<rect x="46" y="60" width="108" height="92" rx="4" fill="#2a2f37"/><rect x="56" y="70" width="88" height="72" fill="#4a1d22"/><rect x="92" y="36" width="16" height="26" fill="${G}"/>` + glow(100, 36, 14, '#ff3b30'), true),
    sh3t: () => svg(arc(100, 128, 66, -60, 250) + `<line x1="100" y1="128" x2="134" y2="72" stroke="#7a5a3a" stroke-width="5"/><rect x="134" y="52" width="40" height="28" fill="${R}"/><rect x="134" y="52" width="20" height="14" fill="${W}"/><rect x="154" y="66" width="20" height="14" fill="${W}"/>`),
    sh3n: () => svg(arc(100, 128, 66, -60, 250, false, '#e8edf3') + lantern(100, 128, '#ff3b30'), true),
    zs103: () => svg(`<rect x="94" y="210" width="12" height="22" fill="${G}"/><rect x="66" y="12" width="68" height="200" rx="4" fill="${K}"/>` + [0, 1, 2, 3, 4, 5].map(i => { const y = 32 + i * 32; return `<polygon points="100,${y - 12} 114,${y} 100,${y + 12} 86,${y}" fill="${W}"/>`; }).join('')),
    wn7: () => svg(disc(90)),
    zp6t: () => svg(person(false) + arc(100, 116, 64, 200, 262) + arc(100, 116, 64, -20, -82)),
    zp6n: () => svg(arc(100, 140, 62, 180, 300, false, '#e8edf3') + arrow(150, 70, 150, 200, false, '#e8edf3') + lantern(44, 150), true),
    zp6l: () => svg(zpBox([1, 0, 0]), true),
    zp7t: () => svg(person(false) + arc(100, 118, 66, 200, 340, true)),
    zp7n: () => svg(arc(100, 150, 70, 195, 345, true, '#e8edf3') + lantern(100, 80), true),
    zp7l: () => svg(zpBox([0, 1, 1]), true),
    zp8t: () => svg(person(true)),
    zp8n: () => svg(`<path d="M100,140 C130,100 176,100 176,140 C176,180 130,180 100,140 C70,100 24,100 24,140 C24,180 70,180 100,140 Z" fill="none" stroke="#e8edf3" stroke-width="7"/>` + head(36, 168, Math.PI * 0.8, '#e8edf3') + head(164, 112, -Math.PI * 0.2, '#e8edf3') + lantern(100, 60), true),
    zp8l: () => svg(zpBox([1, 1, 1]), true),
    el1v: () => svg(pole(196) + diamond(100, 110, 88, `<rect x="58" y="96" width="34" height="28" fill="${W}"/><rect x="108" y="96" width="34" height="28" fill="${W}"/>`)),
    el1: () => svg(pole(196) + diamond(100, 110, 88, `<rect x="70" y="70" width="14" height="44" fill="${W}"/><rect x="116" y="70" width="14" height="44" fill="${W}"/><rect x="70" y="126" width="60" height="14" fill="${W}"/>`)),
    el21: () => svg(pole(210) + diamond(100, 62, 56, `<path d="M80,42 V72 H120 V42" fill="none" stroke="${W}" stroke-width="9"/>`) + diamond(100, 166, 56, `<rect x="80" y="140" width="9" height="26" fill="${W}"/><rect x="111" y="140" width="9" height="26" fill="${W}"/><rect x="80" y="172" width="40" height="9" fill="${W}"/>`)),
    el6: () => svg(pole(196) + diamond(100, 110, 88, `<polygon points="100,62 148,110 100,158 52,110" fill="none" stroke="${W}" stroke-width="9"/><rect x="88" y="98" width="24" height="24" fill="${W}" transform="rotate(45 100 110)"/>`)),
    el6z: () => svg(diamond(100, 72, 62, `<polygon points="100,40 132,72 100,104 68,72" fill="none" stroke="${W}" stroke-width="7"/><rect x="92" y="64" width="16" height="16" fill="${W}" transform="rotate(45 100 72)"/>`) + `<rect x="94" y="196" width="12" height="36" fill="${G}"/><rect x="52" y="140" width="96" height="58" rx="4" fill="${B}" stroke="${W}" stroke-width="4"/><g font-family="Arial Narrow,Arial,sans-serif" font-weight="700" fill="${W}" text-anchor="middle"><text x="100" y="166" font-size="22">D</text><text x="100" y="189" font-size="18">15 kV</text></g>`)
    ,
    /* Hp 0 */
    hp0f: () => svg(`<rect x="76" y="40" width="8" height="192" fill="${G}"/>` + `<g transform="translate(80 70)"><rect x="0" y="-7" width="86" height="14" rx="3" fill="${W}" stroke="${R}" stroke-width="5"/><circle cx="92" cy="0" r="12" fill="${W}" stroke="${R}" stroke-width="5"/></g><circle cx="80" cy="70" r="7" fill="${K}"/>` + ground),
    hp0n: () => svg(`<rect x="76" y="40" width="8" height="192" fill="#2a2f37"/>` + glow(80, 92, 11, '#ff3b30'), true),
    hp0l: () => svg(`<rect x="94" y="170" width="12" height="62" fill="${G}"/><rect x="60" y="40" width="80" height="134" rx="14" fill="#15181d" stroke="#3b424c" stroke-width="4"/>` + glow(100, 80, 13, '#ff3b30') + dim(100, 130, 11), true),
    hp0l2: () => svg(`<rect x="94" y="170" width="12" height="62" fill="${G}"/><rect x="44" y="40" width="112" height="134" rx="14" fill="#15181d" stroke="#3b424c" stroke-width="4"/>` + glow(78, 80, 13, '#ff3b30') + glow(122, 80, 13, '#ff3b30') + dim(100, 132, 11), true),
    /* Weichensignale */
    wn1f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><rect x="80" y="56" width="40" height="86" fill="${W}"/>` + ground),
    wn1l: () => svg(pole(170) + `<rect x="54" y="50" width="92" height="120" rx="8" fill="#2a2f37" stroke="#3b424c" stroke-width="3"/>` + glow(100, 82, 12, W_) + glow(100, 138, 12, W_), true),
    wn2f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/>` + `<line x1="74" y1="138" x2="118" y2="76" stroke="${W}" stroke-width="20"/><polygon points="130,58 102,70 128,92" fill="${W}"/>` + ground),
    wn2l: () => svg(pole(170) + `<rect x="54" y="50" width="92" height="120" rx="8" fill="#2a2f37" stroke="#3b424c" stroke-width="3"/>` + glow(74, 110, 12, W_) + glow(126, 110, 12, W_), true),
    wn2h: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><circle cx="100" cy="99" r="40" fill="${W}"/>` + ground),
    wn2s: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><circle cx="100" cy="99" r="40" fill="${W}"/><circle cx="80" cy="99" r="33" fill="${K}"/>` + ground),
    wn3f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><line x1="66" y1="140" x2="92" y2="110" stroke="${W}" stroke-width="16"/><line x1="108" y1="90" x2="134" y2="60" stroke="${W}" stroke-width="16"/>` + ground),
    wn4f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><line x1="134" y1="140" x2="108" y2="110" stroke="${W}" stroke-width="16"/><line x1="92" y1="90" x2="66" y2="60" stroke="${W}" stroke-width="16"/>` + ground),
    wn5f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><line x1="70" y1="138" x2="112" y2="104" stroke="${W}" stroke-width="16"/><line x1="112" y1="94" x2="70" y2="60" stroke="${W}" stroke-width="16"/>` + ground),
    wn6f: () => svg(pole(158) + `<rect x="50" y="40" width="100" height="118" rx="6" fill="${K}"/><line x1="130" y1="138" x2="88" y2="104" stroke="${W}" stroke-width="16"/><line x1="88" y1="94" x2="130" y2="60" stroke="${W}" stroke-width="16"/>` + ground),
    wn3l: () => svg(wnBox([[70, 140], [100, 110], [130, 80]]), true),
    wn4l: () => svg(wnBox([[130, 140], [100, 110], [70, 80]]), true),
    wn5l: () => svg(wnBox([[70, 140], [100, 110], [130, 110], [70, 80]].slice(0, 2).concat([[70, 80]])), true),
    wn6l: () => svg(wnBox([[130, 140], [100, 110], [130, 80]]), true),
    /* El 2 */
    el2: () => svg(pole(196) + diamond(100, 110, 88, `<path d="M74,72 V128 H126 V72" fill="none" stroke="${W}" stroke-width="14"/>`)),
    /* Fz */
    fz1n: () => svg(`<rect x="30" y="70" width="140" height="110" rx="10" fill="#1d222a" stroke="#3b424c" stroke-width="3"/><rect x="56" y="86" width="88" height="40" rx="4" fill="#0b0e13"/><rect x="20" y="188" width="160" height="8" fill="#3b424c"/><rect x="18" y="170" width="22" height="14" rx="3" fill="#3b424c"/><rect x="160" y="170" width="22" height="14" rx="3" fill="#3b424c"/>` + glow(100, 166, 9, W_) + `<text x="100" y="222" font-family="Arial,sans-serif" font-size="13" fill="#8a95a3" text-anchor="middle">vorn und hinten, Höhe der Puffer</text>`, true),
    fz2: () => svg(`<rect x="22" y="74" width="156" height="104" rx="8" fill="#8a95a3"/><rect x="34" y="88" width="132" height="76" fill="#6c7683"/><g stroke="#4b5360" stroke-width="3">${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${50 + i * 20}" y1="88" x2="${50 + i * 20}" y2="164"/>`).join('')}</g><rect x="16" y="178" width="168" height="8" fill="#3b424c"/><circle cx="56" cy="196" r="12" fill="#2b3038"/><circle cx="144" cy="196" r="12" fill="#2b3038"/><line x1="22" y1="96" x2="22" y2="60" stroke="#5b6470" stroke-width="4"/><polygon points="22,40 48,46 22,64" fill="${Y}"/>`)
  };
  return key => key.startsWith('snd:') ? sound(key.slice(4)) : (M[key] ? M[key]() : svg(''));
})();
