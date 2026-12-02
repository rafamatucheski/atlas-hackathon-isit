/* =========================================================
   Microsoft Teams (cliente simulado, Fluent 2)
   ========================================================= */

// logo do Atlas (assets/atlas-logo.svg)
const nexoAv = (s = 32) => `<span class="av av-app" style="--s:${s}px"><img src="assets/atlas-logo.svg" alt="Atlas" draggable="false"></span>`;

const CHATS = [
  { id: 'nexo', name: 'Atlas', sub: 'Seu assistente de suporte', app: true, group: 'fav' },
  { id: 'lucas', name: CONFIG.tech.full, sub: '', initials: CONFIG.tech.initials, presence: 'available', group: 'rec', hidden: true },
  ...Social.chatEntries(),
];

const Teams = {
  conv: 'nexo',
  tab: 'chat',
  rail: 'chat',
  unread: 0,

  mount() {
    const u = CONFIG.user;
    $('#pane-teams').innerHTML = `
    <div class="tm">
      <header class="tm-top">
        <div class="tm-brand"><span class="tm-logo">${ic('team', 15)}</span><span>Microsoft Teams</span></div>
        <div class="tm-hist"><button class="icon-btn sm" tabindex="-1">${ic('chevL', 18)}</button><button class="icon-btn sm" tabindex="-1">${ic('chevR', 18)}</button></div>
        <div class="tm-search">${ic('search', 16)}<input placeholder="Pesquisar (Ctrl + E)" aria-label="Pesquisar (Ctrl + E)"><div class="tm-sres" hidden></div></div>
        <div class="tm-top-r">
          <span class="tm-org">${esc(CONFIG.company)}</span>
          <button class="icon-btn sm" tabindex="-1">${ic('more', 18)}</button>
          ${avatar(u.initials, { size: 30, presence: 'available', color: '#5b5fc7' })}
        </div>
      </header>
      <div class="tm-body">
        <nav class="tm-rail">
          ${this.railBtn('activity', 'bell', 'Atividade')}
          ${this.railBtn('chat', 'chat', 'Chat')}
          ${this.railBtn('teams', 'team', 'Equipes')}
          ${this.railBtn('cal', 'calendar', 'Calendário')}
          ${this.railBtn('calls', 'phone', 'Chamadas')}
          ${this.railBtn('files', 'files', 'OneDrive')}
          <span class="tm-rail-sep"></span>
          ${this.railBtn('nexoapp', 'sparkle', 'Atlas', true)}
          <span class="flex1"></span>
          ${this.railBtn('apps', 'apps', 'Apps')}
        </nav>
        <aside class="tm-side">
          <div class="tm-side-view" data-side="chat">
            <div class="tm-side-head">
              <h2>Chat</h2>
              <div><button class="icon-btn sm" tabindex="-1">${ic('filter', 16)}</button><button class="icon-btn sm" tabindex="-1">${ic('edit', 16)}</button></div>
            </div>
            <div class="tm-chips"><span>Não lidas</span><span class="on">Chats</span><span>Canais</span></div>
            <div class="tm-list"></div>
          </div>
          <div class="tm-side-view" data-side="activity" hidden>
            <div class="tm-side-head"><h2>Atividade</h2><div><button class="icon-btn sm" tabindex="-1">${ic('filter', 16)}</button></div></div>
            <div class="tm-chips"><span class="on">Tudo</span><span>Não lidas</span><span>Menções</span></div>
            <div class="tm-feed"></div>
          </div>
        </aside>
        <main class="tm-main">
          <header class="tm-head"></header>
          <section class="tm-panel" data-panel="chat">
            <div class="tm-scroll">
              <div class="tm-log" data-conv="nexo"></div>
              <div class="tm-log" data-conv="lucas" hidden></div>
            </div>
            <div class="tm-compose-wrap">
              <div class="tm-suggest"></div>
              <form class="tm-compose" autocomplete="off">
                <div class="tm-att" hidden></div>
                <textarea rows="1" placeholder="Escreva sua dúvida para o Atlas…" aria-label="Mensagem"></textarea>
                <div class="tm-compose-bar">
                  <div class="tm-compose-tools">
                    <div class="tm-attach-wrap">
                      <button type="button" class="icon-btn sm tm-attach" title="Anexar print">${ic('clip', 17)}</button>
                      <div class="tm-attach-menu" hidden>
                        <button type="button" data-src="sample"><img src="${SAMPLE_PRINT}" alt=""><span><b>Print do erro (exemplo)</b><small>erro-outlook.png</small></span></button>
                        <button type="button" data-src="unknown"><img src="${UNKNOWN_PRINT}" alt=""><span><b>Erro que o Atlas não conhece (exemplo)</b><small>erro-faturaweb.png</small></span></button>
                        <button type="button" data-src="onedrive">${ic('cloud', 18)}<span><b>Escolher do OneDrive…</b><small>arquivos recentes</small></span></button>
                        <button type="button" data-src="file">${ic('upload', 18)}<span><b>Carregar do computador…</b><small>ou cole com Ctrl+V</small></span></button>
                      </div>
                      <input type="file" accept="image/*" class="tm-file" hidden>
                    </div>
                    <button type="button" class="icon-btn sm" tabindex="-1" title="Mais">${ic('plus', 17)}</button>
                  </div>
                  <div class="tm-compose-tools">
                    <button type="button" class="icon-btn sm tm-mic" title="Falar com voz (V)">${ic('mic', 17)}</button>
                    <button type="submit" class="tm-send" title="Enviar (Enter)">${ic('send', 17)}</button>
                  </div>
                </div>
              </form>
              <div class="tm-foot">${ic('shield', 13)} Conteúdo gerado por IA pode conter erros · Nunca compartilhe senhas no chat</div>
            </div>
          </section>
          <section class="tm-panel" data-panel="tickets" hidden></section>
          <section class="tm-panel" data-panel="about" hidden></section>
        </main>
        <section class="tm-appview" hidden></section>
      </div>
    </div>`;

    // eventos
    $$('.tm-rail-btn').forEach(b => b.onclick = () => this.setRail(b.dataset.rail));
    // voltar / avançar do cabeçalho
    const [back, fwdBtn] = $$('.tm-hist .icon-btn');
    back.onclick = () => { const p = (this.hist || []).pop(); if (!p) return; this.fwd = [...(this.fwd || []), this.rail]; this.setRail(p, { noHistory: true }); };
    fwdBtn.onclick = () => { const n = (this.fwd || []).pop(); if (!n) return; this.hist = [...(this.hist || []), this.rail]; this.setRail(n, { noHistory: true }); };
    // filtros da lista de chats
    $$('[data-side="chat"] .tm-chips span').forEach((c, i) => c.onclick = () => {
      if (i === 2) return this.setRail('teams');
      $$('[data-side="chat"] .tm-chips span').forEach(x => x.classList.toggle('on', x === c));
      this.onlyUnread = i === 0; this.renderList();
    });
    $$('[data-side="activity"] .tm-chips span').forEach(c => c.onclick = () => { $$('[data-side="activity"] .tm-chips span').forEach(x => x.classList.toggle('on', x === c)); });
    const [filterBtn, newBtn] = $$('[data-side="chat"] .tm-side-head .icon-btn');
    filterBtn.onclick = () => $$('[data-side="chat"] .tm-chips span')[this.onlyUnread ? 1 : 0].click();
    newBtn.onclick = () => { const s = $('.tm-search input'); s.focus(); s.placeholder = 'Para: digite um nome…'; setTimeout(() => s.placeholder = 'Pesquisar (Ctrl + E)', 4000); };
    // perfil e status de presença
    $('.tm-top-r .av').classList.add('tm-me');
    $('.tm-top-r .av').onclick = e => { e.stopPropagation(); Apps.profileMenu(e.currentTarget); };
    $('.tm-top-r .icon-btn').onclick = e => { e.stopPropagation(); Apps.topMenu(e.currentTarget); };
    // botões de ligar / vídeo / reunir nos cabeçalhos dos chats
    $('.tm-head').addEventListener('click', e => {
      const b = e.target.closest('[data-call]'); if (!b) return;
      Apps.call(b.dataset.call, { video: b.dataset.video === '1' });
    });
    const form = $('.tm-compose'), ta = $('.tm-compose textarea');
    ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 140) + 'px'; form.classList.toggle('has-text', !!ta.value.trim()); });
    ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); } });
    form.onsubmit = e => {
      e.preventDefault();
      const text = ta.value.trim();
      const img = this.pending;
      if (!text && !img) return;
      ta.value = ''; ta.dispatchEvent(new Event('input'));
      this.setPending(null);
      this.setSuggestions([]);
      if (this.conv === 'lucas') Flow.onLucasText(text || '📎 imagem');
      else if (Social.isSocial(this.conv)) Social.onText(this.conv, text || '📎 imagem');
      else Flow.onUserText(text, img);
    };

    $('.tm-mic').onclick = () => Voice.toggle();

    // pesquisa do Teams (encontrar pessoas, grupos e o app Atlas)
    const sIn = $('.tm-search input'), sRes = $('.tm-sres');
    const renderRes = () => {
      const q = sIn.value.trim().toLowerCase();
      if (!q) { sRes.hidden = true; return; }
      const list = CHATS.filter(c => !c.hidden && c.name.toLowerCase().includes(q)).slice(0, 6);
      sRes.hidden = false;
      sRes.innerHTML = list.length ? list.map(c => `<button type="button" data-id="${c.id}">
        ${c.app ? nexoAv(28) : c.groupChat ? grpAv(28) : avatar(c.initials, { size: 28, color: c.color, presence: c.presence })}
        <span><b>${esc(c.name)}</b><small>${c.app ? esc('App · Assistente de TI') : c.groupChat ? esc('Chat em grupo') : esc('Pessoa')}</small></span></button>`).join('')
        : `<p>${esc('Nenhum resultado')}</p>`;
      $$('button', sRes).forEach(b => b.onclick = () => { sIn.value = ''; sRes.hidden = true; this.openConv(b.dataset.id); });
    };
    sIn.addEventListener('input', renderRes);
    sIn.addEventListener('keydown', e => { if (e.key === 'Escape') { sIn.value = ''; renderRes(); sIn.blur(); } if (e.key === 'Enter') $('button', sRes)?.click(); });
    document.addEventListener('click', e => { if (!e.target.closest('.tm-search')) sRes.hidden = true; });

    // anexos: menu, arquivo, colar e arrastar
    const menu = $('.tm-attach-menu'), file = $('.tm-file');
    $('.tm-attach').onclick = () => { menu.hidden = !menu.hidden; };
    document.addEventListener('click', e => { if (!e.target.closest('.tm-attach-wrap')) menu.hidden = true; });
    $('[data-src="sample"]', menu).onclick = () => { menu.hidden = true; this.setPending({ src: SAMPLE_PRINT, name: 'erro-outlook.png', sample: true }); ta.focus(); };
    $('[data-src="unknown"]', menu).onclick = () => { menu.hidden = true; this.setPending({ src: UNKNOWN_PRINT, name: 'erro-faturaweb.png' }); ta.focus(); };
    $('[data-src="onedrive"]', menu).onclick = () => { menu.hidden = true; this.setRail('files'); };
    $('[data-src="file"]', menu).onclick = () => { menu.hidden = true; file.click(); };
    const readImg = f => { if (!f || !f.type.startsWith('image/')) return; const r = new FileReader(); r.onload = () => this.setPending({ src: r.result, name: f.name || 'print.png' }); r.readAsDataURL(f); };
    file.onchange = () => { readImg(file.files[0]); file.value = ''; };
    ta.addEventListener('paste', e => { const it = [...(e.clipboardData?.items || [])].find(i => i.type.startsWith('image/')); if (it) { e.preventDefault(); readImg(it.getAsFile()); } });
    const chat = $('.tm-panel[data-panel="chat"]');
    chat.addEventListener('dragover', e => { e.preventDefault(); chat.classList.add('is-drop'); });
    chat.addEventListener('dragleave', e => { if (!chat.contains(e.relatedTarget)) chat.classList.remove('is-drop'); });
    chat.addEventListener('drop', e => { e.preventDefault(); chat.classList.remove('is-drop'); readImg(e.dataTransfer.files[0]); });

    on('api', d => {
      if (d.to === 'snow' || d.from === 'snow') {
        const chip = $('.tm-snow-chip');
        if (chip) { chip.classList.remove('is-sync'); void chip.offsetWidth; chip.classList.add('is-sync'); }
      }
    });
    on('ticket', () => { this.renderTickets(); this.renderHead(); });

    this.renderList();
    this.renderFeed();
    this.openConv('nexo');
    this.renderTickets();
    this.renderAbout();
  },

  railBtn(id, icon, label, app) {
    return `<button class="tm-rail-btn${id === 'chat' ? ' on' : ''}${app ? ' is-app' : ''}" data-rail="${id}" tabindex="-1">
      <span class="tm-rail-ic">${app ? nexoAv(24) : ic(icon, 21)}${id === 'activity' ? '<i class="badge" hidden>0</i>' : ''}${id === 'chat' ? '<i class="badge" hidden>0</i>' : ''}</span>
      <span class="tm-rail-l">${label}</span></button>`;
  },

  setRail(id, { noHistory } = {}) {
    if (id === 'nexoapp') { id = 'chat'; if (this.conv !== 'nexo') return this.openConv('nexo'); }
    if (!noHistory && this.rail !== id) { this.hist = [...(this.hist || []), this.rail].slice(-20); this.fwd = []; }
    this.rail = id;
    $$('.tm-rail-btn').forEach(b => b.classList.toggle('on', b.dataset.rail === id));
    const isApp = !['chat', 'activity'].includes(id);
    $('.tm-side').hidden = isApp; $('.tm-main').hidden = isApp; $('.tm-appview').hidden = !isApp;
    if (isApp) { Apps.open(id); return; }
    Apps.close();
    $$('.tm-side-view').forEach(v => v.hidden = v.dataset.side !== id);
    if (id === 'activity') { this.unread = 0; this.updateBadge(); $$('.tm-feed .is-new').forEach(n => setTimeout(() => n.classList.remove('is-new'), 1600)); }
  },

  // ---------- lista de conversas ----------
  renderList() {
    const item = c => `
      <button class="tm-item${c.id === this.conv ? ' on' : ''}${c.unread ? ' is-unread' : ''}" data-id="${c.id}" ${c.hidden ? 'hidden' : ''} tabindex="-1">
        ${c.app ? nexoAv(32) : c.groupChat ? grpAv(32) : avatar(c.initials, { size: 32, presence: c.presence, color: c.color })}
        <span class="tm-item-txt"><b>${esc(c.name)}</b><small>${esc(c.sub)}</small></span>
        ${c.unread ? `<i class="dot-unread"></i>` : ''}
      </button>`;
    const vis = c => c.group && (!this.onlyUnread || c.unread || c.id === this.conv);
    const group = (g, label) => { const list = CHATS.filter(c => c.group === g && vis(c)); return list.length ? `<div class="tm-group"><div class="tm-group-h">${ic('chevD', 14)} ${label}</div>${list.map(item).join('')}</div>` : ''; };
    $('.tm-list').innerHTML = group('fav', 'Favoritos') + group('spon', 'Sponsors') + group('rec', 'Recentes');
    $$('.tm-item').forEach(b => b.onclick = () => this.openConv(b.dataset.id));
  },

  updateChat(id, patch) {
    Object.assign(CHATS.find(c => c.id === id), patch);
    this.renderList();
  },

  openConv(id) {
    this.conv = id;
    const c = CHATS.find(x => x.id === id);
    if (c.unread) c.unread = false;
    this.renderList();
    if (!this.log(id)) {
      const log = h(`<div class="tm-log" data-conv="${id}"></div>`);
      $('.tm-scroll').appendChild(log);
      if (Social.isSocial(id)) Social.seed(id, log);
    }
    $$('.tm-log').forEach(l => l.hidden = l.dataset.conv !== id);
    $('.tm-compose textarea').placeholder = id === 'nexo' ? 'Escreva sua dúvida para o Atlas…' : Social.isSocial(id) ? Social.placeholder(id) : `Escreva uma mensagem para ${CONFIG.tech.first}…`;
    $('.tm-panel[data-panel="chat"]').classList.toggle('is-social', id !== 'nexo');
    this.renderSuggestions();
    this.setTab('chat');
    this.renderHead();
    this.scrollBottom(true);
    if (this.rail !== 'chat') this.setRail('chat');
    fire('conv', id);
  },

  renderHead() {
    const head = $('.tm-head');
    if (!head) return;
    if (Social.isSocial(this.conv)) { head.innerHTML = Social.head(this.conv); return; }
    if (this.conv === 'lucas') {
      head.innerHTML = `
        <div class="tm-head-id">${avatar(CONFIG.tech.initials, { size: 36, presence: 'available' })}
          <div><h1>${esc(CONFIG.tech.full)}</h1><small>${esc(CONFIG.tech.role)} · ${esc(S.ticket?.group || 'Suporte de TI')}</small></div></div>
        <nav class="tm-tabs"><button class="on" tabindex="-1">Chat</button><button tabindex="-1">Arquivos</button><button tabindex="-1">Fotos</button></nav>
        <div class="tm-head-r">
          ${S.ticket ? `<span class="tm-ctx-chip">${ic('link', 13)} ${S.ticket.number}</span>` : ''}
          <button class="icon-btn" tabindex="-1" title="Chamada de vídeo" data-call="lucas" data-video="1">${ic('video', 19)}</button><button class="icon-btn" tabindex="-1" title="Chamada de áudio" data-call="lucas">${ic('phone', 18)}</button>
        </div>`;
      return;
    }
    const open = S.ticket && !['closed'].includes(S.ticket.stateKey) ? 1 : 0;
    head.innerHTML = `
      <div class="tm-head-id">${nexoAv(36)}
        <div><h1>Atlas <span class="tm-app-tag">App</span></h1><small><i class="dot-ok"></i> Assistente de TI da ${esc(CONFIG.company)}</small></div></div>
      <nav class="tm-tabs">
        <button data-tab="chat" class="${this.tab === 'chat' ? 'on' : ''}">Conversa</button>
        <button data-tab="tickets" class="${this.tab === 'tickets' ? 'on' : ''}">Meus chamados${open ? `<i class="tab-count">${open}</i>` : ''}</button>
        <button data-tab="about" class="${this.tab === 'about' ? 'on' : ''}">Sobre</button>
      </nav>
      <div class="tm-head-r">
        <span class="tm-snow-chip" title="Conectado a ${esc(CONFIG.instance)}"><i></i>ServiceNow</span>
        <button class="icon-btn" tabindex="-1">${ic('more', 19)}</button>
      </div>`;
    $$('.tm-tabs [data-tab]', head).forEach(b => b.onclick = () => this.setTab(b.dataset.tab));
  },

  setTab(tab) {
    this.tab = tab;
    $$('.tm-panel').forEach(p => p.hidden = p.dataset.panel !== tab);
    $$('.tm-tabs [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
    if (tab === 'tickets') this.renderTickets();
  },

  // ---------- mensagens ----------
  log(conv = 'nexo') { return $(`.tm-log[data-conv="${conv}"]`); },

  scrollBottom(instant) {
    const sc = $('.tm-scroll');
    if (!sc) return;
    sc.scrollTo({ top: sc.scrollHeight, behavior: instant ? 'auto' : 'smooth' });
  },

  divider(text, conv = 'nexo') {
    this.log(conv).appendChild(h(`<div class="tm-divider"><span>${esc(text)}</span></div>`));
  },

  setPending(img) {
    this.pending = img;
    const box = $('.tm-att');
    box.hidden = !img;
    $('.tm-compose').classList.toggle('has-text', !!img || !!$('.tm-compose textarea').value.trim());
    if (!img) { box.innerHTML = ''; return; }
    box.innerHTML = `<div class="tm-att-chip"><img src="${img.src}" alt=""><span><b>${esc(img.name)}</b><small>Imagem · pronta para enviar</small></span><button type="button" class="icon-btn xs" title="Remover">${ic('x', 14)}</button></div>`;
    $('.icon-btn', box).onclick = () => this.setPending(null);
  },

  addUser(text, conv = 'nexo', img) {
    const el = h(`<div class="msg me is-in">
      <div class="msg-meta"><span>${clock()}</span></div>
      ${img ? `<button class="msg-img" type="button"><img src="${img.src}" alt="Imagem enviada"></button>` : ''}
      ${text ? `<div class="msg-bubble">${esc(text)}</div>` : ''}
      <div class="msg-seen">${ic('check', 12)} Visto</div>
    </div>`);
    if (img) $('.msg-img', el).onclick = () => lightbox(img.src);
    this.log(conv).appendChild(el);
    Sound.play('send');
    this.scrollBottom();
    return el;
  },

  addBot(content, { conv = 'nexo', ai = true, feedback = false, sender, senderAv, cite } = {}) {
    const isNexo = !sender;
    const el = h(`<div class="msg bot is-in">
      <div class="msg-av">${isNexo ? nexoAv(32) : senderAv}</div>
      <div class="msg-body">
        <div class="msg-meta"><b>${esc(sender || 'Atlas')}</b><span>${clock()}</span>${isNexo && ai ? `<span class="ai-tag">${ic('sparkle', 11)} Gerado por IA</span>` : ''}</div>
        <div class="msg-content"></div>
        ${feedback ? `<div class="msg-fb">
          <button class="icon-btn xs fb" data-v="up" title="Útil">${ic('thumbUp', 14)}</button>
          <button class="icon-btn xs fb" data-v="down" title="Não útil">${ic('thumbDown', 14)}</button>
          <span class="msg-fb-l">${cite ? `${cite} referências` : ''}</span></div>` : ''}
      </div>
    </div>`);
    const c = $('.msg-content', el);
    if (typeof content === 'string') c.innerHTML = content; else c.appendChild(content);
    $$('.fb', el).forEach(b => b.onclick = () => {
      $$('.fb', el).forEach(x => x.classList.remove('on')); b.classList.add('on');
      Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/sys_feedback', status: 201, ms: 140, note: `Feedback **${b.dataset.v === 'up' ? 'útil' : 'não útil'}** registrado para a resposta` });
    });
    this.log(conv).appendChild(el);
    Sound.play('receive');
    this.scrollBottom();
    return el;
  },

  typing(on, conv = 'nexo', who) {
    const log = this.log(conv);
    $('.msg-typing', log)?.remove();
    if (!on) return;
    log.appendChild(h(`<div class="msg bot msg-typing">
      <div class="msg-av">${who ? avatar(CONFIG.tech.initials, { size: 32, presence: 'available' }) : nexoAv(32)}</div>
      <div class="msg-body"><div class="typing-bubble"><i></i><i></i><i></i></div>
      <div class="typing-l">${who ? esc(who) : 'Atlas'} está digitando…</div></div></div>`));
    this.scrollBottom();
  },

  /** Passos de raciocínio estilo "Copilot" (buscando na base, etc.) */
  thinking(steps, conv = 'nexo') {
    const el = h(`<div class="msg bot is-in msg-think">
      <div class="msg-av">${nexoAv(32)}</div>
      <div class="msg-body"><div class="think">
        ${steps.map((s, i) => `<div class="think-step" data-i="${i}"><span class="think-ic"><i class="spin"></i></span><span>${md(s)}</span></div>`).join('')}
      </div></div></div>`);
    this.log(conv).appendChild(el);
    this.scrollBottom();
    return {
      el,
      done(i, label) {
        const st = $(`.think-step[data-i="${i}"]`, el);
        st.classList.add('is-done');
        $('.think-ic', st).innerHTML = ic('check', 14);
        if (label) st.lastElementChild.innerHTML = md(label);
      },
      active(i) { $(`.think-step[data-i="${i}"]`, el).classList.add('is-active'); },
      collapse(summary) {
        el.classList.add('is-collapsed');
        $('.think', el).insertAdjacentHTML('afterbegin', `<button class="think-sum" type="button">${ic('check', 14)} ${md(summary)} ${ic('chevD', 14)}</button>`);
        $('.think-sum', el).onclick = () => el.classList.toggle('is-collapsed');
      },
    };
  },

  /** revela texto palavra a palavra (streaming) */
  async stream(el, mdText, wps = 28, raw = false) {
    if (!raw) mdText = trMd(mdText);
    const words = mdText.split(/(\s+)/);
    let acc = '';
    el.classList.add('is-streaming');
    for (const w of words) {
      acc += w;
      el.innerHTML = md(acc);
      if (w.trim()) await sleep(1000 / wps);
    }
    el.classList.remove('is-streaming');
  },

  sugs: {},
  setSuggestions(list, conv = this.conv) {
    this.sugs[conv] = list;
    if (conv === this.conv) this.renderSuggestions();
  },
  renderSuggestions() {
    const box = $('.tm-suggest');
    if (!box) return;
    const list = this.sugs[this.conv] || [];
    box.innerHTML = list.map((s, i) => `<button type="button" class="chip-sug" data-i="${i}">${ic('sparkle', 13)} ${esc(s.label)}</button>`).join('');
    $$('.chip-sug', box).forEach(b => b.onclick = () => { const s = list[b.dataset.i]; this.setSuggestions([]); s.run(); });
  },

  /** modo apresentação: procura "Atlas" na pesquisa e abre o chat */
  async findAtlas() {
    const sIn = $('.tm-search input');
    await press(sIn);
    sIn.focus();
    await sleep(300);
    await typeInto(sIn, 'Atlas', 8);
    await sleep(700);
    await press($('.tm-sres [data-id="nexo"]'));
    sIn.blur();
    await sleep(500);
  },

  /** modo apresentação: clica no campo e cola o print (Ctrl + V) */
  async pasteSample() {
    const ta = $('.tm-compose textarea');
    if (S.auto) { await Cursor.moveTo(ta, 0.3); Cursor.click(); }
    ta.focus();
    await sleep(300);
    await Keys.show(['Ctrl', 'V'], 1100);
    this.setPending({ src: SAMPLE_PRINT, name: 'Recorte 2026-12-01 094112.png', sample: true });
    Sound.play('tap');
    await sleep(900);
  },

  /** anexa o print de exemplo pelo menu (modo apresentação) */
  async attachSample() {
    await press($('.tm-attach'));
    await sleep(350);
    await press($('.tm-attach-menu [data-src="sample"]'));
    await sleep(400);
  },

  async typeAndSend(text) {
    const ta = $('.tm-compose textarea');
    if (S.auto) { await Cursor.moveTo(ta, 0.3); Cursor.click(); }
    await typeInto(ta, tr(text), 38);
    await sleep(300);
    $('.tm-send').classList.add('is-pressing');
    await sleep(200);
    $('.tm-send').classList.remove('is-pressing');
    $('.tm-compose').requestSubmit();
    ta.blur();
  },

  // ---------- notificações ----------
  notify({ title, text, kind = 'nexo', go }) {
    const feed = $('.tm-feed');
    const item = h(`<button class="tm-act is-new" tabindex="-1">
      ${kind === 'tech' ? avatar(CONFIG.tech.initials, { size: 32, presence: 'available' }) : nexoAv(32)}
      <span class="tm-act-txt"><b>${esc(title)}</b><small>${md(text)}</small><em>${clock()} · Atlas</em></span>
    </button>`);
    if (go) item.onclick = go;
    feed.prepend(item);
    this.unread++;
    this.updateBadge();
    Sound.play('notify');
    toast({ app: 'Atlas', title, text, kind, go });
  },

  updateBadge() {
    const b = $('.tm-rail-btn[data-rail="activity"] .badge');
    b.hidden = !this.unread; b.textContent = this.unread;
    if (this.unread) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  },

  renderFeed() {
    $('.tm-feed').innerHTML = Social.feedSeed().map(s => `<button class="tm-act" data-go="${s.go}" tabindex="-1">${s.av}<span class="tm-act-txt"><b>${esc(s.t)}</b><small>${esc(s.d)}</small><em>${s.when}</em></span></button>`).join('');
    $$('.tm-feed [data-go]').forEach(b => b.onclick = () => this.openConv(b.dataset.go));
  },

  // ---------- aba "Meus chamados" ----------
  renderTickets() {
    const p = $('.tm-panel[data-panel="tickets"]');
    if (!p) return;
    const t = S.ticket;
    const steps = ['Aberto', 'Atribuído', 'Em andamento', 'Resolvido'];
    const idx = t ? { new: 0, assigned: 1, progress: 2, resolved: 3, closed: 3 }[t.stateKey] : -1;
    const active = t ? `
      <article class="tk-card">
        <header>
          <div><span class="tk-num">${t.number}</span><h3>${esc(t.short)}</h3></div>
          <span class="pill ${t.stateKey}">${t.state}</span>
        </header>
        <ol class="stepper">${steps.map((s, i) => `<li class="${i < idx ? 'done' : i === idx ? 'cur' : ''}"><i>${i < idx || (i === idx && i === 3) ? ic('check', 12) : ''}</i><span>${s}</span></li>`).join('')}</ol>
        <dl class="tk-facts">
          <div><dt>Prioridade</dt><dd><span class="prio ${PRIORITY[t.priority].cls}">${PRIORITY[t.priority].label}</span></dd></div>
          <div><dt>Equipe</dt><dd>${esc(t.group)}</dd></div>
          <div><dt>Responsável</dt><dd>${t.assignee ? `${avatar(CONFIG.tech.initials, { size: 20, presence: 'available' })} ${esc(t.assignee)}` : 'Aguardando atribuição'}</dd></div>
          <div><dt>${t.stateKey === 'resolved' || t.stateKey === 'closed' ? 'Resolvido às' : 'SLA de resposta'}</dt><dd>${t.resolvedAt ? t.resolvedAt : `<span class="sla-txt" data-sla>${slaText(t)}</span>`}</dd></div>
        </dl>
        ${t.parent ? `<div class="tk-parent">${ic('link', 14)} Vinculado ao incidente principal <b>${t.parent}</b> · ${S.majorCount} pessoas afetadas</div>` : ''}
        <div class="tk-updates">
          <h4>Atualizações</h4>
          ${t.timeline.slice().reverse().map(u => `<div class="tk-up"><span>${u.t}</span><p>${md(u.text)}</p></div>`).join('')}
        </div>
        <footer>
          ${t.assignee && t.stateKey !== 'resolved' && t.stateKey !== 'closed' ? `<button class="btn primary sm" data-act="chat">${ic('chat', 15)} Conversar com ${CONFIG.tech.first}</button>` : ''}
          <button class="btn sm" data-act="snow">${ic('external', 15)} Abrir no ServiceNow</button>
        </footer>
      </article>` : `
      <div class="tk-empty">${ic('check', 22)}<div><b>Nenhum chamado em aberto</b><small>Quando o Atlas abrir um chamado para você, ele aparece aqui com status e SLA em tempo real.</small></div></div>`;
    p.innerHTML = `
      <div class="tk-wrap">
        <div class="tk-top"><div><h2>Meus chamados</h2><small>${ic('refresh', 13)} Sincronizado com ServiceNow · ${clock()}</small></div></div>
        <h5 class="tk-sec">Em aberto</h5>
        ${active}
        <h5 class="tk-sec">Histórico</h5>
        <div class="tk-past">${PAST_TICKETS.map(x => `
          <div class="tk-row"><span class="tk-num">${x.number}</span><b>${esc(x.short)}</b><span class="pill resolved">${x.state}</span><small>${x.date}</small><span class="tk-stars">${'★'.repeat(x.rating)}<i>${'★'.repeat(5 - x.rating)}</i></span></div>`).join('')}
        </div>
      </div>`;
    $('[data-act="chat"]', p)?.addEventListener('click', () => Flow.openTechChat());
    $('[data-act="snow"]', p)?.addEventListener('click', () => App.setView('split'));
  },

  renderAbout() {
    $('.tm-panel[data-panel="about"]').innerHTML = `
      <div class="ab-wrap">
        <div class="ab-hero">${nexoAv(64)}<div><h2>Atlas</h2><p>Assistente de suporte de TI da ${esc(CONFIG.company)} · versão 1.4.0</p></div></div>
        <div class="ab-grid">
          <section><h4>${ic('book', 16)} Responde com a base oficial</h4><p>Usa os artigos da base de conhecimento do ServiceNow e mostra a fonte de cada orientação.</p></section>
          <section><h4>${ic('layers', 16)} Abre chamados completos</h4><p>Quando não resolve, cria o incidente já com categoria, prioridade sugerida, tentativas e o histórico da conversa.</p></section>
          <section><h4>${ic('alert', 16)} Detecta incidentes em massa</h4><p>Agrupa relatos parecidos e vincula ao incidente principal, para o suporte agir uma única vez.</p></section>
          <section><h4>${ic('bell', 16)} Avisa você no Teams</h4><p>Atualizações do chamado, mensagens do técnico e pesquisa de satisfação chegam aqui.</p></section>
        </div>
        <h5 class="tk-sec">Conexões</h5>
        <div class="ab-conn">
          <div>${ic('cloud', 18)}<span><b>ServiceNow</b><small>${esc(CONFIG.instance)} · Table API, Knowledge, Assessments</small></span><span class="pill resolved">Conectado</span></div>
          <div>${ic('shield', 18)}<span><b>Microsoft Entra ID</b><small>Login único · identidade do solicitante</small></span><span class="pill resolved">Conectado</span></div>
        </div>
        <h5 class="tk-sec">Privacidade</h5>
        <p class="ab-p">O Atlas não pede nem armazena senhas. Dados pessoais detectados nas mensagens são mascarados antes de qualquer envio à IA.</p>
        <p class="ab-p muted">Demonstração com dados fictícios · Hackathon ${esc(CONFIG.company)}</p>
      </div>`;
  },
};

