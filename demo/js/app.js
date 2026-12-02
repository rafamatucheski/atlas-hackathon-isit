/* =========================================================
   App: visões, tema, som, atalhos, modo apresentação automático
   ========================================================= */

const store = {
  get(k, d) { try { return localStorage.getItem('nexo.' + k) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('nexo.' + k, v); } catch { /* sem storage */ } },
};

const VIEWS = [
  { id: 'before', label: 'Antes/Depois', icon: 'compare', key: '0' },
  { id: 'desktop', label: 'Computador', icon: 'monitor', key: '6' },
  { id: 'teams', label: 'Teams', icon: 'team', key: '1' },
  { id: 'split', label: 'Lado a lado', icon: 'split', key: '2' },
  { id: 'snow', label: 'ServiceNow', icon: 'layers', key: '3' },
  { id: 'dash', label: 'Gestor', icon: 'chart', key: '4' },
  { id: 'arch', label: 'Arquitetura', icon: 'network', key: '5' },
];

const App = {
  setView(v) {
    S.view = v;
    document.body.dataset.view = v;
    $$('.pv-btn').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    store.set('view', v);
    if (v === 'snow' || v === 'split') Snow.update();
    if (v === 'teams' || v === 'split') setTimeout(() => Teams.scrollBottom(true), 60);
    fire('view', v);
  },

  setTheme(t) {
    S.theme = t;
    document.body.dataset.theme = t;
    $('.pr-theme').innerHTML = ic(t === 'dark' ? 'sun' : 'moon', 17);
    store.set('theme', t);
  },

  setMusic(mode) {
    Music.start(mode);
    store.set('music', mode);
    this.renderSound();
  },

  setFx(on) {
    Sound.on = on;
    store.set('fx', on ? '1' : '0');
    this.renderSound();
  },

  renderSound() {
    const playing = Music.mode !== 'off';
    $('.pr-sound').innerHTML = ic(playing ? 'music' : (Sound.on ? 'volume' : 'mute'), 17);
    $('.pr-sound').classList.toggle('is-on', playing);
    $$('.snd-opt').forEach(b => b.classList.toggle('on', b.dataset.m === Music.mode));
    $('.snd-fx input').checked = Sound.on;
  },

  reset(scene) {
    try { sessionStorage.setItem('nexo.auto', scene || ''); } catch { /* ok */ }
    location.reload();
  },

  mountPresenter() {
    $('#presenter').innerHTML = `
      <div class="pr-auto-wrap">
        <button class="pr-auto" title="Apresentação automática (A)">${ic('play', 15)}<span>Apresentar</span></button>
        <button class="pr-stop" title="Parar apresentação (Esc)">${ic('x', 14)}</button>
        <button class="pr-more" title="Escolher cena">${ic('chevD', 14)}</button>
        <div class="pr-pop pr-scenes" hidden>
          <button data-scene="main"><b>${ic('play', 14)} Cena principal</b><small>Print do erro → chamado → ServiceNow → gestor <kbd>A</kbd></small></button>
          <button data-scene="unlock"><b>${ic('zap', 14)} Cena extra: desbloqueio automático</b><small>O Atlas resolve sozinho com MFA, sem técnico <kbd>S</kbd></small></button>
        </div>
      </div>
      <div class="pr-spd" role="radiogroup" aria-label="Velocidade" title="Velocidade (− / +)">${ic('clock', 13)}${SPEEDS.map(v => `<button data-speed="${v}" role="radio" class="${v === CONFIG.speed ? 'on' : ''}">${LANG === 'en' ? v : String(v).replace('.', ',')}×</button>`).join('')}</div>
      <span class="pr-sep"></span>
      <div class="pr-views">${VIEWS.map(v => `<button class="pv-btn" data-v="${v.id}" title="${v.label} (${v.key})">${ic(v.icon, 15)}<span>${v.label}</span></button>`).join('')}</div>
      <span class="pr-sep"></span>
      <div class="pr-lang" role="radiogroup" aria-label="Idioma">${['pt', 'en', 'es'].map(l => `<button data-l="${l}" class="${l === LANG ? 'on' : ''}" title="${{ pt: 'Português', en: 'English', es: 'Español' }[l]}">${l.toUpperCase()}</button>`).join('')}</div>
      <span class="pr-sep"></span>
      <div class="pr-snd-wrap">
        <button class="icon-btn sm pr-sound" title="Som e música (M)">${ic('volume', 17)}</button>
        <div class="pr-pop pr-snd" hidden>
          <div class="snd-h">${ic('music', 14)} Música ambiente</div>
          <button class="snd-opt" data-m="off"><i></i>Desligada</button>
          <button class="snd-opt" data-m="calm"><i></i>Ambiente calmo <small>pad suave, ideal para falar por cima</small></button>
          <button class="snd-opt" data-m="tech"><i></i>Tech suave <small>batida leve e arpejo</small></button>
          <label class="snd-vol">${ic('volume', 14)}<input type="range" min="0" max="1" step="0.05" value="${Music.volume}"></label>
          <label class="tgl snd-fx"><input type="checkbox" checked><i></i> Efeitos sonoros (notificações)</label>
        </div>
      </div>
      <button class="icon-btn sm pr-con" title="Integração ao vivo (I)">${ic('zap', 17)}</button>
      <button class="icon-btn sm pr-theme" title="Tema claro/escuro (D)">${ic('moon', 17)}</button>
      <button class="icon-btn sm pr-reset" title="Reiniciar demo (R)">${ic('refresh', 17)}</button>
      <a class="icon-btn sm pr-ref" href="../referencias/" target="_blank" rel="noopener" title="Referências técnicas e licenças">${ic('book', 17)}</a>
      <button class="icon-btn sm pr-help" title="Atalhos (?)">${ic('keyboard', 17)}</button>
      <button class="icon-btn sm pr-hide" title="Ocultar barra (H)">${ic('chevD', 17)}</button>`;

    $$('.pv-btn').forEach(b => b.onclick = () => this.setView(b.dataset.v));
    $$('.pr-lang button').forEach(b => b.onclick = () => this.setLang(b.dataset.l));
    $('.pr-auto').onclick = () => S.auto ? Auto.togglePause() : Auto.start('main');
    $('.pr-stop').onclick = () => Auto.stop();
    const pops = () => $$('.pr-pop');
    $('.pr-more').onclick = e => { e.stopPropagation(); const p = $('.pr-scenes'); const was = p.hidden; pops().forEach(x => x.hidden = true); p.hidden = !was; };
    $$('.pr-scenes [data-scene]').forEach(b => b.onclick = () => { $('.pr-scenes').hidden = true; Auto.start(b.dataset.scene); });
    $$('.pr-spd [data-speed]').forEach(b => b.onclick = e => { e.stopPropagation(); this.setSpeed(+b.dataset.speed); });
    $('.pr-sound').onclick = e => { e.stopPropagation(); const p = $('.pr-snd'); const was = p.hidden; pops().forEach(x => x.hidden = true); p.hidden = !was; };
    $$('.snd-opt').forEach(b => b.onclick = () => this.setMusic(b.dataset.m));
    $('.snd-vol input').oninput = e => { Music.setVolume(+e.target.value); store.set('vol', e.target.value); };
    $('.snd-fx input').onchange = e => this.setFx(e.target.checked);
    document.addEventListener('click', e => { if (!e.target.closest('.pr-pop, .pr-more, .pr-sound')) pops().forEach(x => x.hidden = true); });

    $('.pr-con').onclick = () => Integration.toggle();
    $('.pr-theme').onclick = () => this.setTheme(S.theme === 'dark' ? 'light' : 'dark');
    $('.pr-reset').onclick = () => this.reset();
    $('.pr-help').onclick = () => this.help();
    $('.pr-hide').onclick = () => this.toggleBar();

    // alça para trazer a barra de volta
    const handle = h(`<button id="pr-handle" title="Mostrar controles (H)">${ic('chevD', 14)}<span>Controles</span></button>`);
    document.body.appendChild(handle);
    handle.onclick = () => { document.body.classList.remove('pr-hidden'); wakePresenter(); };

    $('#help').innerHTML = `
      <div class="help-card">
        <header><b>${ic('keyboard', 16)} Atalhos da apresentação</b><button class="icon-btn sm">${ic('x', 16)}</button></header>
        <dl>
          <div><dt>A</dt><dd>Apresentação automática · cena principal</dd></div>
          <div><dt>S</dt><dd>Cena extra · desbloqueio automático de conta</dd></div>
          <div><dt>Espaço</dt><dd>Pausar / continuar a apresentação</dd></div>
          <div><dt>Esc</dt><dd>Parar a apresentação automática</dd></div>
          <div><dt>0 – 5</dt><dd>Antes/Depois · Teams · Lado a lado · ServiceNow · Gestor · Arquitetura</dd></div>
          <div><dt>− / +</dt><dd>Velocidade: 0,5× · 1× · 2× · 3× (também na barra)</dd></div>
          <div><dt>M</dt><dd>Música ambiente: desligada → calma → tech</dd></div>
          <div><dt>V</dt><dd>Falar com o Atlas por voz (microfone)</dd></div>
          <div><dt>PT · EN · ES</dt><dd>Idioma da demo (na barra de controles)</dd></div>
          <div><dt>I</dt><dd>Mostrar/ocultar a integração ao vivo</dd></div>
          <div><dt>D</dt><dd>Tema claro/escuro</dd></div>
          <div><dt>R</dt><dd>Reiniciar a demo</dd></div>
          <div><dt>H</dt><dd>Ocultar a barra de controles</dd></div>
        </dl>
        <p>Modo manual: clique em tudo normalmente. Dá para anexar print pelo clipe, colar com Ctrl+V ou arrastar uma imagem para o chat.</p>
      </div>`;
    $('#help').onclick = e => { if (e.target.id === 'help' || e.target.closest('header .icon-btn')) $('#help').hidden = true; };
  },

  help() { $('#help').hidden = !$('#help').hidden; },

  /** velocidade da apresentação (vale na hora, inclusive no meio da cena) */
  setSpeed(v) {
    CONFIG.speed = v; store.set('speed', String(v));
    $$('.pr-spd [data-speed]').forEach(x => { const on = +x.dataset.speed === v; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
  },
  stepSpeed(dir) {
    const i = SPEEDS.indexOf(CONFIG.speed);
    const next = i < 0 ? SPEEDS.find(s => s > CONFIG.speed) ?? SPEEDS[SPEEDS.length - 1] : SPEEDS[Math.min(SPEEDS.length - 1, Math.max(0, i + dir))];
    this.setSpeed(next); wakePresenter();
  },

  /** troca o idioma (recarrega a demo do início, mantendo visão/tema/som) */
  setLang(l) {
    if (l === LANG) return;
    store.set('lang', l);
    const u = new URL(location.href);
    u.searchParams.delete('lang');
    location.href = u.toString();
  },

  toggleBar() {
    const hide = !document.body.classList.contains('pr-hidden');
    document.body.classList.toggle('pr-hidden', hide);
    if (!hide) wakePresenter();
  },
};

// ---------------------------------------------------------------- apresentação automática
const Auto = {
  async start(scene = 'main') {
    const fresh = S.stage === 'awaitProblem' && !$$('.tm-log .msg.me').length;
    if (!fresh) return App.reset(scene);
    S.auto = true;
    document.body.classList.add('is-auto');
    $('.pr-auto').innerHTML = `${ic('pause', 15)}<span>Pausar</span>`;
    $('.pr-auto').title = 'Pausar / continuar (Espaço)';
    try { await (scene === 'unlock' ? this.unlockScript() : this.script()); } catch (e) { if (e !== 'stop') console.error(e); }
    this.stop();
  },

  stop() {
    S.auto = false; PAUSED = false;
    Cursor.hide();
    $$('.scene-ov').forEach(e => e.classList.add('out'));
    Roles.focus(null); Roles.setChapter(null);
    document.body.classList.remove('is-auto', 'is-paused');
    $('.pr-auto').innerHTML = `${ic('play', 15)}<span>Apresentar</span>`;
    $('.pr-auto').title = 'Apresentação automática (A)';
  },

  togglePause() {
    if (!S.auto) return;
    PAUSED = !PAUSED;
    document.body.dataset.paused = tr('❚❚  Pausado · Espaço para continuar');
    document.body.classList.toggle('is-paused', PAUSED);
    $('.pr-auto').innerHTML = PAUSED ? `${ic('play', 15)}<span>Continuar</span>` : `${ic('pause', 15)}<span>Pausar</span>`;
  },

  async ck(p) { await p; if (!S.auto) throw 'stop'; },
  async waitFor(cond, ms = 30000) {
    const t0 = Date.now();
    while (!cond()) { if (!S.auto) throw 'stop'; if (Date.now() - t0 > ms * 2) throw new Error('timeout'); await new Promise(r => setTimeout(r, 120)); }
  },

  async script() {
    const tp = TOPICS.outlook, w = (ms) => this.ck(sleep(ms));

    // 0. antes × depois
    App.setView('before');
    await w(6500);
    // 1a. prólogo no computador: erro no Outlook → print (Win+Shift+S) → abre o Teams
    await this.ck(Scene.show('user1', 2100, () => {
      Roles.focus('user');
      Teams.openConv('grp');          // o Teams está aberto em outra conversa
      App.setView('desktop');
    }));
    await w(1600);
    await this.ck(Desktop.play());
    App.setView('teams');
    await w(1600);

    // 1b. acha o Atlas, cola o print e descreve o problema
    await this.ck(Teams.findAtlas());
    await w(500);
    await this.ck(Teams.pasteSample());
    await this.ck(Teams.typeAndSend(tp.imagePrompt));
    await this.waitFor(() => S.stage === 'guidance');
    await w(2400);

    // 2. marca passos e diz que não resolveu
    const card = $$('.tm-log[data-conv="nexo"] .ac').pop();
    for (const b of $$('.ac-check', card).slice(0, 2)) { await this.ck(press(b)); await w(400); }
    await w(600);
    await this.ck(press($('[data-a="no"]', card)));
    await this.waitFor(() => S.stage === 'review');
    await w(4200);

    // 3. confirma o chamado
    await this.ck(press($('.ac-review:not(.is-locked) [data-a="ok"]')));
    await this.waitFor(() => S.stage === 'open');
    await w(1500);

    // 4. ServiceNow lado a lado — troca para o técnico
    await this.ck(Scene.show('tech', 2100, () => { Roles.focus('tech'); App.setView('split'); }));
    await w(3600);
    await this.ck(press($('.sn-rec-actions [data-a="assign"]')));
    await this.waitFor(() => S.stage === 'inProgress');
    await w(2600);

    // 5. técnico responde com Now Assist
    const sug = $('.sn-suggest');
    reveal(sug); await w(300);
    await Cursor.moveTo(sug); Cursor.click();
    sug.classList.add('is-pressing'); await w(380); sug.classList.remove('is-pressing');
    await this.ck(Snow.suggest());
    await w(700);
    await this.ck(press($('.sn-post')));
    await this.waitFor(() => Flow.techCommented);
    await w(2800);

    // 6. usuário confirma no Teams (destaque no lado do colaborador)
    Roles.focus('user');
    await w(1800);
    if (Teams.conv !== 'nexo') Teams.openConv('nexo');
    await this.ck(Teams.typeAndSend(tp.userReply));
    await w(2600);

    // 7. técnico resolve (destaque no lado do técnico)
    Roles.focus('tech');
    await w(1800);
    await this.ck(press($('.sn-rec-actions [data-a="resolve"]')));
    await w(1800);
    await this.ck(press($('.sn-resolve [data-a="confirm"]')));
    await this.waitFor(() => S.stage === 'resolved');
    await w(1600);

    // 8. avaliação — de volta ao colaborador
    await this.ck(Scene.show('user2', 2100, () => { Roles.focus('user'); App.setView('teams'); }));
    await w(2200);
    await this.ck(press($$('.ac-resolved .csat-b[data-v="5"]').pop()));
    await w(3000);

    // 9. painel do gestor + pergunta à IA — troca para o gestor
    await this.ck(Scene.show('mgr', 2100, () => { Roles.focus('mgr'); App.setView('dash'); }));
    await w(3000);
    await this.ck(AskAI.autoAsk(0));
    await w(2500);
    await this.ck(AskAI.autoApprove());
    await w(1500);
    Cursor.hide();
  },

  async unlockScript() {
    const tp = TOPICS.acesso, w = (ms) => this.ck(sleep(ms));
    await this.ck(Scene.show('unlock'));
    App.setView('teams'); Teams.openConv('nexo');
    await w(1200);
    await this.ck(Teams.typeAndSend(tp.prompt));
    await this.waitFor(() => S.stage === 'guidance');
    await w(2200);
    const card = $$('.tm-log[data-conv="nexo"] .ac').pop();
    await this.ck(press($('[data-a="act"]', card)));
    await this.waitFor(() => S.stage === 'closed', 40000);
    await w(2200);
    await this.ck(press($$('.ac-done .csat-b[data-v="5"]').pop()));
    await w(2500);
    Cursor.hide();
  },
};

// ---------------------------------------------------------------- atalhos
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || $('.start-ov')) return;
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = ['input', 'textarea', 'select'].includes(tag);
  // fora da apresentação automática, digitar no chat funciona normal
  if (typing && !S.auto) return;
  // durante a apresentação automática, o teclado vira "controle remoto" (nada é digitado no chat)
  if (S.auto) { e.preventDefault(); e.stopPropagation(); }
  const k = e.key.toLowerCase();
  if (k === ' ' || k === 'k') { if (S.auto) { e.preventDefault(); Auto.togglePause(); } return; }
  const v = VIEWS.find(x => x.key === k);
  if (v) return App.setView(v.id);
  if (k === 'a') return S.auto ? Auto.stop() : Auto.start('main');
  if (k === 's') return S.auto ? Auto.stop() : Auto.start('unlock');
  if (k === 'escape') { if ($('.modal-bg')) return $('.modal-bg').remove(); if (!$('#help').hidden) return ($('#help').hidden = true); if (S.auto) Auto.stop(); return; }
  if (k === '+' || k === '=') return App.stepSpeed(1);
  if (k === '-' || k === '_') return App.stepSpeed(-1);
  if (k === 'i') return Integration.toggle();
  if (k === 'd') return App.setTheme(S.theme === 'dark' ? 'light' : 'dark');
  if (k === 'm') { const order = ['off', 'calm', 'tech']; return App.setMusic(order[(order.indexOf(Music.mode) + 1) % 3]); }
  if (k === 'r') return App.reset();
  if (k === 'h') return App.toggleBar();
  if (k === 'v' && !S.auto && S.view !== 'dash' && S.view !== 'before') return Voice.toggle();
  if (k === '?' || k === '/') return App.help();
}, true);

