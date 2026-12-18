{
/* ---------- Grundlagen ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const byId = Object.fromEntries(SIGNALS.map(s => [s.id, s]));
const grp = id => GROUPS.find(g => g.id === id);
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const sigTitle = s => s.name ? `${s.code} – ${s.name}` : s.code;

const ICON = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>',
  exam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6M9 4a2 2 0 0 0-2 2H5v15h14V6h-2a2 2 0 0 0-2-2"/><path d="M8 13l3 3 5-6"/></svg>',
  type: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/><path d="M10 6h10M10 12h10M10 18h10"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="#ff453a"><path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="#6e8fd6"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px"><path d="M11 5L6 9H3v6h3l5 4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>'
};
const LOGO = '<svg viewBox="0 0 30 30" style="width:20px"><path d="M6 21V9h9a4 4 0 0 1 0 8h-4l6 4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- Speicher (nur auf diesem Gerät) ---------- */
const KEY = 'rangiersignals.v1';
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S = Object.assign({xp: 0, streak: 0, lastDay: null, stats: {}, seen: {}, badges: [], exams: [], filter: 'alle', bestRun: 0, run: 0}, S);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const st = id => S.stats[id] || (S.stats[id] = {r: 0, w: 0, box: 0});
const LEVELS = [[0, 'Neuling'], [100, 'Anwärter'], [250, 'Rangierhelfer'], [500, 'Rangierbegleiter'], [850, 'Signal-Kenner'], [1300, 'Rangierprofi'], [1900, 'Signal-Ass'], [2600, 'Legende']];
const level = () => { let i = 0; while (i + 1 < LEVELS.length && S.xp >= LEVELS[i + 1][0]) i++; const next = LEVELS[i + 1]; return {n: i + 1, name: LEVELS[i][1], from: LEVELS[i][0], to: next ? next[0] : null}; };
function touchDay() {
  const t = day(); if (S.lastDay === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  S.streak = S.lastDay === day(y) ? S.streak + 1 : 1; S.lastDay = t;
}
function addXP(n) { const before = level().n; S.xp += n; touchDay(); if (level().n > before) toast(`Level ${level().n}: ${level().name}!`); save(); header(); }
function record(id, ok) {
  const x = st(id);
  if (ok) { x.r++; x.box = Math.min(5, x.box + 1); S.run++; S.bestRun = Math.max(S.bestRun, S.run); }
  else { x.w++; x.box = 0; S.run = 0; }
  save(); checkBadges();
}
const mastered = id => st(id).box >= 3;
const weak = () => SIGNALS.filter(s => { const x = S.stats[s.id]; return x && x.w > 0 && x.box < 3; });

const BADGES = [
  ['first', 'Erster Schritt', 'Erste Frage richtig', () => Object.values(S.stats).some(x => x.r > 0)],
  ['seen', 'Alles gesehen', 'Jedes Signal einmal angeschaut', () => SIGNALS.every(s => S.seen[s.id])],
  ['run10', '10er-Serie', '10 richtige Antworten in Folge', () => S.bestRun >= 10],
  ['streak3', '3 Tage am Stück', 'An 3 Tagen hintereinander gelernt', () => S.streak >= 3],
  ['streak7', 'Wochen-Serie', 'An 7 Tagen hintereinander gelernt', () => S.streak >= 7],
  ['exam', 'Prüfling', 'Erste Prüfungssimulation beendet', () => S.exams.length > 0],
  ['note1', 'Note 1', 'Prüfungssimulation mit Note 1', () => S.exams.some(e => e.note === 1)],
  ['master', 'Signal-Meister', 'Alle Signale sicher gekonnt', () => SIGNALS.every(s => mastered(s.id))]
];
const badgeSvg = on => `<svg viewBox="0 0 34 34"><defs><linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e5484d"/><stop offset="1" stop-color="#7a0d17"/></linearGradient></defs><path d="M17 2l4 9 10 1-7.5 7 2 10L17 24l-8.5 5 2-10L3 12l10-1z" fill="${on ? 'url(#bg1)' : '#2c2c2e'}" stroke="none"/></svg>`;
function checkBadges() {
  BADGES.forEach(([id, name, , test]) => { if (!S.badges.includes(id) && test()) { S.badges.push(id); toast(`Abzeichen: ${name}`); } });
  save();
}
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); }

/* ---------- Ton (Mundpfeife) ----------
   Als WAV-Datei erzeugt und über ein <audio>-Element abgespielt:
   so klingt es auf dem iPhone auch bei Stummschalter und im Home-Bildschirm-Modus. */
