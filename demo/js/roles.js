/* =========================================================
   Papéis: deixa claro QUEM está na tela (colaborador, técnico,
   gestor) + cartões de transição entre capítulos
   ========================================================= */

const ROLES = {
  intro: { icon: 'compare', color: '#6b6b80', label: { pt: 'Abertura', en: 'Opening', es: 'Apertura' }, who: { pt: 'Antes × Depois', en: 'Before × After', es: 'Antes × Después' } },
  user: { icon: 'user', color: '#5b5fc7', label: { pt: 'Colaborador', en: 'Employee', es: 'Colaborador' }, who: () => CONFIG.user.full, app: 'Microsoft Teams', initials: () => CONFIG.user.initials },
  userpc: { icon: 'monitor', color: '#5b5fc7', label: { pt: 'Colaborador', en: 'Employee', es: 'Colaborador' }, who: () => CONFIG.user.full, app: { pt: 'Computador · Outlook', en: 'Computer · Outlook', es: 'Computadora · Outlook' }, initials: () => CONFIG.user.initials },
  tech: { icon: 'headset', color: '#1b6e5a', label: { pt: 'Técnico de TI', en: 'IT technician', es: 'Técnico de TI' }, who: () => CONFIG.tech.full, app: 'ServiceNow', initials: () => CONFIG.tech.initials },
  mgr: { icon: 'chart', color: '#c25a12', label: { pt: 'Gestor de TI', en: 'IT manager', es: 'Gestor de TI' }, who: () => 'Mauricio Sguario', app: { pt: 'Painel do gestor', en: 'Manager dashboard', es: 'Panel del gestor' }, initials: () => 'MS' },
  arch: { icon: 'network', color: '#2f6fc0', label: { pt: 'Como funciona', en: 'How it works', es: 'Cómo funciona' }, who: { pt: 'Arquitetura de referência', en: 'Reference architecture', es: 'Arquitectura de referencia' } },
};
const VIEW_ROLES = { before: ['intro'], desktop: ['userpc'], teams: ['user'], split: ['user', 'tech'], snow: ['tech'], dash: ['mgr'], arch: ['arch'] };

const CHAPTERS = [
  { role: 'user', t: { pt: 'Colaborador pede ajuda', en: 'Employee asks for help', es: 'El colaborador pide ayuda' } },
  { role: 'tech', t: { pt: 'Técnico resolve', en: 'Technician solves it', es: 'El técnico resuelve' } },
  { role: 'user', t: { pt: 'Colaborador avalia', en: 'Employee rates it', es: 'El colaborador califica' } },
  { role: 'mgr', t: { pt: 'Gestor acompanha', en: 'Manager follows up', es: 'El gestor da seguimiento' } },
];

const SCENES = {
  user1: { ch: 0, role: 'user',
    title: { pt: 'Você é o colaborador', en: 'You are the employee', es: 'Eres el colaborador' },
    sub: { pt: 'Rafael tenta enviar um e-mail e o Outlook dá erro. Ele tira um print e pede ajuda ao Atlas, direto no Teams.', en: 'Rafael tries to send an email and Outlook throws an error. He takes a screenshot and asks Atlas for help, right in Teams.', es: 'Rafael intenta enviar un correo y Outlook da error. Toma una captura y le pide ayuda a Atlas, directo en Teams.' } },
  tech: { ch: 1, role: 'tech',
    title: { pt: 'Agora você é o técnico', en: 'Now you are the technician', es: 'Ahora eres el técnico' },
    sub: { pt: 'Lucas recebe o chamado no ServiceNow já com print, tentativas e histórico — e responde sem precisar ligar para ninguém.', en: 'Lucas gets the ticket in ServiceNow with screenshot, attempts and history — and replies without calling anyone.', es: 'Lucas recibe el ticket en ServiceNow con captura, intentos e historial — y responde sin llamar a nadie.' } },
  user2: { ch: 2, role: 'user',
    title: { pt: 'De volta ao colaborador', en: 'Back to the employee', es: 'De vuelta al colaborador' },
    sub: { pt: 'Rafael recebe a solução no Teams e avalia o atendimento em um toque.', en: 'Rafael gets the fix in Teams and rates the support with one tap.', es: 'Rafael recibe la solución en Teams y califica la atención con un toque.' } },
  mgr: { ch: 3, role: 'mgr',
    title: { pt: 'Agora você é o gestor', en: 'Now you are the manager', es: 'Ahora eres el gestor' },
    sub: { pt: 'Mauricio vê os resultados ao vivo e pergunta à IA o que fazer a seguir.', en: 'Mauricio sees results live and asks the AI what to do next.', es: 'Mauricio ve los resultados en vivo y le pregunta a la IA qué hacer después.' } },
  unlock: { ch: null, role: 'user',
    title: { pt: 'Cena extra · você é o colaborador', en: 'Extra scene · you are the employee', es: 'Escena extra · eres el colaborador' },
    sub: { pt: 'A conta de Rafael bloqueou. O Atlas vai resolver sozinho, sem técnico.', en: 'Rafael\'s account got locked. Atlas will fix it on its own, no technician.', es: 'La cuenta de Rafael se bloqueó. Atlas lo va a resolver solo, sin técnico.' } },
};

