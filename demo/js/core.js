/* =========================================================
   Atlas · núcleo: configuração, utilidades, eventos, ícones
   ========================================================= */

// ---- Ajuste aqui os nomes para a apresentação ----
const CONFIG = {
  user:   { first: 'Rafael', full: 'Rafael M.', initials: 'RM', dept: 'Comercial · São Paulo' },
  tech:   { first: 'Lucas', full: 'Lucas Andrade', initials: 'LA', role: 'Analista N2' },
  company: 'ISIT',
  instance: 'isit-demo.service-now.com',
  startClock: [9, 41],     // relógio da demo começa às 09:41
  speed: 0.5,              // 0.5 = calmo (padrão da apresentação) · 1 = normal · 2 e 3 = rápido
};
// velocidades oferecidas na barra (teclas − / +)
const SPEEDS = [0.5, 1, 2, 3];

// ---- idioma (pt · en · es) ----
const LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('nexo.lang'); } catch { /* ok */ }
  return ['pt', 'en', 'es'].includes(q) ? q : ['pt', 'en', 'es'].includes(saved) ? saved : 'pt';
})();
const LOCALE = { pt: 'pt-BR', en: 'en-US', es: 'es-ES' }[LANG];
document.documentElement.lang = LOCALE;
/** escolhe o texto do idioma atual: L3({ pt, en, es }) */
const L3 = o => (o && typeof o === 'object' && 'pt' in o) ? (o[LANG] ?? o.pt) : o;