const WAVS = {};
function makeWav(pat) {
  const sr = 22050, d = {L: 1.1, M: 0.55, S: 0.13}, gap = 0.14;
  let total = 0.05; for (const c of pat) total += c === '_' ? 0.5 : d[c] + gap;
  const n = Math.ceil(total * sr), buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
  const w = (o, str) => { for (let i = 0; i < str.length; i++) v.setUint8(o + i, str.charCodeAt(i)); };
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt ');
  v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  w(36, 'data'); v.setUint32(40, n * 2, true);
  let t = 0.05;
  for (const c of pat) {
    if (c === '_') { t += 0.5; continue; }
    const s0 = Math.floor(t * sr), len = Math.floor(d[c] * sr); let ph = 0;
    for (let i = 0; i < len && s0 + i < n; i++) {
      const tt = i / sr, f = 2600 + 70 * Math.sin(2 * Math.PI * 28 * tt);
      ph += 2 * Math.PI * f / sr;
      const env = Math.min(1, tt / 0.02, (d[c] - tt) / 0.03);
      v.setInt16(44 + (s0 + i) * 2, Math.round(Math.sin(ph) * env * 0.5 * 32767), true);
    }
    t += d[c] + gap;
  }
  return URL.createObjectURL(new Blob([buf], {type: 'audio/wav'}));
}
let curAudio;
function play(pat) {
  try {
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    WAVS[pat] = WAVS[pat] || makeWav(pat);
    if (curAudio) { curAudio.pause(); }
    curAudio = new Audio(WAVS[pat]);
    const pr = curAudio.play();
    if (pr && pr.catch) pr.catch(() => toast('Ton blockiert – Lautstärke prüfen'));
  } catch (e) { toast('Ton wird hier nicht unterstützt'); }
}
const soundBtn = s => s.sound ? `<button class="btn" data-play="${s.sound}">${ICON.sound} Ton abspielen</button>` : '';

/* ---------- Kopf und Tabs ---------- */
function header() {
  const l = level();
  $('#pills').innerHTML = `<span class="pill" title="Tage in Folge">${ICON.flame}${S.streak}</span><span class="pill" title="Erfahrungspunkte">${ICON.bolt}${S.xp}</span>`;
}
function tabs(on) { document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.t === on)); }
const V = () => $('#view');