// barra do apresentador some quando o mouse não está perto dela
let idleT;
function wakePresenter() {
  document.body.classList.remove('pr-idle');
  clearTimeout(idleT);
  idleT = setTimeout(() => {
    if ($('#presenter').matches(':hover') || $$('.pr-pop').some(p => !p.hidden)) wakePresenter();
    else document.body.classList.add('pr-idle');
  }, 2600);
}
document.addEventListener('mousemove', e => { if (e.clientY > innerHeight - 110 && !document.body.classList.contains('pr-hidden')) wakePresenter(); });

// ---------------------------------------------------------------- início
(function init() {
  wakePresenter();
  const q = new URLSearchParams(location.search);
  CONFIG.speed = +(q.get('speed') || store.get('speed', '0.5')) || 0.5;
  Sound.on = store.get('fx', '1') === '1';
  Music.volume = +store.get('vol', '0.5');
  Integration.mount();
  Teams.mount();
  Snow.mount();
  Dash.mount();
  Before.mount();
  Arch.mount();
  Desktop.mount();
  Roles.render();
  App.mountPresenter();
  App.renderSound();
  App.setTheme(q.get('theme') || store.get('theme', 'light'));
  App.setView(q.get('view') || store.get('view', 'teams'));
  Flow.start();

  // música escolhida antes: volta a tocar no primeiro clique/tecla (regra do navegador)
  const savedMusic = store.get('music', 'off');
  if (savedMusic !== 'off') {
    const resume = () => { if (Music.mode === 'off') App.setMusic(savedMusic); };
    document.addEventListener('pointerdown', resume, { once: true });
    document.addEventListener('keydown', resume, { once: true });
  }

  // modo foto (?snap=desktop|guidance|review|split|dash): roda a cena e congela no momento escolhido
  const snap = q.get('snap');
  if (snap) {
    document.body.classList.add('snap');
    CONFIG.speed = +(q.get('speed') || 4);
    const until = {
      desktop: () => { const d = $('#pane-desktop .ol-dialog'); return d && !d.hidden; },
      guidance: () => S.stage === 'guidance' && $('.ac-ask.is-shown'),
      review: () => S.stage === 'review',
      split: () => Flow.techCommented && S.view === 'split' && $$('.sn-act.k-comment').length > 0,
      dash: () => $('.plan-go.is-done'),
    }[snap];
    setTimeout(() => Auto.start('main'), 300);
    const t = setInterval(() => {
      if (until && until()) {
        PAUSED = true; clearInterval(t);
        setTimeout(() => {
          if (snap === 'guidance') { const v = $('.ac-vision'); const sc = $('.tm-scroll'); if (v && sc) { sc.style.scrollBehavior = 'auto'; sc.scrollTop += v.getBoundingClientRect().top - sc.getBoundingClientRect().top - 70; } }
          if (snap === 'dash') { const p = $('.db-ask'); const db = $('.db'); if (p && db) db.scrollTop = p.offsetTop - 16; }
          if (snap === 'split' || snap === 'review') { const sc = $('.tm-scroll'); if (sc) sc.scrollTop = sc.scrollHeight; }
          if (snap === 'split') { const r = $('.sn-record'); if (r) r.scrollTop = 0; }
          document.body.classList.add('snap-ready');
        }, 400);
      }
    }, 50);
  }

  let scene = '';
  try { scene = sessionStorage.getItem('nexo.auto') || ''; sessionStorage.removeItem('nexo.auto'); } catch { /* ok */ }
  if (scene) {
    // o navegador só libera áudio depois de um clique: pede um "começar" antes de rodar
    const ov = h(`<div class="start-ov"><button class="start-btn">${ic('play', 22)}<span>Começar apresentação</span><small>${scene === 'unlock' ? 'Cena extra · desbloqueio automático' : 'Cena principal'} · clique ou Enter</small></button></div>`);
    document.body.appendChild(ov);
    const go = () => { ov.remove(); document.removeEventListener('keydown', key); Sound.init(); Auto.start(scene); };
    const key = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
    $('.start-btn', ov).onclick = go;
    document.addEventListener('keydown', key);
  }
})();
