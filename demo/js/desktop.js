/* =========================================================
   Prólogo: o computador do Rafael
   Outlook dá erro → print (Win+Shift+S) → abre o Teams
   ========================================================= */

const DK_UI = {
  home: { pt: 'Página Inicial', en: 'Home', es: 'Inicio' },
  sendrecv: { pt: 'Enviar/Receber', en: 'Send / Receive', es: 'Enviar y recibir' },
  view: { pt: 'Exibir', en: 'View', es: 'Vista' },
  sendAll: { pt: 'Enviar/Receber Todas as Pastas', en: 'Send/Receive All Folders', es: 'Enviar y recibir todas las carpetas' },
  offline: { pt: 'Trabalhar Offline', en: 'Work Offline', es: 'Trabajar sin conexión' },
  newMail: { pt: 'Novo E-mail', en: 'New Email', es: 'Nuevo correo' },
  inbox: { pt: 'Caixa de Entrada', en: 'Inbox', es: 'Bandeja de entrada' },
  drafts: { pt: 'Rascunhos', en: 'Drafts', es: 'Borradores' },
  sent: { pt: 'Itens Enviados', en: 'Sent Items', es: 'Elementos enviados' },
  outbox: { pt: 'Caixa de Saída', en: 'Outbox', es: 'Bandeja de salida' },
  notSent: { pt: 'Não enviado', en: 'Not sent', es: 'No enviado' },
  mails: [
    { s: { pt: 'Proposta comercial — Cliente Alfa', en: 'Sales proposal — Alpha Client', es: 'Propuesta comercial — Cliente Alfa' }, to: 'compras@alfa.demo', t: '08:52' },
    { s: { pt: 'Re: Reunião de alinhamento', en: 'Re: Alignment meeting', es: 'Re: Reunión de alineación' }, to: 'Ana Souza', t: '09:10' },
    { s: { pt: 'Contrato revisado (v3)', en: 'Revised contract (v3)', es: 'Contrato revisado (v3)' }, to: 'juridico@isit.demo', t: '09:27' },
  ],
  reading: { pt: 'Olá! Segue a proposta atualizada com os valores que combinamos. Qualquer dúvida, estou à disposição.', en: 'Hi! Here is the updated proposal with the prices we agreed on. Let me know if you have any questions.', es: '¡Hola! Te envío la propuesta actualizada con los valores que acordamos. Cualquier duda, quedo a disposición.' },
  sending: { pt: 'Enviando 3 de 3…', en: 'Sending 3 of 3…', es: 'Enviando 3 de 3…' },
  errorStatus: { pt: 'Erro ao enviar · 3 itens na Caixa de Saída', en: 'Send error · 3 items in Outbox', es: 'Error al enviar · 3 elementos en la Bandeja de salida' },
  ready: { pt: 'Caixa de Saída: 3 itens · Conectado', en: 'Outbox: 3 items · Connected', es: 'Bandeja de salida: 3 elementos · Conectado' },
  errTitle: { pt: 'Erro ao enviar (0x800CCC0E):', en: 'Send error (0x800CCC0E):', es: 'Error al enviar (0x800CCC0E):' },
  errText: { pt: 'Não foi possível conectar ao servidor de envio (SMTP). Verifique sua conexão.', en: 'Couldn\'t connect to the outgoing (SMTP) server. Check your connection.', es: 'No se pudo conectar al servidor de envío (SMTP). Verifica tu conexión.' },
  details: { pt: 'Detalhes', en: 'Details', es: 'Detalles' },
  snipMode: { pt: 'Recorte retangular · arraste para selecionar', en: 'Rectangle snip · drag to select', es: 'Recorte rectangular · arrastra para seleccionar' },
  snipped: { pt: 'Recorte copiado para a área de transferência', en: 'Snip copied to clipboard', es: 'Recorte copiado al portapapeles' },
  snipTool: { pt: 'Ferramenta de Captura', en: 'Snipping Tool', es: 'Herramienta Recortes' },
  search: { pt: 'Pesquisar', en: 'Search', es: 'Buscar' },
};

