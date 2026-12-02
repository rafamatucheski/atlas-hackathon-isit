/* =========================================================
   Voz: fala → texto de verdade (Web Speech API, pt-BR)
   Sem microfone/permissão/internet → modo demonstração.
   ========================================================= */

const Voice = {
  rec: null,
  active: false,
  demoing: false,
  supported: !!(window.SpeechRecognition || window.webkitSpeechRecognition),

  toggle() { this.active ? this.stop() : this.start(); },

  ui(on, note = '') {
    const form = $('.tm-compose');
    form.classList.toggle('is-listening', on);
    $('.tm-voice')?.remove();
    if (!on) return;
    const bar = h(`<div class="tm-voice">
      <span class="vc-dot"></span>
      <span class="vc-wave">${'<i></i>'.repeat(14)}</span>
      <span class="vc-l"><b>Ouvindo…</b><small>${note || 'Fale naturalmente · clique no microfone para enviar'}</small></span>
      <span class="vc-time">0:00</span>
    </div>`);
    form.prepend(bar);
    const t0 = Date.now();
    this.timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const el = $('.vc-time'); if (el) el.textContent = `0:${String(s).padStart(2, '0')}`; else clearInterval(this.timer); }, 500);
  },

  start() {
    if (this.active) return;
    this.active = true;
    Sound.play('tap');
    const ta = $('.tm-compose textarea');
    ta.value = ''; ta.dispatchEvent(new Event('input'));
    if (!this.supported) return this.demo('Microfone indisponível neste navegador · modo demonstração');
    this.ui(true);
    const R = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    R.lang = LOCALE; R.interimResults = true; R.continuous = false; R.maxAlternatives = 1;
    let final = '', failed = false;
    R.onresult = e => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) final += r[0].transcript; else interim += r[0].transcript;
      }
      ta.value = (final + interim).trim();
      ta.dispatchEvent(new Event('input'));
    };
    R.onerror = e => {
      if (['not-allowed', 'service-not-allowed', 'network', 'audio-capture'].includes(e.error)) {
        failed = true;
        this.rec = null;
        this.demo(e.error === 'network' ? 'Sem internet para reconhecer a voz · modo demonstração' : 'Microfone sem permissão · modo demonstração');
      }
    };
    R.onend = () => { if (!failed && !this.demoing) this.finish(ta.value.trim()); };
    try { R.start(); this.rec = R; } catch { this.demo('Não foi possível iniciar o microfone · modo demonstração'); }
  },

  stop() {
    if (this.demoing) return;
    if (this.rec) this.rec.stop(); else this.finish($('.tm-compose textarea').value.trim());
  },

  finish(text) {
    this.active = false;
    clearInterval(this.timer);
    this.ui(false);
    if (!text) return;
    Integration.call({ from: 'teams', to: 'nexo', method: 'POST', path: '/speech/v1/recognize · ' + LOCALE, status: 200, ms: 160,
      note: `Áudio transcrito: “${text.slice(0, 60)}${text.length > 60 ? '…' : ''}”` });
    setTimeout(() => $('.tm-compose').requestSubmit(), 250);
  },

  /** simula a fala (garante a demo sem microfone) */
  async demo(note) {
    this.demoing = true;
    this.ui(true, note);
    const ta = $('.tm-compose textarea');
    const text = tr(Teams.conv !== 'nexo' ? 'Bora, time! Amanhã a gente arrasa 🚀'
      : S.stage === 'guidance' ? 'Ainda não resolveu, continua igual.'
      : S.stage === 'review' ? 'Pode abrir o chamado.'
      : 'Meu Outlook não envia e-mails desde hoje cedo, as mensagens ficam na caixa de saída.');
    await sleep(700);
    let acc = '';
    for (const w of text.split(' ')) { acc += (acc ? ' ' : '') + w; ta.value = acc; ta.dispatchEvent(new Event('input')); await sleep(150 + Math.random() * 90); }
    await sleep(500);
    this.demoing = false;
    this.finish(text);
  },
};