// ---- utilidades DOM ----
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
// ---- tradução: dicionário pt → [en, es] + padrões (preenchidos em i18n.js) ----
const I18N = { dict: Object.create(null), patterns: [] };
function tr(s) {
  if (LANG === 'pt' || s == null) return s;
  const str = String(s);
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(str);
  const core = m[2];
  if (!core) return str;
  const li = LANG === 'en' ? 0 : 1;
  const hit = I18N.dict[core];
  if (hit) return m[1] + hit[li] + m[3];
  for (const p of I18N.patterns) {
    const mm = core.match(p[0]);
    if (mm) return m[1] + p[1 + li].replace(/\$(\d)/g, (_, n) => tr(mm[n] ?? '')) + m[3];
  }
  return str;
}
/** traduz texto com **negrito**: tenta a frase inteira, depois cada trecho */
function trMd(s) {
  if (LANG === 'pt' || s == null) return s;
  const whole = tr(s);
  if (whole !== String(s)) return whole;
  return String(s).split(/(\*\*[^*]+\*\*)/).map(seg => seg.startsWith('**') && seg.endsWith('**') ? '**' + tr(seg.slice(2, -2)) + '**' : tr(seg)).join('');
}
const escRaw = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const esc = s => escRaw(tr(s));
const md = s => escRaw(trMd(s)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// ---- tempo ----
let PAUSED = false;
const sleep = ms => new Promise(res => {
  const step = () => (PAUSED ? setTimeout(step, 120) : res());
  setTimeout(step, ms / CONFIG.speed);
});
const T0 = Date.now();
function clock(offsetMin = 0) {
  const el = Math.floor((Date.now() - T0) / 60000) + offsetMin;
  const m = CONFIG.startClock[0] * 60 + CONFIG.startClock[1] + el;
  return `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
}
function clockSec() {
  const s = Math.floor((Date.now() - T0) / 1000);
  const base = (CONFIG.startClock[0] * 60 + CONFIG.startClock[1]) * 60 + s;
  const hh = Math.floor(base / 3600) % 24, mm = Math.floor(base / 60) % 60, ss = base % 60;
  return [hh, mm, ss].map(n => String(n).padStart(2, '0')).join(':');
}

// ---- barramento de eventos ----
const Hub = new EventTarget();
const on   = (type, fn) => Hub.addEventListener(type, e => fn(e.detail));
const fire = (type, detail) => Hub.dispatchEvent(new CustomEvent(type, { detail }));

// ---- estado compartilhado (Teams ⇄ Atlas ⇄ ServiceNow) ----
const S = {
  view: 'teams',
  theme: 'light',
  stage: 'welcome',      // welcome · awaitProblem · guidance · review · creating · open · inProgress · resolved · closed
  topic: null,
  ticket: null,          // incidente criado
  deflected: 0,
  apiCalls: 0,
  auto: false,
};

// ---- typewriter em input ----
async function typeInto(input, text, cps = 32) {
  input.focus();
  input.value = '';
  for (const ch of text) {
    input.value += ch;
    input.dispatchEvent(new Event('input'));
    await sleep(1000 / cps * (ch === ' ' ? 0.6 : 1) * (0.7 + Math.random() * 0.6));
  }
}

// ---- sons (Web Audio, sem arquivos) ----
const Sound = {
  on: true,
  ctx: null,
  init() {
    if (!this.ctx) { try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(f, t0, dur, vol = 0.1, type = 'sine') {
    const c = this.ctx, t = c.currentTime + t0;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  },
  play(name) {
    if (!this.on) return;
    this.init();
    if (!this.ctx) return;
    const fx = {
      notify: () => { this.tone(1046.5, 0, .32, .12); this.tone(1568, .1, .5, .1); },
      send: () => { this.tone(620, 0, .07, .05, 'triangle'); this.tone(930, .035, .09, .045, 'triangle'); },
      receive: () => this.tone(880, 0, .1, .035),
      success: () => [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, i * .075, .32, .07)),
      alert: () => { this.tone(740, 0, .16, .07, 'triangle'); this.tone(587, .14, .26, .06, 'triangle'); },
      click: () => this.tone(1500, 0, .025, .025, 'square'),
      tap: () => this.tone(1200, 0, .05, .04),
    };
    fx[name]?.();
  },
};
['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, () => Sound.init(), { once: true }));

// ---- música ambiente generativa (sem arquivos, sem direitos autorais) ----
const Music = {
  mode: 'off',
  volume: 0.5,
  styles: {
    calm: { label: 'Ambiente calmo', bpm: 66, barsPerChord: 2,
      chords: [[57, 64, 67, 71], [53, 60, 64, 69], [48, 55, 60, 64], [55, 62, 65, 71]] },
    tech: { label: 'Tech suave', bpm: 98, barsPerChord: 1, arp: true, beat: true,
      chords: [[45, 57, 60, 64], [41, 53, 57, 60], [48, 55, 60, 67], [43, 55, 59, 62]] },
  },
  midi: m => 440 * Math.pow(2, (m - 69) / 12),

  start(mode) {
    this.stop(true);
    if (mode === 'off') { this.mode = 'off'; return; }
    Sound.init();
    const c = Sound.ctx;
    if (!c) return;
    this.mode = mode;
    const st = this.styles[mode];
    // cadeia: soma → filtro → delay (espaço) → master
    const master = c.createGain(); master.gain.setValueAtTime(0.0001, c.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.0001, 0.22 * this.volume), c.currentTime + 2.5);
    const filter = c.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = mode === 'calm' ? 1100 : 1600; filter.Q.value = 0.6;
    const lfo = c.createOscillator(), lfoG = c.createGain(); lfo.frequency.value = 0.07; lfoG.gain.value = 450; lfo.connect(lfoG).connect(filter.frequency); lfo.start();
    const delay = c.createDelay(1.5), fb = c.createGain(), wet = c.createGain();
    delay.delayTime.value = 60 / st.bpm * 0.75; fb.gain.value = 0.32; wet.gain.value = 0.28;
    filter.connect(master); filter.connect(delay); delay.connect(fb).connect(delay); delay.connect(wet).connect(master);
    master.connect(c.destination);
    this.g = { master, filter, lfo };
    const beat = 60 / st.bpm;
    let next = c.currentTime + 0.1, step = 0;
    const sched = () => {
      while (next < c.currentTime + 0.6) {
        const bar = Math.floor(step / 8), chord = st.chords[Math.floor(bar / st.barsPerChord) % st.chords.length];
        const t = next;
        if (step % (8 * st.barsPerChord) === 0) this.pad(chord, t, beat * 4 * st.barsPerChord);
        if (st.arp) this.pluck(this.midi(chord[[0, 1, 2, 3, 2, 1, 3, 2][step % 8]] + 12), t, 0.09);
        else if (step % 2 === 0 && Math.random() < 0.28) this.pluck(this.midi(chord[1 + Math.floor(Math.random() * 3)] + 24), t, 0.05, 1.6);
        if (st.beat) {
          if (step % 4 === 0) this.kick(t);
          if (step % 2 === 1) this.hat(t);
        }
        next += beat / 2; step++;
      }
    };
    sched();
    this.timer = setInterval(sched, 150);
  },

  pad(chord, t, dur) {
    const c = Sound.ctx;
    chord.forEach((m, i) => {
      [-6, 6].forEach(det => {
        const o = c.createOscillator(), g = c.createGain();
        o.type = i === 0 ? 'triangle' : 'sawtooth';
        o.frequency.value = this.midi(i === 0 ? m - 12 : m); o.detune.value = det;
        const v = (i === 0 ? 0.09 : 0.035);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(v, t + Math.min(1.8, dur * 0.3));
        g.gain.setValueAtTime(v, t + dur * 0.75);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.8);
        o.connect(g).connect(this.g.filter);
        o.start(t); o.stop(t + dur + 1);
      });
    });
  },
  pluck(f, t, vol, decay = 0.45) {
    const c = Sound.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
    o.connect(g).connect(this.g.filter); o.start(t); o.stop(t + decay + 0.05);
  },
  kick(t) {
    const c = Sound.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    g.gain.setValueAtTime(0.28, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g).connect(this.g.master); o.start(t); o.stop(t + 0.32);
  },
  hat(t) {
    const c = Sound.ctx;
    if (!this.noise) { const b = c.createBuffer(1, c.sampleRate * 0.1, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.noise = b; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = 'highpass'; f.frequency.value = 7000;
    g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    s.connect(f).connect(g).connect(this.g.master); s.start(t); s.stop(t + 0.06);
  },

  setVolume(v) {
    this.volume = v;
    if (this.g && Sound.ctx) this.g.master.gain.setTargetAtTime(Math.max(0.0001, 0.22 * v), Sound.ctx.currentTime, 0.2);
  },

  stop(instant) {
    clearInterval(this.timer); this.timer = null;
    if (!this.g || !Sound.ctx) return;
    const { master, lfo } = this.g, c = Sound.ctx;
    master.gain.cancelScheduledValues(c.currentTime);
    master.gain.setTargetAtTime(0.0001, c.currentTime, instant ? 0.05 : 0.5);
    setTimeout(() => { try { master.disconnect(); lfo.stop(); } catch { /* ok */ } }, instant ? 300 : 2500);
    this.g = null;
  },
};

// ---- cursor visível (modo apresentação) ----
const Cursor = {
  el: null, x: innerWidth / 2, y: innerHeight - 140,
  ensure() {
    if (!this.el) {
      this.el = h(`<div id="fake-cursor" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 2.5 19.5 13l-6.8 1.2 4 7.3-2.6 1.4-4-7.4L5 20z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg><i></i></div>`);
      document.body.appendChild(this.el);
      this.el.style.transform = `translate(${this.x}px, ${this.y}px)`;
    }
    this.el.classList.add('on');
  },
  hide() { this.el?.classList.remove('on'); },
  async moveTo(target, fx = 0.5, fy = 0.5) {
    if (!target) return;
    this.ensure();
    const r = target.getBoundingClientRect();
    const x = r.left + Math.min(r.width * fx, 140), y = r.top + r.height * fy;
    const ms = Math.min(950, 260 + Math.hypot(x - this.x, y - this.y) * 0.55) / CONFIG.speed;
    this.el.style.transition = `transform ${ms}ms cubic-bezier(.35,.7,.2,1)`;
    this.el.style.transform = `translate(${x}px, ${y}px)`;
    this.x = x; this.y = y;
    await new Promise(r => setTimeout(r, ms + 40));
  },
  click() {
    if (!this.el) return;
    this.el.classList.remove('click'); void this.el.offsetWidth; this.el.classList.add('click');
    Sound.play('click');
  },
};

// ---- rola só o contêiner com scroll mais próximo (não desloca os painéis) ----
function reveal(el) {
  let p = el.parentElement;
  while (p && p !== document.body) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && p.scrollHeight > p.clientHeight) break;
    p = p.parentElement;
  }
  if (!p || p === document.body) return;
  const r = el.getBoundingClientRect(), pr = p.getBoundingClientRect();
  if (r.top < pr.top + 12) p.scrollBy({ top: r.top - pr.top - 60, behavior: 'smooth' });
  else if (r.bottom > pr.bottom - 12) p.scrollBy({ top: r.bottom - pr.bottom + 60, behavior: 'smooth' });
}

// ---- clique "visível" (modo apresentação) ----
async function press(el) {
  if (!el) return;
  reveal(el);
  await sleep(300);
  if (S.auto) { await Cursor.moveTo(el); Cursor.click(); }
  el.classList.add('is-pressing');
  await sleep(420);
  el.classList.remove('is-pressing');
  el.click();
}

// ---- formatação ----
const fmt = n => n.toLocaleString(LOCALE);

// ---- ícones (traço 1.75, 24×24) ----
const ICONS = {
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  team: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  files: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v5h6"/>',
  apps: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M17.5 14v7M14 17.5h7"/>',
  headset: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/><path d="M18 17v1a3 3 0 0 1-3 3h-3"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/>',
  clip: '<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  network: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3h14v3M12 8v5"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevL: '<path d="m15 18-6-6 6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
  printer: '<path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  hangup: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91"/><path d="M23 1 1 23"/>',
  folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
  thumbUp: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88z"/>',
  thumbDown: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6M10 14 21 3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  alert: '<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  split: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>',
  userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 6-6h2"/><path d="M19 13v6M16 16h6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  home: '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  video: '<path d="m22 8-6 4 6 4z"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  cpu: '<rect x="5" y="5" width="14" height="14" rx="2"/><path d="M9 9h6v6H9zM9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
  cloud: '<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.78A6 6 0 1 0 6 17.9V18"/><path d="M6 19h11.5"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M7 15h10"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  smile: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  mute: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5M12 3v12"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  compare: '<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3M12 2v20"/>',
};
function ic(name, size = 20, cls = '') {
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
}

// ---- avatar ----
const AV_COLORS = ['#5b5fc7', '#0f7b6c', '#c4314b', '#ca5010', '#8764b8', '#038387', '#986f0b', '#4f6bed'];
function avatar(initials, { size = 32, color, presence, img } = {}) {
  const c = color || AV_COLORS[[...initials].reduce((a, ch) => a + ch.charCodeAt(0), 0) % AV_COLORS.length];
  return `<span class="av" style="--s:${size}px;--c:${c}">${img || esc(initials)}${presence ? `<i class="presence ${presence}"></i>` : ''}</span>`;
}
