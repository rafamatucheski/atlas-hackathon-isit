/* =========================================================
   Telas simuladas do Teams: Equipes, Calendário, Chamadas,
   OneDrive e Apps (+ chamadas e reuniões). Tudo fictício.
   ========================================================= */

// texto no idioma da demo: T('pt', 'en', 'es')
const T = (pt, en, es) => LANG === 'en' ? (en ?? pt) : LANG === 'es' ? (es ?? pt) : pt;
const e3 = s => escRaw(s);

const ME_AV = (s = 32) => avatar(CONFIG.user.initials, { size: s, color: '#5b5fc7' });
const whoName = id => id === 'me' ? CONFIG.user.full : id === 'atlas' ? 'Atlas' : id === 'tech' ? CONFIG.tech.full : PEOPLE[id]?.name || id;
const whoAv = (id, s = 32) => id === 'atlas' ? nexoAv(s) : id === 'me' ? ME_AV(s) : id === 'tech' ? avatar(CONFIG.tech.initials, { size: s }) : PEOPLE[id] ? personAv(id, s, false) : avatar(String(id).slice(0, 2).toUpperCase(), { size: s });

// ---------------------------------------------------------------- dados
const TEAMS_DATA = [
  { id: 'ti', name: T('TI · Service Desk', 'IT · Service Desk', 'TI · Service Desk'), ini: 'TI', color: '#5b5fc7',
    channels: [{ id: 'geral', name: T('Geral', 'General', 'General') }, { id: 'inc', name: T('Incidentes', 'Incidents', 'Incidentes') }, { id: 'kb', name: T('Base de conhecimento', 'Knowledge base', 'Base de conocimiento') }] },
  { id: 'hack', name: 'Hackathon IS IT', ini: 'HK', color: '#c4314b',
    channels: [{ id: 'geral', name: T('Geral', 'General', 'General') }, { id: 'pitch', name: 'Pitch' }] },
  { id: 'com', name: T('Comercial SP', 'Sales SP', 'Comercial SP'), ini: 'CO', color: '#038387',
    channels: [{ id: 'geral', name: T('Geral', 'General', 'General') }, { id: 'metas', name: T('Metas 2027', '2027 goals', 'Metas 2027') }] },
];

const POSTS = {
  'ti/geral': [
    { who: 'atlas', t: '09:30', title: T('Incidente em massa detectado · Exchange Online', 'Major incident detected · Exchange Online', 'Incidente masivo detectado · Exchange Online'),
      text: T('14 pessoas relataram e-mails presos na Caixa de Saída em 30 minutos. Abri o INC0010231, vinculei os chamados e avisei os afetados no Teams.', '14 people reported emails stuck in the Outbox within 30 minutes. I opened INC0010231, linked the tickets and notified those affected in Teams.', '14 personas reportaron correos atascados en la Bandeja de salida en 30 minutos. Abrí el INC0010231, vinculé los tickets y avisé a los afectados en Teams.'),
      reacts: [['👏', 6], ['🚀', 3]], replies: [{ who: 'tech', t: '09:41', text: T('Correção do conector aplicada. Monitorando por 30 min.', 'Connector fix applied. Monitoring for 30 min.', 'Corrección del conector aplicada. Monitoreando 30 min.') }] },
    { who: 'tech', t: '08:15', text: T('Bom dia, time! Fila zerada no turno da noite 💪', 'Morning, team! Night shift cleared the queue 💪', '¡Buen día, equipo! Cola en cero en el turno noche 💪'), reacts: [['💪', 4]] },
  ],
  'ti/inc': [
    { who: 'atlas', t: '08:00', title: T('Resumo de ontem', 'Yesterday\'s summary', 'Resumen de ayer'),
      text: T('187 conversas · 64% resolvidas sem chamado · 1ª resposta em 3 min · CSAT 4,7.', '187 chats · 64% solved without a ticket · first reply in 3 min · CSAT 4.7.', '187 conversaciones · 64% resueltas sin ticket · 1ª respuesta en 3 min · CSAT 4,7.'), reacts: [['📈', 5]] },
  ],
  'ti/kb': [
    { who: 'atlas', t: '07:45', title: T('Artigos para revisar', 'Articles to review', 'Artículos para revisar'),
      text: T('KB0010981 (VPN) caiu para 68% de utilidade. Novo rascunho sugerido pelo Now Assist a partir de 3 chamados resolvidos.', 'KB0010981 (VPN) dropped to 68% helpful. New draft suggested by Now Assist from 3 resolved tickets.', 'KB0010981 (VPN) bajó a 68% de utilidad. Nuevo borrador sugerido por Now Assist a partir de 3 tickets resueltos.'),
      replies: [{ who: 'tech', t: '07:52', text: T('Peguei esse, reviso até o meio-dia.', 'On it, I\'ll review by noon.', 'Me encargo, lo reviso antes del mediodía.') }] },
  ],
  'hack/geral': [
    { who: 'KI', t: '08:22', text: T('Ensaio às 14h na sala Atlântico 🎤 Tragam o notebook carregado!', 'Rehearsal at 2pm in the Atlantic room 🎤 Bring a charged laptop!', 'Ensayo a las 14h en la sala Atlántico 🎤 ¡Traigan la notebook cargada!'), reacts: [['🙌', 5]] },
    { who: 'ER', t: '09:05', text: T('Deixei a demo no modo escuro para o projetor 🌙', 'Left the demo in dark mode for the projector 🌙', 'Dejé la demo en modo oscuro para el proyector 🌙'), reacts: [['😎', 3]] },
  ],
  'hack/pitch': [
    { who: 'JL', t: '08:40', text: T('Roteiro final revisado, está no OneDrive (Roteiro-demo.docx) ✅', 'Final script reviewed, it\'s on OneDrive (Roteiro-demo.docx) ✅', 'Guion final revisado, está en OneDrive (Roteiro-demo.docx) ✅'), reacts: [['✅', 4]] },
  ],
  'com/geral': [
    { who: 'MS', t: 'Ontem', text: T('Reunião de resultados sexta às 10h. Tragam os números do mês.', 'Results meeting Friday at 10am. Bring this month\'s numbers.', 'Reunión de resultados el viernes a las 10h. Traigan los números del mes.') },
  ],
  'com/metas': [
    { who: 'MS', t: '28/11', text: T('Metas 2027 publicadas na planilha do time. Qualquer dúvida, me chamem.', '2027 goals published in the team sheet. Ping me with questions.', 'Metas 2027 publicadas en la planilla del equipo. Cualquier duda, me avisan.') },
  ],
};

const FILES = [
  { id: 'f1', name: 'Pitch-Atlas.pptx', kind: 'pptx', by: 'KI', when: T('Hoje 07:58', 'Today 7:58', 'Hoy 07:58'), size: 4.8e6, shared: true },
  { id: 'f2', name: 'Arquitetura-Atlas.pdf', kind: 'pdf', by: 'me', when: T('Ontem', 'Yesterday', 'Ayer'), size: 1.2e6 },
  { id: 'f3', name: 'Roteiro-demo.docx', kind: 'docx', by: 'JL', when: T('Hoje 08:40', 'Today 8:40', 'Hoy 08:40'), size: 86e3, shared: true },
  { id: 'f4', name: 'Video-backup-demo.mp4', kind: 'mp4', by: 'RS', when: T('Hoje 09:31', 'Today 9:31', 'Hoy 09:31'), size: 212e6, shared: true },
  { id: 'f5', name: 'erro-faturaweb.png', kind: 'img', by: 'me', when: T('Hoje 09:15', 'Today 9:15', 'Hoy 09:15'), size: 148e3, src: UNKNOWN_PRINT },
  { id: 'f6', name: 'Orcamento-TI-2027.xlsx', kind: 'xlsx', by: 'MS', when: '28/11', size: 312e3, shared: true },
];
const fileIc = k => ({ pptx: ['P', '#c43e1c'], pdf: ['PDF', '#d13438'], docx: ['W', '#185abd'], xlsx: ['X', '#107c41'], mp4: ['▶', '#5c2e91'], img: ['🖼', '#0078d4'] }[k] || ['•', '#616161']);
const fmtSize = b => b >= 1e6 ? `${(b / 1e6).toFixed(1).replace('.', LANG === 'en' ? '.' : ',')} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`;