/* ---------- Start ---------- */
function viewStart() {
  tabs('start');
  const l = level(), pct = l.to ? Math.round((S.xp - l.from) / (l.to - l.from) * 100) : 100;
  const seed = [...day()].reduce((a, c) => a + c.charCodeAt(0), 0);
  const sod = SIGNALS[seed % SIGNALS.length];
  const w = weak().length, seenN = SIGNALS.filter(s => S.seen[s.id]).length, mN = SIGNALS.filter(s => mastered(s.id)).length;
  const isNew = s => (Date.now() - new Date(s.added).getTime()) / 864e5 < 14;
  const neu = SIGNALS.filter(isNew);
  const next = w ? '#quiz-fehler' : (SIGNALS.find(s => !S.seen[s.id]) ? '#signal-' + SIGNALS.find(s => !S.seen[s.id]).id : '#quiz-mc');
  V().innerHTML = `
  <div class="wrap">
    <section class="hero">
      <div class="txt">
        <div class="lvl">Level ${l.n} · ${esc(l.name)}</div>
        <h1>Signale sicher<br>beherrschen.</h1>
        <div class="xpline"><span>${S.xp} XP</span><span>${l.to ? (l.to - S.xp) + ' XP bis Level ' + (l.n + 1) : 'Höchstes Level'}</span></div>
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="row" style="margin-top:16px">
          <a class="btn y" href="${next}">${w ? 'Fehler wiederholen (' + w + ')' : 'Weiter lernen'}</a>
          <a class="btn" href="#quiz-sim">Prüfung starten</a>
        </div>
        <p class="small muted" style="margin:14px 0 0">${seenN} von ${SIGNALS.length} Signalen angeschaut · ${mN} sicher gekonnt</p>
      </div>
      <a class="pic" href="#signal-${sod.id}" style="text-decoration:none;color:inherit">
        ${PIC(sod.pics[0][0])}
        <div class="small muted" style="text-align:center;margin-top:8px">Signal des Tages: <b style="color:var(--ink)">${esc(sod.code)}</b></div>
      </a>
    </section>

    <section class="sec">
      <h2>Lernen &amp; üben</h2>
      <div class="modes">
        <a class="mode" href="#lernen">${ICON.book}<b>Signale lernen</b><span>Bild, Bedeutung und Beschreibung im Wortlaut</span></a>
        <a class="mode" href="#karten">${ICON.cards}<b>Karteikarten</b><span>Umdrehen und selbst prüfen</span></a>
        <a class="mode" href="#quiz-tippen">${ICON.type}<b>Eintippen</b><span>Signal sehen, Namen und Bedeutung schreiben</span></a>
        <a class="mode" href="#quiz-mc">${ICON.list}<b>Multiple Choice</b><span>Wie in der Führerschein-App</span></a>
        <a class="mode" href="#quiz-rev">${ICON.swap}<b>Umgekehrt</b><span>Bedeutung lesen, richtiges Signal wählen</span></a>
        <a class="mode hl" href="#quiz-sim">${ICON.clock}<b>Prüfungs&shy;simulation</b><span>20 Fragen, 10 Minuten, mit Note</span></a>
        <a class="mode" href="#quiz-fehler">${ICON.redo}<b>Fehler wiederholen</b><span>${w ? w + ' Signal' + (w > 1 ? 'e' : '') + ' zum Wiederholen' : 'Noch keine Fehler'}</span></a>
      </div>
    </section>

    ${neu.length && neu.length < SIGNALS.length ? `<section class="sec card"><h3 style="margin-bottom:8px">Neu dazugekommen <span class="badge">NEU</span></h3><p class="small muted" style="margin:0">${neu.map(s => `<a href="#signal-${s.id}">${esc(s.code)}</a>`).join(', ')}</p></section>` : ''}

    <section class="sec">
      <h2>Fortschritt</h2>
      <div class="card">
        ${CATS.map(c => `<div class="lvl" style="margin:${c === CATS[0] ? 0 : 18}px 0 2px;color:var(--y)">${esc(c.name)}</div>` + GROUPS.filter(g => g.cat === c.id).map(g => { const list = SIGNALS.filter(s => s.group === g.id); if (!list.length) return ''; const m = list.filter(s => mastered(s.id)).length;
          return `<div class="grp"><b>${esc(g.name)} <span class="muted small">${esc(g.short)}</span></b><span class="small muted">${m}/${list.length}</span><div class="bar"><i style="width:${m / list.length * 100}%"></i></div></div>`; }).join('')).join('')}
      </div>
    </section>

    <section class="sec">
      <h2>Abzeichen</h2>
      <div class="badges">${BADGES.map(([id, name, desc]) => `<div class="bdg ${S.badges.includes(id) ? '' : 'off'}">${badgeSvg(S.badges.includes(id))}<div><b>${esc(name)}</b><br><span class="muted">${esc(desc)}</span></div></div>`).join('')}</div>
      ${S.exams.length ? `<p class="small muted">Letzte Prüfungen: ${S.exams.slice(-5).reverse().map(e => `${e.date.split('-').reverse().join('.')} Note ${e.note} (${e.pct} %)`).join(' · ')}</p>` : ''}
    </section>

    <footer>
      <p>Stand der Signale: ${STAND} · ${SIGNALS.length} Signale · Texte wortgetreu aus DB Ril 301 Signalbuch. Die Bilder sind nach den Abbildungen im Signalbuch nachgezeichnet.</p>
      <p>Dein Fortschritt wird nur auf diesem Gerät gespeichert, ohne Anmeldung.</p>
      <p><button class="btn ghost" id="reset" style="min-height:40px">Fortschritt zurücksetzen</button></p>
    </footer>
  </div>`;
  $('#reset').onclick = e => {
    const b = e.currentTarget;
    if (b.dataset.sure) { localStorage.removeItem(KEY); location.hash = '#start'; location.reload(); }
    else { b.dataset.sure = 1; b.textContent = 'Wirklich alles löschen? Nochmal tippen'; b.style.borderColor = 'var(--bad)'; }
  };
}