const ROLE_UI = {
  chapter: { pt: 'Capítulo {n} de {t}', en: 'Chapter {n} of {t}', es: 'Capítulo {n} de {t}' },
  now: { pt: 'agora', en: 'now', es: 'ahora' },
};

const Roles = {
  chapter: null,
  focusRole: null,

  val(v) { return typeof v === 'function' ? v() : L3(v); },

  chip(key, side = '') {
    const r = ROLES[key];
    return `<span class="role-chip ${side}" data-role="${key}" style="--rc:${r.color}">
      <i class="role-ic">${ic(r.icon, 14)}</i>
      <b>${esc(this.val(r.label))}</b>
      <span>${esc(this.val(r.who))}${r.app ? ` · ${esc(this.val(r.app))}` : ''}</span>
      <em class="role-now">${L3(ROLE_UI.now)}</em>
    </span>`;
  },

  render() {
    const bar = $('#rolebar');
    if (!bar) return;
    const roles = VIEW_ROLES[S.view] || [];
    const split = S.view === 'split';
    bar.className = split ? 'is-split' : '';
    bar.innerHTML = `
      <div class="role-chips">${split ? `<div class="rb-l">${this.chip('user')}</div><div class="rb-r">${this.chip('tech')}</div>` : this.chip(roles[0])}</div>
      ${this.chapter != null ? `<ol class="role-chapters">${CHAPTERS.map((c, i) => `<li class="${i < this.chapter ? 'done' : i === this.chapter ? 'cur' : ''}" style="--rc:${ROLES[c.role].color}"><i>${i + 1}</i><span>${esc(L3(c.t))}</span></li>`).join('')}</ol>` : ''}`;
    this.applyFocus();
  },

  /** destaca quem está agindo agora (útil na visão lado a lado) */
  focus(role) {
    this.focusRole = role;
    this.applyFocus();
  },
  applyFocus() {
    const r = this.focusRole;
    document.body.dataset.focus = (S.view === 'split' && r) ? r : '';
    $$('#rolebar .role-chip').forEach(c => c.classList.toggle('is-now', !!r && c.dataset.role === r));
  },

  setChapter(n) { this.chapter = n; this.render(); },
};

/** cartão de transição entre papéis (bloqueia ~2,5 s; respeita pausa) */
const Scene = {
  /** ms: tempo do cartão (×1/velocidade) · during: troca a tela por trás do cartão */
  async show(key, ms = 2100, during) {
    const sc = SCENES[key], r = ROLES[sc.role];
    if (sc.ch != null) Roles.setChapter(sc.ch);
    const el = h(`<div class="scene-ov" style="--rc:${r.color}">
      <div class="scene-card">
        ${sc.ch != null ? `<small class="scene-kicker">${L3(ROLE_UI.chapter).replace('{n}', sc.ch + 1).replace('{t}', CHAPTERS.length)}</small>` : ''}
        <span class="scene-av">${r.initials ? esc(r.initials()) : ic(r.icon, 30)}<i>${ic(r.icon, 14)}</i></span>
        <h2>${esc(L3(sc.title))}</h2>
        <div class="scene-who"><b>${esc(Roles.val(r.who))}</b>${r.app ? `<span>${esc(Roles.val(r.app))}</span>` : ''}</div>
        <p>${esc(L3(sc.sub))}</p>
        ${sc.ch != null ? `<ol class="scene-steps">${CHAPTERS.map((c, i) => `<li class="${i < sc.ch ? 'done' : i === sc.ch ? 'cur' : ''}" style="--c:${ROLES[c.role].color}"><i></i><span>${esc(L3(c.t))}</span></li>`).join('')}</ol>` : ''}
      </div>
    </div>`);
    document.body.appendChild(el);
    Sound.play('tap');
    await sleep(ms * 0.45);
    if (during) during();          // a tela muda enquanto o cartão está visível
    await sleep(ms * 0.55);
    el.classList.add('out');
    setTimeout(() => el.remove(), 900);
    await new Promise(res => setTimeout(res, 600));
  },
};

on('view', () => Roles.render());