const CONTACTS = [
  { id: '4000', name: 'Service Desk', sub: T('Ramal 4000 · 24h', 'Ext. 4000 · 24/7', 'Interno 4000 · 24h'), sd: true },
  { id: 'lucas', name: CONFIG.tech.full, sub: CONFIG.tech.role },
  { id: 'MS', name: PEOPLE.MS.name, sub: PEOPLE.MS.role },
  { id: 'KI', name: PEOPLE.KI.name, sub: PEOPLE.KI.role },
  { id: 'MA', name: PEOPLE.MA.name, sub: PEOPLE.MA.role },
];
const CALL_LOG = [
  { id: 'lucas', kind: 'missed', when: '08:55' },
  { id: '4000', kind: 'in', when: T('Ontem · 2 min', 'Yesterday · 2 min', 'Ayer · 2 min') },
  { id: 'MS', kind: 'out', when: T('Ontem · 12 min', 'Yesterday · 12 min', 'Ayer · 12 min') },
];

// ---------------------------------------------------------------- módulo
const Apps = {
  cur: null,
  team: 'ti', channel: 'geral', teamTab: 'posts',
  folder: 'mine',
  week: 0,
  events: null,

  open(id) {
    this.cur = id;
    const v = $('.tm-appview');
    v.dataset.app = id;
    ({ teams: () => this.renderTeams(v), cal: () => this.renderCal(v), calls: () => this.renderCalls(v), files: () => this.renderFiles(v), apps: () => this.renderApps(v) }[id] || (() => {}))();
  },
  close() { this.cur = null; },
  note(title, text = '') { toast({ app: 'Microsoft Teams', title, text, ms: 3500 }); },

  // ============================================================ EQUIPES
  renderTeams(v) {
    const team = TEAMS_DATA.find(t => t.id === this.team), ch = team.channels.find(c => c.id === this.channel);
    v.innerHTML = `<div class="ap ap-teams">
      <aside class="ap-side">
        <div class="tm-side-head"><h2>${e3(T('Equipes', 'Teams', 'Equipos'))}</h2><div><button class="icon-btn sm" data-act="newteam" title="${e3(T('Ingressar ou criar equipe', 'Join or create a team', 'Unirse o crear equipo'))}">${ic('plus', 16)}</button></div></div>
        <div class="ap-tlist">${TEAMS_DATA.map(t => `
          <div class="ap-team">
            <div class="ap-team-h">${avatar(t.ini, { size: 28, color: t.color })}<b>${e3(t.name)}</b></div>
            ${t.channels.map(c => `<button class="ap-ch${t.id === this.team && c.id === this.channel ? ' on' : ''}" data-team="${t.id}" data-ch="${c.id}">${e3(c.name)}</button>`).join('')}
          </div>`).join('')}
        </div>
      </aside>
      <main class="ap-main">
        <header class="tm-head">
          <div class="tm-head-id">${avatar(team.ini, { size: 36, color: team.color })}<div><h1>${e3(ch.name)}</h1><small>${e3(team.name)}</small></div></div>
          <nav class="tm-tabs">${[['posts', T('Postagens', 'Posts', 'Publicaciones')], ['files', T('Arquivos', 'Files', 'Archivos')], ['notes', T('Notas', 'Notes', 'Notas')]].map(([k, l]) => `<button data-tt="${k}" class="${this.teamTab === k ? 'on' : ''}">${e3(l)}</button>`).join('')}</nav>
          <div class="tm-head-r"><button class="btn sm" data-act="meet">${ic('video', 15)} ${e3(T('Reunir', 'Meet', 'Reunirse'))}</button></div>
        </header>
        <div class="ap-scroll"></div>
      </main>
    </div>`;
    $$('.ap-ch', v).forEach(b => b.onclick = () => { this.team = b.dataset.team; this.channel = b.dataset.ch; this.teamTab = 'posts'; this.renderTeams(v); });
    $$('[data-tt]', v).forEach(b => b.onclick = () => { this.teamTab = b.dataset.tt; this.renderTeams(v); });
    $('[data-act="meet"]', v).onclick = () => this.meeting({ title: `${team.name} · ${ch.name}`, people: team.id === 'hack' ? GROUP_MEMBERS.slice(0, 4) : team.id === 'com' ? ['MS', 'MA'] : ['tech', 'MS'] });
    $('[data-act="newteam"]', v).onclick = () => this.note(T('Criar equipe', 'Create team', 'Crear equipo'), T('Nesta demo, as equipes já estão prontas 🙂', 'In this demo, teams are ready-made 🙂', 'En esta demo, los equipos ya están listos 🙂'));
    const body = $('.ap-scroll', v);
    if (this.teamTab === 'posts') this.renderPosts(body, `${team.id}/${ch.id}`);
    if (this.teamTab === 'files') this.renderFileTable(body, FILES.filter(f => f.shared), true);
    if (this.teamTab === 'notes') {
      body.innerHTML = `<div class="ap-notes"><h3>${e3(T('Notas do canal', 'Channel notes', 'Notas del canal'))}</h3><div class="ap-note" contenteditable="true">${e3(T('• Combinados do time\n• Links úteis\n• Clique aqui e escreva — é um bloco de notas da demo.', '• Team agreements\n• Useful links\n• Click here and type — it\'s a demo notepad.', '• Acuerdos del equipo\n• Links útiles\n• Haz clic aquí y escribe — es un bloc de notas de la demo.')).replace(/\n/g, '<br>')}</div></div>`;
    }
  },

  renderPosts(body, key) {
    const list = POSTS[key] || (POSTS[key] = []);
    body.innerHTML = `<div class="ap-posts">${list.map((p, i) => this.postHtml(p, i)).join('') || `<div class="ap-empty">${ic('chat', 22)}<b>${e3(T('Ninguém postou aqui ainda', 'No posts yet', 'Nadie publicó aquí todavía'))}</b><small>${e3(T('Comece a conversa!', 'Start the conversation!', '¡Empieza la conversación!'))}</small></div>`}</div>
      <div class="ap-newpost"><button class="btn primary sm" data-act="post">${ic('edit', 15)} ${e3(T('Iniciar uma postagem', 'Start a post', 'Iniciar una publicación'))}</button></div>`;
    body.scrollTop = 0;
    $$('.ap-react', body).forEach(b => b.onclick = () => {
      const p = list[+b.dataset.p], r = p.reacts[+b.dataset.r];
      r[1] += b.classList.toggle('mine') ? 1 : -1; b.lastChild.textContent = ` ${r[1]}`;
    });
    $$('[data-like]', body).forEach(b => b.onclick = () => {
      const p = list[+b.dataset.like]; p.reacts = p.reacts || [];
      const r = p.reacts.find(x => x[0] === '👍'); if (r) r[1]++; else p.reacts.push(['👍', 1]);
      this.renderPosts(body, key);
    });
    $$('[data-reply]', body).forEach(b => b.onclick = () => {
      const box = b.closest('.ap-post').querySelector('.ap-replybox');
      box.hidden = false; $('input', box).focus();
    });
    $$('.ap-replybox', body).forEach(f => f.onsubmit = e => {
      e.preventDefault(); const inp = $('input', f), txt = inp.value.trim(); if (!txt) return;
      const p = list[+f.dataset.p]; (p.replies = p.replies || []).push({ who: 'me', t: clock(), text: txt });
      Sound.play('send'); this.renderPosts(body, key);
    });
    $('[data-act="post"]', body).onclick = () => {
      const np = $('.ap-newpost', body);
      np.innerHTML = `<form class="ap-composer"><input name="title" placeholder="${e3(T('Assunto (opcional)', 'Subject (optional)', 'Asunto (opcional)'))}"><textarea name="text" rows="3" placeholder="${e3(T('Escreva sua postagem…', 'Write your post…', 'Escribe tu publicación…'))}"></textarea>
        <div><button type="button" class="btn sm" data-x>${e3(T('Cancelar', 'Cancel', 'Cancelar'))}</button><button class="btn primary sm">${ic('send', 14)} ${e3(T('Postar', 'Post', 'Publicar'))}</button></div></form>`;
      const f = $('form', np); $('textarea', f).focus();
      $('[data-x]', f).onclick = () => this.renderPosts(body, key);
      f.onsubmit = e => {
        e.preventDefault(); const text = f.text.value.trim(); if (!text) return;
        list.unshift({ who: 'me', t: clock(), title: f.title.value.trim(), text, reacts: [] });
        Sound.play('send'); this.renderPosts(body, key);
        setTimeout(() => { const p = list[0]; if (!p) return; (p.replies = p.replies || []).push({ who: key.startsWith('hack') ? 'ER' : key.startsWith('com') ? 'MS' : 'tech', t: clock(), text: T('Boa! 👍', 'Nice! 👍', '¡Bien! 👍') }); if (this.cur === 'teams') this.renderPosts(body, key); Sound.play('receive'); }, 2600 / CONFIG.speed);
      };
    };
  },

  postHtml(p, i) {
    return `<article class="ap-post">
      <div class="ap-post-av">${whoAv(p.who, 32)}</div>
      <div class="ap-post-b">
        <div class="ap-post-meta"><b>${e3(whoName(p.who))}</b><span>${e3(p.t)}</span>${p.who === 'atlas' ? `<span class="ai-tag">${ic('sparkle', 11)} ${e3(T('Gerado por IA', 'AI-generated', 'Generado por IA'))}</span>` : ''}</div>
        ${p.title ? `<h4>${e3(p.title)}</h4>` : ''}<p>${e3(p.text)}</p>
        ${p.reacts?.length ? `<div class="reacts">${p.reacts.map((r, j) => `<button class="ap-react" data-p="${i}" data-r="${j}">${r[0]}<span> ${r[1]}</span></button>`).join('')}</div>` : ''}
        ${(p.replies || []).map(r => `<div class="ap-reply">${whoAv(r.who, 24)}<div><b>${e3(whoName(r.who))}</b> <span>${e3(r.t)}</span><p>${e3(r.text)}</p></div></div>`).join('')}
        <div class="ap-post-act"><button data-like="${i}">${ic('thumbUp', 14)} ${e3(T('Curtir', 'Like', 'Me gusta'))}</button><button data-reply="${i}">${ic('chat', 14)} ${e3(T('Responder', 'Reply', 'Responder'))}</button></div>
        <form class="ap-replybox" data-p="${i}" hidden><input placeholder="${e3(T('Responder…', 'Reply…', 'Responder…'))}"><button class="icon-btn sm">${ic('send', 15)}</button></form>
      </div>
    </article>`;
  },

  // ============================================================ CALENDÁRIO
  monday(offset = 0) {
    const d = new Date(); d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7) + offset * 7);
    return d;
  },
  seedEvents() {
    const today = Math.min(4, (new Date().getDay() + 6) % 7);
    this.events = [
      ...[0, 1, 2, 3, 4].map(d => ({ id: `daily${d}`, week: '*', day: d, start: 9, dur: 0.25, title: T('Daily · Hackathon IS IT', 'Daily · Hackathon IS IT', 'Daily · Hackathon IS IT'), org: 'KI', people: GROUP_MEMBERS.slice(0, 5), color: 'c1' })),
      { id: 'e1', week: 0, day: today, start: 10.5, dur: 0.5, title: T('1:1 com Mauricio', '1:1 with Mauricio', '1:1 con Mauricio'), org: 'MS', people: ['MS'], color: 'c2' },
      { id: 'e2', week: 0, day: today, start: 14, dur: 1, title: T('Ensaio do pitch · Atlas', 'Pitch rehearsal · Atlas', 'Ensayo del pitch · Atlas'), org: 'KI', people: [...GROUP_MEMBERS.slice(0, 4), 'MS'], color: 'c3' },
      { id: 'e3', week: 0, day: Math.min(4, today + 1), start: 15, dur: 1, title: T('Hackathon IS IT · Apresentação final', 'Hackathon IS IT · Final pitch', 'Hackathon IS IT · Presentación final'), org: 'MA', people: ['MA', 'DD', 'MS', ...GROUP_MEMBERS.slice(0, 3)], color: 'c4' },
      { id: 'e4', week: 0, day: 0, start: 11, dur: 1, title: T('Revisão da arquitetura Atlas', 'Atlas architecture review', 'Revisión de la arquitectura Atlas'), org: 'DD', people: ['DD', 'MA', 'tech'], color: 'c2' },
      { id: 'e5', week: 0, day: 4, start: 10, dur: 1, title: T('Resultados Comercial SP', 'Sales SP results', 'Resultados Comercial SP'), org: 'MS', people: ['MS'], color: 'c5' },
      { id: 'e6', week: 0, day: 2, start: 16.5, dur: 0.5, title: T('Café com o Service Desk ☕', 'Coffee with the Service Desk ☕', 'Café con el Service Desk ☕'), org: 'tech', people: ['tech'], color: 'c1' },
    ];
  },
  renderCal(v) {
    if (!this.events) this.seedEvents();
    const mon = this.monday(this.week), H0 = 8, H1 = 19, PX = 52;
    const days = [0, 1, 2, 3, 4].map(i => { const d = new Date(mon); d.setDate(d.getDate() + i); return d; });
    const todayIdx = this.week === 0 ? (new Date().getDay() + 6) % 7 : -1;
    const [hh, mm] = clock().split(':').map(Number), nowH = hh + mm / 60;
    const fmtDay = d => d.toLocaleDateString(LOCALE, { weekday: 'short', day: '2-digit' });
    const range = `${days[0].toLocaleDateString(LOCALE, { day: '2-digit', month: 'long' })} – ${days[4].toLocaleDateString(LOCALE, { day: '2-digit', month: 'long', year: 'numeric' })}`;
    const evs = this.events.filter(e => e.week === '*' || e.week === this.week);
    const fmtH = h => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`;
    v.innerHTML = `<div class="ap ap-cal">
      <header class="ap-cal-top">
        <h2>${ic('calendar', 20)} ${e3(T('Calendário', 'Calendar', 'Calendario'))}</h2>
        <div class="ap-cal-nav"><button class="btn sm" data-act="today">${e3(T('Hoje', 'Today', 'Hoy'))}</button><button class="icon-btn sm" data-act="prev">${ic('chevL', 18)}</button><button class="icon-btn sm" data-act="next">${ic('chevR', 18)}</button><b>${e3(range)}</b></div>
        <div class="ap-cal-r"><button class="btn sm" data-act="meetnow">${ic('video', 15)} ${e3(T('Reunir agora', 'Meet now', 'Reunirse ahora'))}</button><button class="btn primary sm" data-act="new">${ic('plus', 15)} ${e3(T('Nova reunião', 'New meeting', 'Nueva reunión'))}</button></div>
      </header>
      <div class="ap-cal-grid" style="--px:${PX}px">
        <div class="ap-cal-head"><span></span>${days.map((d, i) => `<span class="${i === todayIdx ? 'today' : ''}">${e3(fmtDay(d))}</span>`).join('')}</div>
        <div class="ap-cal-body">
          <div class="ap-cal-hours">${Array.from({ length: H1 - H0 }, (_, i) => `<span>${String(H0 + i).padStart(2, '0')}:00</span>`).join('')}</div>
          ${days.map((d, i) => `<div class="ap-cal-day${i === todayIdx ? ' today' : ''}" data-day="${i}">
            ${Array.from({ length: H1 - H0 }, (_, k) => `<i class="slot" data-h="${H0 + k}"></i>`).join('')}
            ${evs.filter(e => e.day === i).map(e => `<button class="ap-ev ${e.color}${e.dur < 0.75 ? ' short' : ''}" data-ev="${e.id}" style="top:${(e.start - H0) * PX}px;height:${Math.max(22, e.dur * PX - 3)}px"><b>${e3(e.title)}</b><small>${fmtH(e.start)}${e.dur < 0.75 ? '' : ` – ${fmtH(e.start + e.dur)}`}</small></button>`).join('')}
            ${i === todayIdx && nowH >= H0 && nowH <= H1 ? `<span class="ap-now" style="top:${(nowH - H0) * PX}px"></span>` : ''}
          </div>`).join('')}
        </div>
      </div>
      <aside class="ap-ev-detail" hidden></aside>
    </div>`;
    $('[data-act="today"]', v).onclick = () => { this.week = 0; this.renderCal(v); };
    $('[data-act="prev"]', v).onclick = () => { this.week--; this.renderCal(v); };
    $('[data-act="next"]', v).onclick = () => { this.week++; this.renderCal(v); };
    $('[data-act="meetnow"]', v).onclick = () => this.meeting({ title: T('Reunião instantânea', 'Instant meeting', 'Reunión instantánea'), people: [] });
    $('[data-act="new"]', v).onclick = () => this.newEvent(v, { day: Math.max(0, todayIdx), start: Math.min(17, Math.ceil(nowH)) });
    $$('.slot', v).forEach(s => s.ondblclick = () => this.newEvent(v, { day: +s.parentElement.dataset.day, start: +s.dataset.h }));
    $$('.ap-ev', v).forEach(b => b.onclick = () => this.eventDetail(v, this.events.find(e => e.id === b.dataset.ev), fmtH));
    const body = $('.ap-cal-body', v); body.scrollTop = Math.max(0, (Math.min(nowH, 17) - H0 - 1) * PX);
  },
  eventDetail(v, e, fmtH) {
    const d = $('.ap-ev-detail', v);
    d.hidden = false;
    d.innerHTML = `<button class="icon-btn sm ap-x">${ic('x', 16)}</button>
      <span class="ap-ev-chip ${e.color}"></span><h3>${e3(e.title)}</h3>
      <p class="muted">${ic('clock', 13)} ${fmtH(e.start)} – ${fmtH(e.start + e.dur)} · ${e3(T('Reunião do Microsoft Teams', 'Microsoft Teams meeting', 'Reunión de Microsoft Teams'))}</p>
      <div class="ap-ev-org">${whoAv(e.org, 28)}<span><b>${e3(whoName(e.org))}</b><small>${e3(T('Organizador', 'Organizer', 'Organizador'))}</small></span></div>
      <h5>${e3(T('Participantes', 'Attendees', 'Participantes'))} (${e.people.length + 1})</h5>
      <div class="ap-ev-people">${['me', ...e.people].map(p => `<span>${whoAv(p, 24)} ${e3(whoName(p))}</span>`).join('')}</div>
      <div class="ap-ev-rsvp">${[['yes', T('Aceitar', 'Accept', 'Aceptar')], ['maybe', T('Talvez', 'Tentative', 'Quizás')], ['no', T('Recusar', 'Decline', 'Rechazar')]].map(([k, l]) => `<button class="btn sm${e.rsvp === k ? ' is-chosen' : ''}" data-rsvp="${k}">${e3(l)}</button>`).join('')}</div>
      <div class="ap-ev-actions"><button class="btn primary" data-act="join">${ic('video', 16)} ${e3(T('Ingressar', 'Join', 'Unirse'))}</button><button class="btn" data-act="chat">${ic('chat', 15)} ${e3(T('Chat da reunião', 'Meeting chat', 'Chat de la reunión'))}</button>${e.mine ? `<button class="btn" data-act="del">${e3(T('Cancelar reunião', 'Cancel meeting', 'Cancelar reunión'))}</button>` : ''}</div>`;
    $('.ap-x', d).onclick = () => d.hidden = true;
    $$('[data-rsvp]', d).forEach(b => b.onclick = () => { e.rsvp = b.dataset.rsvp; $$('[data-rsvp]', d).forEach(x => x.classList.toggle('is-chosen', x === b)); this.note(T('Resposta enviada', 'Response sent', 'Respuesta enviada'), e.title); });
    $('[data-act="join"]', d).onclick = () => this.meeting({ title: e.title, people: e.people });
    $('[data-act="chat"]', d).onclick = () => Teams.openConv(e.people.some(p => GROUP_MEMBERS.includes(p)) ? 'grp' : (PEOPLE[e.org] ? e.org : 'nexo'));
    $('[data-act="del"]', d)?.addEventListener('click', () => { this.events = this.events.filter(x => x !== e); this.renderCal(v); });
  },
  newEvent(v, { day, start }) {
    const m = h(`<div class="modal-bg"><form class="modal ap-form" role="dialog">
      <header><b>${ic('calendar', 16)} ${e3(T('Nova reunião', 'New meeting', 'Nueva reunión'))}</b><button type="button" class="icon-btn sm" data-x>${ic('x', 18)}</button></header>
      <div class="ap-form-b">
        <label><span>${e3(T('Título', 'Title', 'Título'))}</span><input name="title" required placeholder="${e3(T('Ex.: Alinhamento do projeto', 'E.g. Project sync', 'Ej.: Alineación del proyecto'))}"></label>
        <div class="ap-form-row">
          <label><span>${e3(T('Dia', 'Day', 'Día'))}</span><select name="day">${[0, 1, 2, 3, 4].map(i => { const d = this.monday(this.week); d.setDate(d.getDate() + i); return `<option value="${i}"${i === day ? ' selected' : ''}>${e3(d.toLocaleDateString(LOCALE, { weekday: 'long', day: '2-digit' }))}</option>`; }).join('')}</select></label>
          <label><span>${e3(T('Início', 'Start', 'Inicio'))}</span><select name="start">${Array.from({ length: 20 }, (_, i) => 8 + i / 2).map(x => `<option value="${x}"${x === start ? ' selected' : ''}>${String(Math.floor(x)).padStart(2, '0')}:${x % 1 ? '30' : '00'}</option>`).join('')}</select></label>
          <label><span>${e3(T('Duração', 'Duration', 'Duración'))}</span><select name="dur"><option value="0.5">30 min</option><option value="1" selected>1 h</option><option value="1.5">1h30</option></select></label>
        </div>
        <label><span>${e3(T('Convidar', 'Invite', 'Invitar'))}</span><div class="ap-pick">${['MS', ...GROUP_MEMBERS, 'tech'].map(p => `<label class="ap-pick-i"><input type="checkbox" value="${p}">${whoAv(p, 22)} ${e3(whoName(p).split(' ')[0])}</label>`).join('')}</div></label>
      </div>
      <footer><button type="button" class="btn" data-x>${e3(T('Cancelar', 'Cancel', 'Cancelar'))}</button><button class="btn primary">${e3(T('Salvar', 'Save', 'Guardar'))}</button></footer>
    </form></div>`);
    document.body.appendChild(m);
    const f = $('form', m); f.title.focus();
    $$('[data-x]', m).forEach(b => b.onclick = () => m.remove());
    f.onsubmit = e => {
      e.preventDefault();
      this.events.push({ id: 'n' + Date.now(), week: this.week, day: +f.day.value, start: +f.start.value, dur: +f.dur.value, title: f.title.value.trim(), org: 'me', people: $$('.ap-pick input:checked', f).map(i => i.value), color: 'c3', mine: true });
      m.remove(); this.renderCal(v);
      this.note(T('Reunião agendada', 'Meeting scheduled', 'Reunión agendada'), T('Convites enviados pelo Outlook', 'Invites sent via Outlook', 'Invitaciones enviadas por Outlook'));
    };
  },

  // ============================================================ CHAMADAS
  renderCalls(v) {
    const label = id => CONTACTS.find(c => c.id === id)?.name || whoName(id);
    const av = (id, s) => id === '4000' ? `<span class="av av-sd" style="--s:${s}px">${ic('headset', s * 0.5)}</span>` : id === 'lucas' ? avatar(CONFIG.tech.initials, { size: s, presence: 'available' }) : PEOPLE[id] ? personAv(id, s) : avatar('#', { size: s });
    v.innerHTML = `<div class="ap ap-calls">
      <aside class="ap-side">
        <div class="tm-side-head"><h2>${e3(T('Chamadas', 'Calls', 'Llamadas'))}</h2></div>
        <h5 class="ap-sec">${e3(T('Discagem rápida', 'Speed dial', 'Marcación rápida'))}</h5>
        ${CONTACTS.map(c => `<div class="ap-contact">${av(c.id, 32)}<span><b>${e3(c.name)}</b><small>${e3(c.sub)}</small></span><button class="icon-btn sm" data-call="${c.id}" title="${e3(T('Ligar', 'Call', 'Llamar'))}">${ic('phone', 16)}</button></div>`).join('')}
        <h5 class="ap-sec">${e3(T('Histórico', 'History', 'Historial'))}</h5>
        ${CALL_LOG.map(l => `<button class="ap-contact ap-log ${l.kind}" data-call="${l.id}">${av(l.id, 28)}<span><b>${e3(label(l.id))}</b><small>${l.kind === 'missed' ? '↙ ' + e3(T('Perdida', 'Missed', 'Perdida')) : l.kind === 'in' ? '↙ ' + e3(T('Recebida', 'Incoming', 'Recibida')) : '↗ ' + e3(T('Efetuada', 'Outgoing', 'Realizada'))} · ${e3(l.when)}</small></span></button>`).join('')}
      </aside>
      <main class="ap-main ap-dial-wrap">
        <div class="ap-dial">
          <input class="ap-dial-in" placeholder="${e3(T('Digite um nome ou número', 'Type a name or number', 'Escribe un nombre o número'))}" aria-label="${e3(T('Número', 'Number', 'Número'))}">
          <div class="ap-pad">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>
          <button class="btn primary ap-dial-go">${ic('phone', 16)} ${e3(T('Ligar', 'Call', 'Llamar'))}</button>
        </div>
        <div class="ap-tip">${nexoAv(36)}<div><b>${e3(T('Problema de TI? O Atlas atende na hora.', 'IT issue? Atlas answers right away.', '¿Problema de TI? Atlas atiende al instante.'))}</b><p>${e3(T('Antes de ligar para o Service Desk, conte para o Atlas no chat: ele resolve ou abre o chamado já preenchido.', 'Before calling the Service Desk, tell Atlas in chat: it solves it or opens a pre-filled ticket.', 'Antes de llamar al Service Desk, cuéntale a Atlas en el chat: lo resuelve o abre el ticket ya completo.'))}</p><button class="btn sm" data-act="atlas">${ic('chat', 14)} ${e3(T('Falar com o Atlas', 'Chat with Atlas', 'Hablar con Atlas'))}</button></div></div>
      </main>
    </div>`;
    const inp = $('.ap-dial-in', v);
    $$('[data-k]', v).forEach(b => b.onclick = () => { inp.value += b.dataset.k; Sound.play('tap'); });
    $('.ap-dial-go', v).onclick = () => { const q = inp.value.trim(); if (!q) return inp.focus(); const c = CONTACTS.find(x => x.name.toLowerCase().includes(q.toLowerCase())); this.call(c ? c.id : q); };
    inp.onkeydown = e => { if (e.key === 'Enter') $('.ap-dial-go', v).click(); };
    $$('[data-call]', v).forEach(b => b.onclick = () => this.call(b.dataset.call));
    $('[data-act="atlas"]', v).onclick = () => Teams.openConv('nexo');
  },

  /** chamada 1:1 (ou reunião, para grupo/vídeo) */
  call(target, { video } = {}) {
    if (target === 'grp') return this.meeting({ title: 'Melhor Grupo Hackathon IS IT', people: GROUP_MEMBERS.slice(0, 5) });
    if (video && target !== '4000') return this.meeting({ title: whoName(target === 'lucas' ? 'tech' : target), people: [target === 'lucas' ? 'tech' : target] });
    $('.ap-callov')?.remove();
    const sd = target === '4000';
    const name = sd ? 'Service Desk' : target === 'lucas' ? CONFIG.tech.full : PEOPLE[target]?.name || target;
    const big = sd ? `<span class="av av-sd" style="--s:96px">${ic('headset', 44)}</span>` : target === 'lucas' ? avatar(CONFIG.tech.initials, { size: 96 }) : PEOPLE[target] ? personAv(target, 96, false) : avatar('#', { size: 96 });
    const lines = sd ? [] : target === 'lucas'
      ? [T(`Oi, ${CONFIG.user.first}! Tudo bem?`, `Hi ${CONFIG.user.first}! How are you?`, `¡Hola, ${CONFIG.user.first}! ¿Todo bien?`), T('Se for sobre um chamado, manda pelo Atlas que eu já vejo tudo por lá 😉', 'If it\'s about a ticket, send it through Atlas and I\'ll see everything there 😉', 'Si es sobre un ticket, mándalo por Atlas que ahí veo todo 😉')]
      : [T(`Oi, ${CONFIG.user.first}!`, `Hi ${CONFIG.user.first}!`, `¡Hola, ${CONFIG.user.first}!`), T('Pode falar, estou ouvindo.', 'Go ahead, I\'m listening.', 'Dale, te escucho.'), T('Combinado, falamos no ensaio! 👍', 'Deal, talk at the rehearsal! 👍', '¡Listo, hablamos en el ensayo! 👍')];
    const ov = h(`<div class="ap-callov">
      <div class="ap-call-card">
        <div class="ap-call-av">${big}<i class="ring"></i></div>
        <h2>${e3(name)}</h2>
        <p class="ap-call-st">${e3(T('Chamando…', 'Calling…', 'Llamando…'))}</p>
        <div class="ap-ivr" hidden></div>
        <p class="ap-cap" hidden></p>
        <div class="ap-call-ctrl">
          <button class="ap-cbtn" data-c="mute" title="${e3(T('Mudo', 'Mute', 'Silenciar'))}">${ic('mic', 20)}</button>
          <button class="ap-cbtn" data-c="hold" title="${e3(T('Em espera', 'Hold', 'En espera'))}">${ic('pause', 20)}</button>
          <button class="ap-cbtn" data-c="pad" title="${e3(T('Teclado', 'Keypad', 'Teclado'))}">${ic('grid', 20)}</button>
          <button class="ap-cbtn end" data-c="end" title="${e3(T('Desligar', 'Hang up', 'Colgar'))}">${ic('hangup', 20)}</button>
        </div>
      </div>
    </div>`);
    $('.tm').appendChild(ov);
    Sound.play('notify');
    let t0, timer, capT;
    const st = $('.ap-call-st', ov);
    const end = () => { clearInterval(timer); clearTimeout(capT); ov.classList.add('out'); setTimeout(() => ov.remove(), 250); };
    $('[data-c="end"]', ov).onclick = end;
    $('[data-c="mute"]', ov).onclick = e => { const on = e.currentTarget.classList.toggle('on'); e.currentTarget.innerHTML = ic(on ? 'mute' : 'mic', 20); };
    $('[data-c="hold"]', ov).onclick = e => { const on = e.currentTarget.classList.toggle('on'); st.dataset.hold = on ? '1' : ''; };
    $('[data-c="pad"]', ov).onclick = () => this.note(T('Teclado', 'Keypad', 'Teclado'), T('Use o teclado numérico da tela Chamadas', 'Use the keypad on the Calls screen', 'Usa el teclado de la pantalla Llamadas'));
    setTimeout(() => {
      if (!ov.isConnected) return;
      ov.classList.add('is-live'); t0 = Date.now();
      timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); st.textContent = st.dataset.hold ? T('Em espera', 'On hold', 'En espera') : `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
      if (sd) {
        const ivr = $('.ap-ivr', ov); ivr.hidden = false;
        ivr.innerHTML = `<p>${ic('volume', 14)} ${e3(T('“Você ligou para o Service Desk. Todos os analistas estão em atendimento. Tempo estimado de espera: 12 minutos.”', '“You\'ve reached the Service Desk. All analysts are busy. Estimated wait: 12 minutes.”', '“Llamaste al Service Desk. Todos los analistas están ocupados. Espera estimada: 12 minutos.”'))}</p>
          <p class="ap-ivr-tip">${nexoAv(22)} ${e3(T('Dica: no chat do Atlas você é atendido agora mesmo.', 'Tip: in the Atlas chat you get help right now.', 'Tip: en el chat de Atlas te atienden ahora mismo.'))}</p>
          <button class="btn primary sm" data-c="atlas">${ic('chat', 14)} ${e3(T('Desligar e falar com o Atlas', 'Hang up and chat with Atlas', 'Colgar y hablar con Atlas'))}</button>`;
        $('[data-c="atlas"]', ov).onclick = () => { end(); Teams.openConv('nexo'); };
        return;
      }
      const cap = $('.ap-cap', ov); let i = 0;
      const next = () => { if (!ov.isConnected || i >= lines.length) return; cap.hidden = false; cap.innerHTML = `<b>${e3(name.split(' ')[0])}:</b> ${e3(lines[i++])}`; capT = setTimeout(next, 3800 / CONFIG.speed); };
      capT = setTimeout(next, 900);
    }, 2200 / CONFIG.speed);
  },

  /** reunião do Teams: tela de entrada → sala com participantes */
  meeting({ title, people = [] }) {
    $('.ap-meet')?.remove();
    let mic = false, cam = false;
    const ov = h(`<div class="ap-meet">
      <div class="ap-prejoin">
        <h2>${e3(title)}</h2>
        <div class="ap-pre-video">${ME_AV(88)}<span class="ap-pre-cam">${e3(T('Câmera desligada', 'Camera off', 'Cámara apagada'))}</span></div>
        <div class="ap-pre-ctrl">
          <label class="tgl"><input type="checkbox" data-pre="cam"><i></i> ${ic('video', 15)} ${e3(T('Câmera', 'Camera', 'Cámara'))}</label>
          <label class="tgl"><input type="checkbox" data-pre="mic" checked><i></i> ${ic('mic', 15)} ${e3(T('Microfone', 'Microphone', 'Micrófono'))}</label>
        </div>
        <div class="ap-pre-act"><button class="btn" data-m="cancel">${e3(T('Cancelar', 'Cancel', 'Cancelar'))}</button><button class="btn primary" data-m="join">${e3(T('Ingressar agora', 'Join now', 'Unirse ahora'))}</button></div>
      </div>
    </div>`);
    $('.tm').appendChild(ov);
    $('[data-pre="cam"]', ov).onchange = e => { $('.ap-pre-video', ov).classList.toggle('cam-on', e.target.checked); };
    $('[data-m="cancel"]', ov).onclick = () => ov.remove();
    $('[data-m="join"]', ov).onclick = () => {
      mic = $('[data-pre="mic"]', ov).checked; cam = $('[data-pre="cam"]', ov).checked;
      const all = ['me', ...people];
      ov.innerHTML = `<header class="ap-room-top"><b>${e3(title)}</b><span class="ap-room-t">00:00</span><span class="ap-room-n">${ic('team', 14)} ${all.length}</span></header>
        <div class="ap-room-grid n${Math.min(all.length, 6)}">${all.map(p => `<div class="ap-tile${p === 'me' && cam ? ' cam-on' : ''}" data-p="${p}">${whoAv(p, 72)}<span class="ap-tile-n">${p === 'me' ? e3(T('Você', 'You', 'Tú')) : e3(whoName(p))}${p === 'me' && !mic ? ` ${ic('mute', 12)}` : ''}</span><span class="ap-hand" hidden>✋</span></div>`).join('')}
          ${people.length ? '' : `<div class="ap-tile ap-wait">${ic('userPlus', 28)}<span>${e3(T('Aguardando outras pessoas…', 'Waiting for others…', 'Esperando a otras personas…'))}</span><button class="btn sm" data-m="copy">${ic('link', 13)} ${e3(T('Copiar link do convite', 'Copy invite link', 'Copiar enlace de invitación'))}</button></div>`}
        </div>
        <p class="ap-cap" hidden></p>
        <div class="ap-react-pop" hidden>${['👍', '❤️', '👏', '😂', '😮'].map(x => `<button>${x}</button>`).join('')}</div>
        <footer class="ap-room-ctrl">
          <button class="ap-cbtn${mic ? '' : ' on'}" data-m="mic" title="${e3(T('Microfone', 'Microphone', 'Micrófono'))}">${ic(mic ? 'mic' : 'mute', 20)}</button>
          <button class="ap-cbtn${cam ? '' : ' on'}" data-m="cam" title="${e3(T('Câmera', 'Camera', 'Cámara'))}">${ic('video', 20)}</button>
          <button class="ap-cbtn" data-m="hand" title="${e3(T('Levantar a mão', 'Raise hand', 'Levantar la mano'))}">${ic('hand', 20)}</button>
          <button class="ap-cbtn" data-m="react" title="${e3(T('Reagir', 'React', 'Reaccionar'))}">${ic('smile', 20)}</button>
          <button class="ap-cbtn" data-m="share" title="${e3(T('Compartilhar', 'Share', 'Compartir'))}">${ic('upload', 20)}</button>
          <button class="ap-cbtn end" data-m="leave">${ic('hangup', 20)} ${e3(T('Sair', 'Leave', 'Salir'))}</button>
        </footer>`;
      const t0 = Date.now();
      const timer = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); const el = $('.ap-room-t', ov); if (el) el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 500);
      const speak = setInterval(() => { const tiles = $$('.ap-tile[data-p]:not([data-p="me"])', ov); tiles.forEach(t => t.classList.remove('speaking')); if (tiles.length) tiles[Math.floor(Math.random() * tiles.length)].classList.add('speaking'); }, 1600);
      const lines = [T('Bom dia, pessoal!', 'Morning, everyone!', '¡Buen día a todos!'), T('Vamos repassar a demo do Atlas?', 'Shall we go over the Atlas demo?', '¿Repasamos la demo de Atlas?'), T('A parte do incidente em massa ficou ótima 👏', 'The major incident part looks great 👏', 'La parte del incidente masivo quedó genial 👏'), T('Alguém compartilha a tela?', 'Can someone share their screen?', '¿Alguien comparte pantalla?')];
      let li = 0; const cap = $('.ap-cap', ov);
      const capT = people.length ? setInterval(() => { const p = people[li % people.length]; cap.hidden = false; cap.innerHTML = `<b>${e3(whoName(p).split(' ')[0])}:</b> ${e3(lines[li % lines.length])}`; li++; }, 4200 / CONFIG.speed) : null;
      const leave = () => { clearInterval(timer); clearInterval(speak); clearInterval(capT); ov.classList.add('out'); setTimeout(() => ov.remove(), 250); };
      $('[data-m="leave"]', ov).onclick = leave;
      $('[data-m="mic"]', ov).onclick = e => { mic = !mic; e.currentTarget.classList.toggle('on', !mic); e.currentTarget.innerHTML = ic(mic ? 'mic' : 'mute', 20); };
      $('[data-m="cam"]', ov).onclick = e => { cam = !cam; e.currentTarget.classList.toggle('on', !cam); $('.ap-tile[data-p="me"]', ov).classList.toggle('cam-on', cam); };
      $('[data-m="hand"]', ov).onclick = e => { const on = e.currentTarget.classList.toggle('active'); $('.ap-tile[data-p="me"] .ap-hand', ov).hidden = !on; };
      $('[data-m="react"]', ov).onclick = () => { const p = $('.ap-react-pop', ov); p.hidden = !p.hidden; };
      $$('.ap-react-pop button', ov).forEach(b => b.onclick = () => {
        $('.ap-react-pop', ov).hidden = true;
        const f = h(`<span class="ap-float">${b.textContent}</span>`); $('.ap-tile[data-p="me"]', ov).appendChild(f); setTimeout(() => f.remove(), 1800);
      });
      $('[data-m="share"]', ov).onclick = () => this.note(T('Compartilhamento de tela', 'Screen sharing', 'Compartir pantalla'), T('Simulado nesta demo 🙂', 'Simulated in this demo 🙂', 'Simulado en esta demo 🙂'));
      $('[data-m="copy"]', ov)?.addEventListener('click', () => this.note(T('Link copiado', 'Link copied', 'Enlace copiado'), 'teams.demo/l/meetup-join/atlas'));
      Sound.play('success');
    };
  },

  // ============================================================ ONEDRIVE
  renderFiles(v) {
    const list = this.folder === 'shared' ? FILES.filter(f => f.shared && f.by !== 'me') : this.folder === 'recent' ? FILES.slice(0, 5) : FILES;
    v.innerHTML = `<div class="ap ap-files">
      <aside class="ap-side">
        <div class="tm-side-head"><h2>OneDrive</h2></div>
        ${[['mine', 'folder', T('Meus arquivos', 'My files', 'Mis archivos')], ['recent', 'clock', T('Recentes', 'Recent', 'Recientes')], ['shared', 'team', T('Compartilhados', 'Shared', 'Compartidos')]].map(([k, i, l]) => `<button class="ap-nav${this.folder === k ? ' on' : ''}" data-f="${k}">${ic(i, 17)} ${e3(l)}</button>`).join('')}
        <div class="ap-quota"><small>${e3(T('1,2 GB de 1 TB usados', '1.2 GB of 1 TB used', '1,2 GB de 1 TB usados'))}</small><i><b style="width:2%"></b></i></div>
      </aside>
      <main class="ap-main">
        <header class="ap-files-top">
          <h2>${e3({ mine: T('Meus arquivos', 'My files', 'Mis archivos'), recent: T('Recentes', 'Recent', 'Recientes'), shared: T('Compartilhados comigo', 'Shared with me', 'Compartidos conmigo') }[this.folder])}</h2>
          <div><button class="btn sm" data-act="newfolder">${ic('folder', 15)} ${e3(T('Nova pasta', 'New folder', 'Nueva carpeta'))}</button><button class="btn primary sm" data-act="upload">${ic('upload', 15)} ${e3(T('Carregar', 'Upload', 'Subir'))}</button><input type="file" class="ap-upload" multiple hidden></div>
        </header>
        <div class="ap-scroll ap-drop"></div>
      </main>
    </div>`;
    $$('[data-f]', v).forEach(b => b.onclick = () => { this.folder = b.dataset.f; this.renderFiles(v); });
    const up = $('.ap-upload', v);
    $('[data-act="upload"]', v).onclick = () => up.click();
    $('[data-act="newfolder"]', v).onclick = () => this.note(T('Nova pasta', 'New folder', 'Nueva carpeta'), T('Pastas são simuladas nesta demo', 'Folders are simulated in this demo', 'Las carpetas son simuladas en esta demo'));
    const add = files => {
      [...files].forEach(f => {
        const item = { id: 'u' + Date.now() + Math.random(), name: f.name, kind: f.type.startsWith('image/') ? 'img' : (f.name.split('.').pop() || '').toLowerCase(), by: 'me', when: T('Agora', 'Now', 'Ahora'), size: f.size };
        if (item.kind === 'img') { const r = new FileReader(); r.onload = () => { item.src = r.result; }; r.readAsDataURL(f); }
        FILES.unshift(item);
      });
      this.folder = 'mine'; this.renderFiles(v);
      Sound.play('success');
      this.note(T('Carregado no OneDrive', 'Uploaded to OneDrive', 'Subido a OneDrive'), [...files].map(f => f.name).join(', '));
    };
    up.onchange = () => { if (up.files.length) add(up.files); up.value = ''; };
    const drop = $('.ap-drop', v);
    drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('is-drop'); });
    drop.addEventListener('dragleave', () => drop.classList.remove('is-drop'));
    drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('is-drop'); if (e.dataTransfer.files.length) add(e.dataTransfer.files); });
    this.renderFileTable(drop, list);
  },

  renderFileTable(box, list, compact) {
    box.innerHTML = `<table class="ap-ftable"><thead><tr><th>${e3(T('Nome', 'Name', 'Nombre'))}</th><th>${e3(T('Modificado', 'Modified', 'Modificado'))}</th>${compact ? '' : `<th>${e3(T('Por', 'By', 'Por'))}</th><th>${e3(T('Tamanho', 'Size', 'Tamaño'))}</th>`}<th></th></tr></thead>
      <tbody>${list.map(f => { const [l, c] = fileIc(f.kind); return `<tr data-id="${f.id}"><td><span class="ap-fic" style="--c:${c}">${l}</span><b>${e3(f.name)}</b></td><td>${e3(f.when)}</td>${compact ? '' : `<td>${whoAv(f.by, 20)} ${e3(f.by === 'me' ? T('Você', 'You', 'Tú') : whoName(f.by).split(' ')[0])}</td><td>${fmtSize(f.size)}</td>`}<td><button class="icon-btn sm" data-share="${f.id}" title="${e3(T('Compartilhar', 'Share', 'Compartir'))}">${ic('link', 15)}</button></td></tr>`; }).join('')}</tbody></table>
      ${compact ? '' : `<p class="ap-drophint">${ic('upload', 14)} ${e3(T('Arraste arquivos para cá para carregar', 'Drag files here to upload', 'Arrastra archivos aquí para subirlos'))}</p>`}`;
    $$('tr[data-id]', box).forEach(r => r.onclick = e => { if (e.target.closest('[data-share]')) return; this.preview(FILES.find(f => f.id === r.dataset.id)); });
    $$('[data-share]', box).forEach(b => b.onclick = () => this.note(T('Link copiado', 'Link copied', 'Enlace copiado'), T('Qualquer pessoa da empresa com o link pode ver', 'Anyone in the company with the link can view', 'Cualquier persona de la empresa con el enlace puede ver')));
  },

  preview(f) {
    if (!f) return;
    const [l, c] = fileIc(f.kind);
    const body = {
      pptx: `<div class="pv-slide"><img src="assets/atlas-logo.svg" alt=""><h2>Atlas</h2><p>${e3(T('Suporte de TI onde as pessoas já estão', 'IT support where people already are', 'Soporte de TI donde las personas ya están'))}</p><small>Hackathon IS IT · ${e3(T('slide 1 de 12', 'slide 1 of 12', 'diapositiva 1 de 12'))}</small></div>`,
      pdf: `<img class="pv-img" src="../apresentacao/img/arquitetura-atlas.png" alt="" onerror="this.replaceWith(Object.assign(document.createElement('p'),{textContent:'PDF'}))">`,
      docx: `<div class="pv-doc"><h2>${e3(T('Atlas: roteiro da demo', 'Atlas: demo script', 'Atlas: guion de la demo'))}</h2><p>${e3(T('0:00 · Antes/Depois: 12 campos e 47 minutos de espera.', '0:00 · Before/After: 12 fields and a 47-minute wait.', '0:00 · Antes/Después: 12 campos y 47 minutos de espera.'))}</p><p>${e3(T('0:25 · O colaborador cola o print no Teams.', '0:25 · The employee pastes the screenshot in Teams.', '0:25 · El colaborador pega la captura en Teams.'))}</p><p>${e3(T('1:20 · O chamado chega completo no ServiceNow.', '1:20 · The ticket arrives complete in ServiceNow.', '1:20 · El ticket llega completo a ServiceNow.'))}</p><p>${e3(T('2:30 · O gestor pergunta e aprova o plano de ação.', '2:30 · The manager asks and approves the action plan.', '2:30 · El gestor pregunta y aprueba el plan de acción.'))}</p></div>`,
      xlsx: `<table class="pv-xls"><tr><th></th><th>A</th><th>B</th><th>C</th></tr>${[[T('Item', 'Item', 'Ítem'), 'Q1', 'Q2'], ['ServiceNow', '120.000', '120.000'], ['Azure', '18.500', '21.000'], [T('Treinamento', 'Training', 'Capacitación'), '6.000', '—'], ['Total', '144.500', '141.000']].map((r, i) => `<tr><th>${i + 1}</th>${r.map(x => `<td>${e3(x)}</td>`).join('')}</tr>`).join('')}</table>`,
      mp4: `<div class="pv-video">${ic('play', 36)}<small>${e3(T('Prévia do vídeo indisponível nesta demo', 'Video preview unavailable in this demo', 'Vista previa del video no disponible en esta demo'))}</small></div>`,
      img: f.src ? `<img class="pv-img" src="${f.src}" alt="">` : `<p>${e3(T('Carregando…', 'Loading…', 'Cargando…'))}</p>`,
    }[f.kind] || `<div class="pv-video"><span class="ap-fic big" style="--c:${c}">${l}</span><small>${e3(T('Sem pré-visualização para este tipo de arquivo', 'No preview for this file type', 'Sin vista previa para este tipo de archivo'))}</small></div>`;
    const m = h(`<div class="modal-bg"><div class="modal ap-preview" role="dialog" aria-label="${e3(f.name)}">
      <header><b><span class="ap-fic" style="--c:${c}">${l}</span> ${e3(f.name)}</b><div>
        ${f.kind === 'img' ? `<button class="btn primary sm" data-act="atlas">${nexoAv(18)} ${e3(T('Enviar para o Atlas', 'Send to Atlas', 'Enviar a Atlas'))}</button>` : ''}
        <button class="btn sm" data-act="share">${ic('link', 14)} ${e3(T('Compartilhar', 'Share', 'Compartir'))}</button><button class="icon-btn sm" data-x>${ic('x', 18)}</button></div></header>
      <div class="ap-pv-body">${body}</div>
    </div></div>`);
    document.body.appendChild(m);
    m.onclick = e => { if (e.target === m) m.remove(); };
    $('[data-x]', m).onclick = () => m.remove();
    $('[data-act="share"]', m).onclick = () => this.note(T('Link copiado', 'Link copied', 'Enlace copiado'), f.name);
    $('[data-act="atlas"]', m)?.addEventListener('click', () => {
      m.remove();
      Teams.openConv('nexo');
      Teams.setPending({ src: f.src, name: f.name });
      $('.tm-compose textarea').focus();
    });
  },

  // ============================================================ APPS
  renderApps(v) {
    const apps = [
      { id: 'atlas', name: 'Atlas', d: T('Assistente de TI · instalado', 'IT assistant · installed', 'Asistente de TI · instalado'), av: nexoAv(44), go: () => Teams.openConv('nexo'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'snow', name: 'ServiceNow', d: T('Chamados e workspace do técnico', 'Tickets and technician workspace', 'Tickets y workspace del técnico'), ic: 'layers', c: '#1b6e5a', go: () => App.setView('snow'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'dash', name: T('Painel do gestor', 'Manager dashboard', 'Panel del gestor'), d: T('KPIs e “Pergunte ao Atlas”', 'KPIs and “Ask Atlas”', 'KPIs y “Pregúntale a Atlas”'), ic: 'chart', c: '#8764b8', go: () => App.setView('dash'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'arch', name: T('Arquitetura do Atlas', 'Atlas architecture', 'Arquitectura de Atlas'), d: T('Como tudo se conecta', 'How everything connects', 'Cómo se conecta todo'), ic: 'network', c: '#0f6cbd', go: () => App.setView('arch'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'cal', name: T('Calendário', 'Calendar', 'Calendario'), d: T('Reuniões da semana', 'This week\'s meetings', 'Reuniones de la semana'), ic: 'calendar', c: '#c43e1c', go: () => Teams.setRail('cal'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'files', name: 'OneDrive', d: T('Seus arquivos', 'Your files', 'Tus archivos'), ic: 'cloud', c: '#0078d4', go: () => Teams.setRail('files'), btn: T('Abrir', 'Open', 'Abrir') },
      { id: 'tasks', name: T('Tarefas', 'Tasks', 'Tareas'), d: T('Planos de ação aprovados', 'Approved action plans', 'Planes de acción aprobados'), ic: 'list', c: '#107c41', go: () => this.note(T('Tarefas', 'Tasks', 'Tareas'), T('As tarefas nascem no ServiceNow quando o gestor aprova um plano', 'Tasks are created in ServiceNow when the manager approves a plan', 'Las tareas nacen en ServiceNow cuando el gestor aprueba un plan')), btn: T('Adicionar', 'Add', 'Agregar') },
      { id: 'forms', name: T('Pesquisas', 'Surveys', 'Encuestas'), d: T('Formulários rápidos', 'Quick forms', 'Formularios rápidos'), ic: 'star', c: '#e3008c', go: () => this.note(T('Pesquisas', 'Surveys', 'Encuestas'), T('A pesquisa de satisfação do Atlas já roda dentro do chat', 'Atlas\'s satisfaction survey already runs inside the chat', 'La encuesta de satisfacción de Atlas ya corre dentro del chat')), btn: T('Adicionar', 'Add', 'Agregar') },
    ];
    v.innerHTML = `<div class="ap ap-apps"><div class="ap-apps-in">
      <header><h2>${ic('apps', 20)} Apps</h2><div class="tm-search ap-apps-search">${ic('search', 16)}<input placeholder="${e3(T('Pesquisar apps', 'Search apps', 'Buscar apps'))}"></div></header>
      <div class="ap-apps-grid">${apps.map(a => `<div class="ap-app" data-n="${e3(a.name.toLowerCase())}">${a.av || `<span class="ap-app-ic" style="--c:${a.c}">${ic(a.ic, 22)}</span>`}<div><b>${e3(a.name)}</b><small>${e3(a.d)}</small></div><button class="btn sm" data-app="${a.id}">${e3(a.btn)}</button></div>`).join('')}</div>
    </div></div>`;
    $$('[data-app]', v).forEach(b => b.onclick = () => apps.find(a => a.id === b.dataset.app).go());
    $('.ap-apps-search input', v).oninput = e => { const q = e.target.value.toLowerCase(); $$('.ap-app', v).forEach(a => a.hidden = q && !a.dataset.n.includes(q)); };
  },

  // ============================================================ menus do topo
  pop(anchor, html) {
    $('.ap-pop')?.remove();
    const r = anchor.getBoundingClientRect();
    const p = h(`<div class="ap-pop" style="top:${r.bottom + 6}px;right:${Math.max(8, innerWidth - r.right)}px">${html}</div>`);
    document.body.appendChild(p);
    setTimeout(() => document.addEventListener('click', function off(e) { if (!p.contains(e.target)) { p.remove(); document.removeEventListener('click', off); } }), 0);
    return p;
  },
  profileMenu(anchor) {
    const sts = [['available', T('Disponível', 'Available', 'Disponible')], ['busy', T('Ocupado', 'Busy', 'Ocupado')], ['dnd', T('Não incomodar', 'Do not disturb', 'No molestar')], ['away', T('Ausente', 'Away', 'Ausente')]];
    const p = this.pop(anchor, `<div class="ap-prof">${ME_AV(44)}<div><b>${e3(CONFIG.user.full)}</b><small>${e3(CONFIG.user.first.toLowerCase())}@${e3(CONFIG.company.toLowerCase())}.demo</small></div></div>
      ${sts.map(([k, l]) => `<button data-st="${k}"><i class="presence ${k}"></i> ${e3(l)}</button>`).join('')}
      <hr><button data-st="msg">${ic('edit', 14)} ${e3(T('Definir mensagem de status', 'Set status message', 'Definir mensaje de estado'))}</button>`);
    $$('[data-st]', p).forEach(b => b.onclick = () => {
      p.remove();
      if (b.dataset.st === 'msg') return this.note(T('Mensagem de status', 'Status message', 'Mensaje de estado'), T('“Apresentando o Atlas no hackathon 🚀”', '“Presenting Atlas at the hackathon 🚀”', '“Presentando Atlas en el hackathon 🚀”'));
      const dot = $('.tm-me .presence'); if (dot) dot.className = `presence ${b.dataset.st}`;
    });
  },
  topMenu(anchor) {
    const p = this.pop(anchor, `${[['settings', 'keyboard', T('Configurações', 'Settings', 'Configuración')], ['zoom', 'search', T('Zoom: 100%', 'Zoom: 100%', 'Zoom: 100%')], ['help', 'book', T('Ajuda e atalhos', 'Help and shortcuts', 'Ayuda y atajos')], ['about', 'team', T('Sobre esta demo', 'About this demo', 'Acerca de esta demo')]].map(([k, i, l]) => `<button data-m="${k}">${ic(i, 15)} ${e3(l)}</button>`).join('')}`);
    $$('[data-m]', p).forEach(b => b.onclick = () => {
      p.remove();
      if (b.dataset.m === 'help') return App.help();
      if (b.dataset.m === 'about') return this.note('Atlas · Hackathon IS IT', T('Teams simulado com dados fictícios', 'Simulated Teams with fictitious data', 'Teams simulado con datos ficticios'));
      this.note(b.textContent.trim(), T('Ilustrativo nesta demo', 'Illustrative in this demo', 'Ilustrativo en esta demo'));
    });
  },
};