function slaText(t) {
  if (!t || !t.slaDue) return '—';
  const left = Math.max(0, t.slaDue - Date.now());
  const m = Math.ceil(left / 60000);
  return m >= 60 ? `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}min restantes` : `${m} min restantes`;
}

// ---------- ampliar imagem ----------
function lightbox(src) {
  const m = h(`<div class="modal-bg lightbox"><img src="${src}" alt=""><button class="icon-btn">${ic('x', 20)}</button></div>`);
  document.body.appendChild(m);
  m.onclick = () => m.remove();
}

// ---------- toast global ----------
function toast({ app = 'Atlas', title, text, kind = 'nexo', go, ms = 6000 }) {
  const el = h(`<div class="toast" role="status">
    <div class="toast-app">${ic('team', 13)} Microsoft Teams</div>
    <div class="toast-row">
      ${kind === 'tech' ? avatar(CONFIG.tech.initials, { size: 40, presence: 'available' }) : nexoAv(40)}
      <div><b>${esc(title)}</b><p>${md(text)}</p><small>${esc(app)}</small></div>
      <button class="icon-btn xs toast-x">${ic('x', 14)}</button>
    </div>
  </div>`);
  $('#toasts').appendChild(el);
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 350); };
  $('.toast-x', el).onclick = e => { e.stopPropagation(); close(); };
  if (go) el.onclick = () => { go(); close(); };
  setTimeout(close, ms);
}