/* ---------- Lernen ---------- */
let learnFilter = 'alle', learnQ = '';
const mini = s => `<div style="width:64px">${PIC(s.pics[0][0])}</div>`;
const boxDots = id => `<div class="dots" title="Lernstand">${[1, 2, 3].map(i => `<i class="${st(id).box >= i ? 'on' : ''}"></i>`).join('')}</div>`;
const inF = (s, f) => f === 'alle' || s.group === f || grp(s.group).cat === f;
const chipsHtml = (cur, attr, withOthers) => `<div class="chips"><button class="chip ${cur === 'alle' ? 'on' : ''}" ${attr}="alle">Alle</button>${CATS.map(c => `<button class="chip ${cur === c.id ? 'on' : ''}" ${attr}="${c.id}">${esc(c.short)}</button>`).join('')}${withOthers ? `<button class="chip ${cur === 'andere' ? 'on' : ''}" ${attr}="andere">Für andere</button>` : ''}${GROUPS.filter(g => SIGNALS.some(s => s.group === g.id)).map(g => `<button class="chip ${cur === g.id ? 'on' : ''}" ${attr}="${g.id}">${esc(g.short)}</button>`).join('')}</div>`;
function viewLernen() {
  tabs('lernen');
  V().innerHTML = `<div class="wrap"><h1 style="margin:20px 0 12px">Signale lernen</h1>
    <input class="search" id="q" type="search" placeholder="Suchen, z. B. Ra 5 oder Abstoßen" value="${esc(learnQ)}" aria-label="Signale durchsuchen">
    <div style="margin-top:10px">${chipsHtml(learnFilter, 'data-lf', true)}</div><div id="ll"></div></div>`;
  const draw = () => {
    const q = learnQ.toLowerCase().trim();
    const hit = t => !q || t.toLowerCase().includes(q);
    const grpHtml = g => {
      const list = SIGNALS.filter(s => s.group === g.id && hit(s.code + ' ' + (s.name || '') + ' ' + s.meaning + ' ' + s.text.map(t => t[1]).join(' ')));
      if (!list.length) return '';
      return `<div class="ghead"><h2 style="margin:0">${esc(g.name)}</h2><span class="small muted">${esc(g.short)}</span></div>
      ${g.intro.length && !q ? `<details class="intro"><summary>Allgemeines zu dieser Gruppe</summary><div class="txt" style="margin-top:8px">${g.intro.map(([l, t]) => `<p>${l ? `<span class="lab">${esc(l)}</span>` : ''}${esc(t)}</p>`).join('')}<div class="src">Quelle: ${esc(g.src)}</div></div></details>` : ''}
      <div class="list">${list.map(s => `<a class="item" href="#signal-${s.id}">${mini(s)}<div><div class="code">${esc(s.code)} ${s.name ? `<span class="small muted" style="font-weight:500;letter-spacing:0">${esc(s.name)}</span>` : ''}</div><div class="m">${esc(s.meaning)}</div></div>${boxDots(s.id)}</a>`).join('')}</div>`;
    };
    const catHtml = c => { const h = GROUPS.filter(g => g.cat === c.id).map(grpHtml).join(''); return h ? `<div class="cathead"><span class="badge">${CATS.indexOf(c) + 1}</span><div><h2 style="margin:0">${esc(c.name)}</h2><p class="small muted" style="margin:2px 0 0">${esc(c.desc)}</p></div></div>${h}` : ''; };
    const othersHtml = () => {
      const fams = OTHERS.map(f => ({...f, list: f.list.filter(o => hit(o.code + ' ' + o.name + ' ' + o.meaning))})).filter(f => f.list.length);
      if (!fams.length) return '';
      return `<div class="cathead"><span class="badge" style="background:var(--navy2)">3</span><div><h2 style="margin:0">Für andere (Triebfahrzeugführer, Fahrdienstleiter, Zugfahrten)</h2><p class="small muted" style="margin:2px 0 0">Nur zum Nachschlagen: Bedeutung im Wortlaut, ohne Bild und nicht in den Prüfungen.</p></div></div>` +
        fams.map(f => `<details class="intro" ${q ? 'open' : ''}><summary>${esc(f.name)} <span class="muted small">(${f.list.length})</span></summary><div class="txt" style="margin-top:8px">${f.list.map(o => `<p><span class="lab">${esc(o.code)}${o.name ? ' – ' + esc(o.name) : ''}</span>${esc(o.meaning)} <span class="muted small">(PDF-S. ${o.p})</span></p>`).join('')}<div class="src">Quelle: DB Ril 301 Signalbuch (INB 2027)</div></div></details>`).join('');
    };
    let html;
    if (learnFilter === 'alle') html = CATS.map(catHtml).join('') + othersHtml();
    else if (learnFilter === 'andere') html = othersHtml();
    else if (CATS.some(c => c.id === learnFilter)) html = catHtml(CATS.find(c => c.id === learnFilter));
    else html = grpHtml(grp(learnFilter));
    $('#ll').innerHTML = html || '<p class="muted">Nichts gefunden.</p>';
  };
  draw();
  $('#q').oninput = e => { learnQ = e.target.value; draw(); };
  V().querySelectorAll('[data-lf]').forEach(b => b.onclick = () => { learnFilter = b.dataset.lf; viewLernen(); });
}
function viewSignal(id) {
  const s = byId[id]; if (!s) return viewLernen();
  tabs('lernen');
  if (!S.seen[id]) { S.seen[id] = 1; addXP(2); checkBadges(); }
  const i = SIGNALS.indexOf(s), prev = SIGNALS[i - 1], next = SIGNALS[i + 1], g = grp(s.group);
  V().innerHTML = `<div class="wrap">
    <div class="dhead"><div><a href="#lernen" class="small" style="text-decoration:none">‹ ${esc(g.name)}</a><div class="dcode">${esc(s.code)}</div>${s.name ? `<h2 style="margin:6px 0 0">${esc(s.name)}</h2>` : ''}${s.note ? `<div class="small muted">${esc(s.note)}</div>` : ''}</div>${boxDots(s.id)}</div>
    <div class="gallery">${s.pics.map(([k, c]) => `<figure>${PIC(k)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
    ${s.sound ? `<div class="row" style="margin-top:12px">${soundBtn(s)}<span class="small muted">${esc(s.soundText)}</span></div>` : ''}
    <div class="mean"><small>Bedeutung</small><div>${esc(s.meaning)}</div></div>
    <div class="card txt">${s.text.map(([l, t]) => `<p>${l ? `<span class="lab">${esc(l)}</span>` : ''}${esc(t)}</p>`).join('')}
      <div class="src">Quelle: DB ${esc(s.src)} (Originalwortlaut)</div></div>
    <div class="pn">${prev ? `<a class="btn" href="#signal-${prev.id}">‹ ${esc(prev.code)}</a>` : '<span></span>'}${next ? `<a class="btn" href="#signal-${next.id}">${esc(next.code)} ›</a>` : '<a class="btn y" href="#quiz-mc">Jetzt üben</a>'}</div>
  </div>`;
  scrollTo(0, 0);
}

/* ---------- Karteikarten ---------- */
let fc = null, fcFilter = 'alle';
function newDeck() {
  const pool = SIGNALS.filter(s => inF(s, fcFilter));
  const sorted = shuffle(pool).sort((a, b) => st(a.id).box - st(b.id).box);
  fc = {deck: sorted.map(s => s.id), i: 0, flip: false, known: 0, pic: 0};
}
function viewKarten() {
  tabs('karten');
  if (!fc) newDeck();
  if (fc.i >= fc.deck.length) {
    V().innerHTML = `<div class="wrap"><div class="card result" style="margin-top:20px"><h2>Stapel geschafft</h2><div class="big">${fc.known}/${fc.deck.length}</div><p class="muted">gewusst</p><div class="row" style="justify-content:center"><button class="btn y" id="again">Neuer Stapel</button><a class="btn" href="#quiz-fehler">Fehler wiederholen</a></div></div></div>`;
    $('#again').onclick = () => { newDeck(); viewKarten(); }; return;
  }
  const s = byId[fc.deck[fc.i]];
  V().innerHTML = `<div class="wrap"><h1 style="margin:20px 0 12px">Karteikarten</h1>${chipsHtml(fcFilter, 'data-ff')}
    <div class="qtop"><div class="bar"><i style="width:${fc.i / fc.deck.length * 100}%"></i></div><span class="small muted">${fc.i + 1}/${fc.deck.length}</span></div>
    <div class="fc"><div class="face">
      ${fc.flip ? `<div class="dcode" style="text-align:center">${esc(s.code)}</div>${s.name ? `<h2 style="text-align:center;margin:4px 0 0">${esc(s.name)}</h2>` : ''}
        <div class="mean"><small>Bedeutung</small><div>${esc(s.meaning)}</div></div>
        <div class="txt small">${s.text.slice(1, 3).map(([l, t]) => `<p>${l ? `<span class="lab">${esc(l)}</span>` : ''}${esc(t)}</p>`).join('')}</div>
        <a class="small" href="#signal-${s.id}">Alles zu ${esc(s.code)} lesen ›</a>`
      : `<figure class="qpic" style="margin:0 auto">${PIC(s.pics[fc.pic % s.pics.length][0])}<figcaption>${esc(s.pics[fc.pic % s.pics.length][1])}${s.pics.length > 1 ? ' · tippen für nächstes Bild' : ''}</figcaption></figure>
         ${s.pics[fc.pic % s.pics.length][0].startsWith('snd:') ? `<div class="row" style="justify-content:center">${soundBtn(s)}</div>` : ''}
         <p class="q">Was bedeutet dieses Signal?</p>`}
    </div>
    <div style="margin-top:auto">${fc.flip ? `<div class="pn" style="margin:0"><button class="btn bad" id="no">Nochmal</button><button class="btn ok" id="yes">Gewusst</button></div>` : `<button class="btn y wide" id="flip">Umdrehen</button>`}</div></div></div>`;
  V().querySelectorAll('[data-ff]').forEach(b => b.onclick = () => { fcFilter = b.dataset.ff; newDeck(); viewKarten(); });
  const f = $('#flip'); if (f) f.onclick = () => { fc.flip = true; viewKarten(); };
  const qp = V().querySelector('.qpic'); if (qp && s.pics.length > 1) qp.onclick = () => { fc.pic++; viewKarten(); };
  const next = ok => { const x = st(s.id); x.box = ok ? Math.min(5, x.box + 1) : 0; if (ok) { fc.known++; addXP(2); } else { x.w++; save(); } fc.i++; fc.flip = false; fc.pic = 0; viewKarten(); };
  if ($('#yes')) { $('#yes').onclick = () => next(true); $('#no').onclick = () => next(false); }
}

/* ---------- Prüfung ---------- */
let exFilter = 'alle';
function viewPruefung() {
  tabs('pruefung');
  const w = weak().length;
  V().innerHTML = `<div class="wrap"><h1 style="margin:20px 0 6px">Prüfung</h1><p class="muted" style="margin:0 0 12px">Welche Signale sollen drankommen?</p>${chipsHtml(exFilter, 'data-ef')}
    <div class="modes" style="margin-top:12px">
      <a class="mode hl" href="#quiz-sim">${ICON.clock}<b>Prüfungs&shy;simulation</b><span>20 gemischte Fragen, 10 Minuten, Note am Ende</span></a>
      <a class="mode" href="#quiz-tippen">${ICON.type}<b>Eintippen</b><span>Signal sehen, Namen und Bedeutung selbst schreiben</span></a>
      <a class="mode" href="#quiz-mc">${ICON.list}<b>Multiple Choice</b><span>Bild sehen, aus 4 Antworten wählen</span></a>
      <a class="mode" href="#quiz-rev">${ICON.swap}<b>Umgekehrt</b><span>Bedeutung lesen, richtiges Signal antippen</span></a>
      <a class="mode" href="#quiz-fehler">${ICON.redo}<b>Fehler wiederholen</b><span>${w ? w + ' Signal' + (w > 1 ? 'e' : '') + ' offen' : 'Noch keine Fehler'}</span></a>
    </div>
    <p class="small muted" style="margin-top:18px">Beim Eintippen zählt der Signalname (z. B. „Ra 5“) und die Bedeutung. Wenn du es anders formulierst als im Signalbuch, kannst du dir die Antwort nach dem Vergleich selbst als richtig geben.</p></div>`;
  V().querySelectorAll('[data-ef]').forEach(b => b.onclick = () => { exFilter = b.dataset.ef; viewPruefung(); });
}

let Q = null, timerId = null;
const NOQUIZ = ['sh0r', 'el21', 'el6z'];
const MODES = {
  tippen: {title: 'Eintippen', n: 10, types: ['type']},
  mc: {title: 'Multiple Choice', n: 10, types: ['mc', 'mc', 'code']},
  rev: {title: 'Umgekehrt', n: 10, types: ['rev']},
  sim: {title: 'Prüfungssimulation', n: 20, types: ['mc', 'rev', 'code', 'type'], time: 600},
  fehler: {title: 'Fehler wiederholen', n: 10, types: ['type', 'mc', 'rev']}
};
function startQuiz(mode) {
  tabs('pruefung');
  const m = MODES[mode]; if (!m) return viewPruefung();
  let pool = mode === 'fehler' ? weak() : SIGNALS.filter(s => inF(s, exFilter));
  if (mode === 'fehler' && !pool.length) {
    V().innerHTML = `<div class="wrap"><div class="card result" style="margin-top:20px"><h2>Keine offenen Fehler</h2><p class="muted">Super! Mach eine Runde Multiple Choice oder die Prüfungssimulation.</p><div class="row" style="justify-content:center"><a class="btn y" href="#quiz-sim">Prüfungssimulation</a><a class="btn" href="#quiz-mc">Multiple Choice</a></div></div></div>`; return;
  }
  let list = [];
  while (list.length < m.n) list = list.concat(shuffle(pool).sort((a, b) => st(a.id).box - st(b.id).box + (Math.random() - .5)));
  if (mode !== 'sim') list = list.slice(0, Math.min(m.n, Math.max(pool.length, Math.min(m.n, pool.length * 2))));
  else list = list.slice(0, m.n);
  Q = {mode, title: m.title, items: list.map(s => ({s, type: pick(m.types), pic: pick(s.pics.filter(p => !NOQUIZ.includes(p[0])))})), i: 0, right: 0, wrong: [], answered: false, end: m.time ? Date.now() + m.time * 1000 : 0};
  Q.items.forEach(it => { if (it.type === 'rev' || it.type === 'mc' || it.type === 'code') it.opts = options(it); });
  if (location.hash === '#quiz') renderQ(); else location.replace('#quiz');
}
function options(it) {
  const s = it.s, same = s.group;
  const distract = shuffle(SIGNALS.filter(x => x.id !== s.id && x.meaning !== s.meaning && !x.pics.some(p => p[0] === it.pic[0]) && !(it.type === 'rev' && x.pics[0][0] === s.pics[0][0])));
  distract.sort((a, b) => (b.group === same) - (a.group === same) + (Math.random() - .5) * .8);
  return shuffle([s, ...distract.slice(0, 3)]);
}
function tick() {
  if (!Q || !Q.end) return;
  const left = Math.max(0, Math.round((Q.end - Date.now()) / 1000));
  const el = $('#timer'); if (el) el.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (left <= 0) { clearInterval(timerId); finishQuiz(true); }
}
function renderQ() {
  tabs('pruefung');
  if (!Q) return viewPruefung();
  if (Q.i >= Q.items.length) return finishQuiz();
  const it = Q.items[Q.i], s = it.s;
  const top = `<div class="qtop"><a href="#pruefung" class="btn ghost" style="min-height:40px;padding:0 12px" aria-label="Abbrechen">✕</a><div class="bar"><i style="width:${Q.i / Q.items.length * 100}%"></i></div><span class="small muted">${Q.i + 1}/${Q.items.length}</span>${Q.end ? '<span class="timer" id="timer"></span>' : ''}</div>`;
  const picBlock = `<figure class="qpic" style="margin:0 auto">${PIC(it.pic[0])}<figcaption>${esc(it.pic[1])}</figcaption></figure>${it.pic[0].startsWith('snd:') ? `<div class="row" style="justify-content:center;margin-top:8px">${soundBtn(s)}</div>` : ''}`;
  let body = '';
  if (it.type === 'mc') body = `${picBlock}<p class="q">Was bedeutet dieses Signal?</p><div class="opts">${it.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o.meaning)}</button>`).join('')}</div>`;
  if (it.type === 'code') body = `${picBlock}<p class="q">Wie heißt dieses Signal?</p><div class="opts">${it.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(sigTitle(o))}</button>`).join('')}</div>`;
  if (it.type === 'rev') body = `<p class="q" style="font-size:26px;margin-top:22px">„${esc(s.meaning)}“</p><p class="small muted" style="text-align:center;margin-top:-6px">Welches Signal hat diese Bedeutung?</p><div class="popts">${it.opts.map((o, i) => `<button class="popt" data-o="${i}" aria-label="Antwort ${i + 1}">${PIC(o.pics[0][0])}</button>`).join('')}</div>`;
  if (it.type === 'type') body = `${picBlock}<form id="tf" autocomplete="off"><label class="field"><span>Signal (z. B. Ra 1)</span><input id="tc" autocapitalize="characters" spellcheck="false"></label><label class="field"><span>Bedeutung</span><input id="tm" spellcheck="false"></label><button class="btn y wide" style="margin-top:6px">Prüfen</button></form>`;
  V().innerHTML = `<div class="wrap" style="max-width:640px">${top}<div class="face">${body}</div><div id="fb"></div></div>`;
  if (Q.end) { tick(); clearInterval(timerId); timerId = setInterval(tick, 1000); }
  V().querySelectorAll('[data-o]').forEach(b => b.onclick = () => answerChoice(+b.dataset.o));
  const tc0 = $('#tc'); if (tc0) tc0.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('#tm').focus(); } };
  const f = $('#tf'); if (f) { f.onsubmit = e => { e.preventDefault(); answerType(); }; if (matchMedia('(hover:hover)').matches) $('#tc').focus({preventScroll: true}); }
  scrollTo(0, 0);
}
function answerChoice(i) {
  if (Q.answered) return; Q.answered = true;
  const it = Q.items[Q.i], ok = it.opts[i].id === it.s.id;
  V().querySelectorAll('[data-o]').forEach(b => { const o = it.opts[+b.dataset.o]; if (o.id === it.s.id) b.classList.add('good'); else if (+b.dataset.o === i) b.classList.add('wrong'); b.disabled = true; });
  if (it.type === 'rev') V().querySelectorAll('.popt').forEach(b => { const o = it.opts[+b.dataset.o]; b.insertAdjacentHTML('beforeend', `<div class="small" style="text-align:center;margin-top:4px;font-weight:700">${esc(o.code)}</div>`); });
  settle(ok);
}
const STOP = new Set('der die das des dem den ein eine einer eines einem einen und oder zu zur zum für mit von vom auf in im am an ist sind bei soll wird werden darf dass als bis über'.split(' '));
const words = t => t.toLowerCase().replace(/[^a-zäöüß0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 1 && !STOP.has(w));
function meaningOk(ans, s) {
  const need = words(s.meaning), have = words(ans); if (!need.length) return true;
  const hit = need.filter(w => have.some(h => h === w || (w.length >= 5 && h.length >= 5 && h.slice(0, 5) === w.slice(0, 5)))).length;
  return hit / need.length >= 0.6;
}
function answerType() {
  if (Q.answered) return;
  const it = Q.items[Q.i], s = it.s, c = $('#tc').value, m = $('#tm').value;
  const n = c.toLowerCase().replace(/[^a-z0-9]/g, '');
  const codeOk = !!n && (s.alt.includes(n) || n === s.code.toLowerCase().replace(/[^a-z0-9]/g, ''));
  const mOk = meaningOk(m, s);
  Q.answered = true; $('#tc').disabled = $('#tm').disabled = true; $('#tf').querySelector('button').remove();
  settle(codeOk && mOk, {codeOk, mOk, m});
}
function settle(ok, ty) {
  const it = Q.items[Q.i], s = it.s;
  if (ok) { Q.right++; addXP(10); } else Q.wrong.push(s.id);
  record(s.id, ok);
  const detail = ty ? `<p class="small" style="margin:6px 0">Signalname: <b style="color:${ty.codeOk ? 'var(--ok)' : 'var(--bad)'}">${ty.codeOk ? 'richtig' : 'falsch'}</b> · Bedeutung: <b style="color:${ty.mOk ? 'var(--ok)' : 'var(--bad)'}">${ty.mOk ? 'richtig' : 'nicht erkannt'}</b></p>` : '';
  $('#fb').innerHTML = `<div class="fb ${ok ? 'good' : 'wrong'}"><h3 style="color:${ok ? 'var(--ok)' : '#ff8a8a'}">${ok ? 'Richtig!' : 'Leider falsch'}</h3>${detail}
    <p class="sol" style="margin:6px 0 0">${esc(sigTitle(s))}</p><p style="margin:2px 0 8px">Bedeutung: „${esc(s.meaning)}“</p>
    <details><summary class="small" style="cursor:pointer;color:var(--y)">Beschreibung im Wortlaut</summary><div class="txt small" style="margin-top:8px">${s.text.slice(1).map(([l, t]) => `<p>${l ? `<span class="lab">${esc(l)}</span>` : ''}${esc(t)}</p>`).join('')}<div class="src">Quelle: DB ${esc(s.src)}</div></div></details>
    <div class="row" style="margin-top:12px">${!ok && ty ? '<button class="btn" id="self">Ich hatte es richtig</button>' : ''}<button class="btn y" id="nx" style="flex:1">Weiter</button></div></div>`;
  $('#nx').onclick = () => { Q.i++; Q.answered = false; renderQ(); };
  const sb = $('#self'); if (sb) sb.onclick = () => { Q.right++; Q.wrong.pop(); const x = st(s.id); x.w = Math.max(0, x.w - 1); x.r++; x.box = Math.min(5, x.box + 1); addXP(10); Q.i++; Q.answered = false; renderQ(); };
  $('#fb').scrollIntoView({behavior: 'smooth', block: 'nearest'});
}
const noteOf = p => p >= 92 ? 1 : p >= 81 ? 2 : p >= 67 ? 3 : p >= 50 ? 4 : p >= 30 ? 5 : 6;
function finishQuiz(timeout) {
  clearInterval(timerId);
  const total = Q.items.length, pct = Math.round(Q.right / total * 100);
  let noteHtml = '';
  if (Q.mode === 'sim') {
    const note = noteOf(pct); S.exams.push({date: day(), pct, note}); addXP(25); save(); checkBadges();
    noteHtml = `<div class="note">${note}</div><p class="muted" style="margin:0 0 8px">${note <= 4 ? 'Bestanden' : 'Nicht bestanden'}${timeout ? ' · Zeit abgelaufen' : ''}</p>`;
  }
  const wrongU = [...new Set(Q.wrong)].map(id => byId[id]);
  V().innerHTML = `<div class="wrap" style="max-width:640px"><div class="card result" style="margin-top:20px">
    <div class="lvl">${esc(Q.title)}</div>${noteHtml}<div class="big">${Q.right}/${total}</div><p class="muted">${pct} % richtig</p>
    ${wrongU.length ? `<div style="text-align:left;margin:16px 0"><h3 style="margin-bottom:8px">Das solltest du dir nochmal ansehen</h3><div class="list">${wrongU.map(s => `<a class="item" href="#signal-${s.id}">${mini(s)}<div><div class="code">${esc(s.code)}</div><div class="m">${esc(s.meaning)}</div></div><span></span></a>`).join('')}</div></div>` : '<p>Alles richtig, stark!</p>'}
    <div class="row" style="justify-content:center">${wrongU.length ? '<a class="btn y" href="#quiz-fehler">Fehler wiederholen</a>' : ''}<button class="btn" id="again">Nochmal</button><a class="btn ghost" href="#start">Zur Startseite</a></div></div></div>`;
  const mode = Q.mode; Q = null;
  $('#again').onclick = () => startQuiz(mode);
}

/* ---------- Router ---------- */
function route() {
  const h = location.hash.slice(1) || 'start';
  if (h !== 'quiz') clearInterval(timerId);
  if (h === 'start') viewStart();
  else if (h === 'lernen') viewLernen();
  else if (h.startsWith('signal-')) viewSignal(h.slice(7));
  else if (h === 'karten') viewKarten();
  else if (h === 'pruefung') viewPruefung();
  else if (h.startsWith('quiz-')) startQuiz(h.slice(5));
  else if (h === 'quiz') Q ? renderQ() : viewPruefung();
  else viewStart();
  if (!h.startsWith('quiz')) scrollTo(0, 0);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-play]'); if (b) play(b.dataset.play); });
$('#logo').innerHTML = `<i>${LOGO}</i><span>RANGIER<b>SIGNALS</b></span>`;
document.querySelector('nav.tabs').innerHTML = [['start', 'Start', ICON.home], ['lernen', 'Lernen', ICON.book], ['karten', 'Karten', ICON.cards], ['pruefung', 'Prüfung', ICON.exam]].map(([t, l, i]) => `<a href="#${t}" data-t="${t}">${i}<span>${l}</span></a>`).join('');
addEventListener('hashchange', route);
touchDay(); save(); header(); route();
window.__RS = {get Q() { return Q; }, get S() { return S; }};
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude\.ai|claudeusercontent/.test(location.host)) { navigator.serviceWorker.register('sw.js').catch(() => {}); }
}