/** teclas em destaque na tela (ex.: Win + Shift + S) */
const Keys = {
  async show(keys, ms = 1300) {
    $('.keys-ov')?.classList.add('out');
    const el = h(`<div class="keys-ov">${keys.map((k, i) => `${i ? '<span>+</span>' : ''}<kbd>${esc(k)}</kbd>`).join('')}</div>`);
    document.body.appendChild(el);
    Sound.play('click');
    await sleep(ms);
    el.classList.add('out');
    setTimeout(() => el.parentNode && el.parentNode.removeChild(el), 400);
  },
};

const Desktop = {
  mount() {
    const u = CONFIG.user;
    $('#pane-desktop').innerHTML = `
    <div class="dk">
      <div class="dk-win ol">
        <div class="ol-title">
          <span class="ol-logo">${ic('mail', 13)}</span>
          <span class="ol-tt">${L3(DK_UI.outbox)} — ${esc(u.first.toLowerCase())}@${esc(CONFIG.company.toLowerCase())}.demo — Outlook</span>
          <span class="ol-ctl"><i>—</i><i>▢</i><i>✕</i></span>
        </div>
        <div class="ol-tabs"><span>${L3(DK_UI.home)}</span><span class="on">${L3(DK_UI.sendrecv)}</span><span>${L3(DK_UI.view)}</span></div>
        <div class="ol-ribbon">
          <button class="ol-big" data-act="sendrecv">${ic('refresh', 22)}<span>${L3(DK_UI.sendAll)}</span></button>
          <button class="ol-big">${ic('cloud', 22)}<span>${L3(DK_UI.offline)}</span></button>
          <span class="ol-sep"></span>
          <button class="ol-big">${ic('edit', 22)}<span>${L3(DK_UI.newMail)}</span></button>
        </div>
        <div class="ol-body">
          <nav class="ol-folders">
            <b>${esc(u.first.toLowerCase())}@${esc(CONFIG.company.toLowerCase())}.demo</b>
            <span>${ic('inbox', 14)} ${L3(DK_UI.inbox)} <em>12</em></span>
            <span>${ic('edit', 14)} ${L3(DK_UI.drafts)}</span>
            <span>${ic('send', 14)} ${L3(DK_UI.sent)}</span>
            <span class="on">${ic('upload', 14)} ${L3(DK_UI.outbox)} <em>3</em></span>
          </nav>
          <div class="ol-list">
            ${DK_UI.mails.map((m, i) => `<div class="ol-mail${i === 0 ? ' on' : ''}"><b>${esc(m.to)}</b><span>${esc(L3(m.s))}</span><small><i>${L3(DK_UI.notSent)}</i> · ${m.t}</small></div>`).join('')}
          </div>
          <div class="ol-read">
            <h3>${esc(L3(DK_UI.mails[0].s))}</h3>
            <small>${esc(CONFIG.user.full)} → compras@alfa.demo</small>
            <p>${esc(L3(DK_UI.reading))}</p>
            <div class="ol-att">${ic('clip', 13)} Proposta_Alfa_v2.pdf</div>
          </div>
        </div>
        <div class="ol-status"><span class="ol-st-txt">${L3(DK_UI.ready)}</span></div>
        <div class="ol-dialog" hidden>
          <div class="old-h">Microsoft Outlook <i>✕</i></div>
          <div class="old-b"><span class="old-x">✕</span><div><b>${L3(DK_UI.errTitle)}</b><p>${L3(DK_UI.errText)}</p></div></div>
          <div class="old-f"><button>${L3(DK_UI.details)}</button><button class="ok">OK</button></div>
        </div>
      </div>

      <div class="dk-snip" hidden>
        <div class="dk-snip-bar">${ic('edit', 14)} ${L3(DK_UI.snipMode)}</div>
        <div class="dk-sel"></div>
      </div>
      <div class="dk-flash"></div>

      <div class="dk-toast" hidden>
        <small>${ic('image', 12)} ${L3(DK_UI.snipTool)}</small>
        <div><img src="${SAMPLE_PRINT}" alt=""><b>${L3(DK_UI.snipped)}</b></div>
      </div>

      <div class="dk-task">
        <span class="dk-start">${ic('apps', 18)}</span>
        <span class="dk-search">${ic('search', 14)} ${L3(DK_UI.search)}</span>
        <span class="dk-app on" title="Outlook">${ic('mail', 18)}</span>
        <span class="dk-app teams" data-app="teams" title="Microsoft Teams">${ic('team', 18)}<i class="dk-badge">2</i></span>
        <span class="dk-app" title="Edge">${ic('cloud', 18)}</span>
        <span class="dk-app" title="Explorer">${ic('files', 18)}</span>
        <span class="dk-tray">${ic('network', 14)} ${ic('volume', 14)} <b class="dk-clock">${clock()}</b></span>
      </div>
    </div>`;
    $('#pane-desktop [data-act="sendrecv"]').onclick = () => this.error();
    $('#pane-desktop .old-f .ok').onclick = () => { $('#pane-desktop .ol-dialog').hidden = true; };
    $('#pane-desktop [data-app="teams"]').onclick = () => App.setView('teams');
    setInterval(() => { const c = $('#pane-desktop .dk-clock'); if (c) c.textContent = clock(); }, 20000);
  },

  async error() {
    const root = $('#pane-desktop');
    const st = $('.ol-st-txt', root), dlg = $('.ol-dialog', root);
    dlg.hidden = true;
    st.innerHTML = `<i class="spin"></i> ${L3(DK_UI.sending)}`;
    await sleep(1400);
    st.textContent = L3(DK_UI.errorStatus);
    $('.ol-status', root).classList.add('is-err');
    dlg.hidden = false;
    Sound.play('alert');
  },

  /** sequência automática do prólogo */
  async play() {
    const root = $('#pane-desktop');
    // 1. tenta enviar e dá erro
    await press($('[data-act="sendrecv"]', root));
    await this.error();
    await sleep(2200);

    // 2. Win + Shift + S → recorta o erro
    await Keys.show(['Win', 'Shift', 'S'], 1300);
    const snip = $('.dk-snip', root), sel = $('.dk-sel', root), dlg = $('.ol-dialog', root);
    snip.hidden = false;
    await sleep(500);
    const r = dlg.getBoundingClientRect(), pr = root.getBoundingClientRect();
    const x0 = r.left - pr.left - 10, y0 = r.top - pr.top - 10, w = r.width + 20, hgt = r.height + 20;
    if (S.auto) { await Cursor.moveTo(dlg, 0, 0); }
    sel.style.cssText = `left:${x0}px;top:${y0}px;width:0;height:0`;
    sel.classList.add('on');
    await sleep(60);
    sel.style.transition = `width ${900 / CONFIG.speed}ms ease, height ${900 / CONFIG.speed}ms ease`;
    sel.style.width = w + 'px'; sel.style.height = hgt + 'px';
    if (S.auto) {
      Cursor.el.style.transition = `transform ${900 / CONFIG.speed}ms ease`;
      Cursor.x = r.right + 10; Cursor.y = r.bottom + 10;
      Cursor.el.style.transform = `translate(${Cursor.x}px, ${Cursor.y}px)`;
    }
    await sleep(1000);
    // flash + "recorte copiado"
    const fl = $('.dk-flash', root);
    fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    Sound.play('tap');
    snip.hidden = true; sel.classList.remove('on'); sel.style.transition = '';
    const toastEl = $('.dk-toast', root);
    toastEl.hidden = false;
    await sleep(2200);

    // 3. abre o Teams pela barra de tarefas
    await press($('[data-app="teams"]', root));
    toastEl.hidden = true;
  },

  reset() {
    const root = $('#pane-desktop');
    if (!root) return;
    $('.ol-dialog', root).hidden = true;
    $('.ol-status', root).classList.remove('is-err');
    $('.ol-st-txt', root).textContent = L3(DK_UI.ready);
  },
};
