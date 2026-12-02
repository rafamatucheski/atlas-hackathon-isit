/* =========================================================
   ServiceNow · Service Operations Workspace (simulado)
   Visão do técnico — sincronizada ao vivo com o Teams
   ========================================================= */

const Snow = {
  sel: 'INC0010231',
  queue: QUEUE_SEED.map(q => ({ ...q })),
  acts: {},
  bell: 0,
  prevForm: {},
  composerMode: 'comment',

  mount() {
    $('#pane-snow').innerHTML = `
    <div class="sn">
      <header class="sn-top">
        <div class="sn-logo"><span class="sn-word">service<b>now</b></span><span class="sn-ws">Service Operations Workspace</span></div>
        <label class="sn-search">${ic('search', 15)}<input placeholder="Pesquisar" tabindex="-1"></label>
        <div class="sn-top-r">
          <button class="icon-btn sm on-dark" tabindex="-1">${ic('star', 17)}</button>
          <button class="icon-btn sm on-dark sn-bell" tabindex="-1">${ic('bell', 17)}<i class="badge" hidden>0</i></button>
          ${avatar(CONFIG.tech.initials, { size: 28, presence: 'available', color: '#0f7b6c' })}
        </div>
      </header>
      <div class="sn-body">
        <nav class="sn-rail">
          <button tabindex="-1">${ic('home', 19)}</button>
          <button class="on" tabindex="-1">${ic('list', 19)}</button>
          <button tabindex="-1">${ic('inbox', 19)}</button>
          <button tabindex="-1">${ic('chart', 19)}</button>
          <button tabindex="-1">${ic('book', 19)}</button>
        </nav>
        <div class="sn-work">
          <div class="sn-tabs"></div>
          <div class="sn-cols">
            <aside class="sn-queue">
              <div class="sn-q-head">
                <div><b>Incidentes · Minha equipe</b><small>Mensageria &amp; Colaboração</small></div>
                <span class="sn-q-count"></span>
              </div>
              <div class="sn-q-filters"><span class="on">Ativos</span><span>Não atribuídos</span><span>Meus</span></div>
              <div class="sn-q-list"></div>
            </aside>
            <section class="sn-record"></section>
          </div>
        </div>
      </div>
    </div>`;

    this.acts.INC0010231 = [
      { kind: 'system', t: '09:38', text: `Filho vinculado: **INC0010230** (via Atlas · Teams)` },
      { kind: 'work', t: '09:34', who: 'Carla Nunes', text: 'Conector de saída do Exchange Online com fila acumulada. Aplicando correção com a Microsoft.' },
      { kind: 'system', t: '09:31', text: 'Incidente em massa **aceito** · Gestor de incidentes: Carla Nunes' },
      { kind: 'ai', t: '09:30', text: '**Atlas** detectou 9 conversas semelhantes em 15 min sobre envio de e-mails. Proposta de incidente em massa criada.' },
    ];

    on('ticket', d => this.onTicket(d));
    on('snow-activity', a => this.addAct(S.ticket?.number, a));
    on('major', n => { const q = this.queue.find(x => x.major); if (q) q.children = n; this.renderQueue(); if (this.sel === 'INC0010231') this.update(); });

    this.renderTabs();
    this.renderQueue();
    this.renderRecord();
  },

  // ---------- abas ----------
  renderTabs() {
    const t = S.ticket;
    const tabs = [{ id: 'INC0010231', label: 'INC0010231' }];
    if (t) tabs.push({ id: t.number, label: t.number, fresh: true });
    $('.sn-tabs').innerHTML = `
      <button class="sn-tab is-list" tabindex="-1">${ic('list', 14)} Lista</button>
      ${tabs.map(x => `<button class="sn-tab${x.id === this.sel ? ' on' : ''}${x.fresh ? ' fresh' : ''}" data-id="${x.id}">${ic('layers', 14)} ${x.label}<i>${ic('x', 12)}</i></button>`).join('')}`;
    $$('.sn-tab[data-id]').forEach(b => b.onclick = () => this.select(b.dataset.id));
  },

  // ---------- fila ----------
  renderQueue() {
    const list = $('.sn-q-list');
    if (!list) return;
    $('.sn-q-count').textContent = this.queue.length;
    list.innerHTML = this.queue.map(q => `
      <button class="sn-q-row${q.number === this.sel ? ' on' : ''}${q.fresh ? ' is-fresh' : ''}" data-n="${q.number}">
        <span class="prio-dot ${PRIORITY[q.priority].cls}" title="${PRIORITY[q.priority].label}">${PRIORITY[q.priority].short}</span>
        <span class="sn-q-txt">
          <small>${q.number}${q.major ? ' · <b class="mi">Incidente em massa</b>' : ''}${q.teams ? ` · <b class="via-teams">${ic('team', 11)} Teams</b>` : ''}</small>
          <b>${esc(q.short)}</b>
          <em>${esc(q.state)} · ${esc(q.who)}${q.major ? ` · ${q.children} filhos` : ''}</em>
        </span>
        <span class="sn-q-time">${q.updated}</span>
      </button>`).join('');
    $$('.sn-q-row').forEach(r => r.onclick = () => this.select(r.dataset.n));
  },

  select(n) {
    if (n !== 'INC0010231' && (!S.ticket || S.ticket.number !== n)) return;
    this.sel = n;
    this.renderTabs(); this.renderQueue(); this.renderRecord();
  },

  // ---------- registro ----------
  rec() {
    if (S.ticket && this.sel === S.ticket.number) return { ...S.ticket, own: true };
    const tp = TOPICS.outlook;
    return {
      number: 'INC0010231', short: tp.major.title, priority: 1, state: 'Em andamento', stateKey: 'progress',
      category: 'E-mail e colaboração', sub: 'Envio de mensagens', ci: 'Exchange Online', group: 'Mensageria & Colaboração',
      impact: 'Toda a empresa', urgency: 'Alta', assignee: 'Carla Nunes', caller: 'Atlas (detecção automática)', channel: 'Detecção automática · Atlas',
      openedAt: '09:30', major: true, children: S.majorCount,
    };
  },

  renderRecord() {
    const box = $('.sn-record');
    const r = this.rec();
    box.innerHTML = `
      <div class="sn-rec">
        <div class="sn-rec-head">
          <div class="sn-rec-title"><span class="sn-rec-ic">${ic('layers', 18)}</span>
            <div><small>Incidente · ${r.number}</small><h2>${esc(r.short)}</h2></div></div>
          <div class="sn-rec-actions"></div>
        </div>
        <div class="sn-rec-badges"></div>
        <div class="sn-sla"></div>
        <div class="sn-resolve" hidden></div>
        <div class="sn-rec-cols">
          <div class="sn-main">
            <div class="sn-sec-h">Detalhes</div>
            <div class="sn-form"></div>
            <div class="sn-sec-h">Atividades</div>
            <div class="sn-composer">
              <div class="sn-comp-tabs">
                <button data-m="comment" class="${this.composerMode === 'comment' ? 'on' : ''}">${ic('team', 13)} Comentários adicionais <small>(cliente vê no Teams)</small></button>
                <button data-m="work" class="${this.composerMode === 'work' ? 'on' : ''}">${ic('lock', 13)} Notas de trabalho</button>
              </div>
              <textarea rows="2" placeholder="Escreva uma mensagem para o solicitante…"></textarea>
              <div class="sn-comp-bar">
                <button class="btn ghost sm sn-suggest" ${r.own ? '' : 'disabled'}>${ic('sparkle', 14)} Sugerir resposta</button>
                <button class="btn snow sm sn-post">Publicar</button>
              </div>
            </div>
            <div class="sn-stream"></div>
          </div>
          <aside class="sn-side"></aside>
        </div>
      </div>`;
    $$('.sn-comp-tabs button', box).forEach(b => b.onclick = () => {
      this.composerMode = b.dataset.m;
      $$('.sn-comp-tabs button', box).forEach(x => x.classList.toggle('on', x === b));
      $('.sn-composer', box).classList.toggle('is-work', this.composerMode === 'work');
    });
    $('.sn-post', box).onclick = () => this.post();
    $('.sn-suggest', box).onclick = () => this.suggest();
    this.prevForm = {};
    this.update(true);
  },

  update(first) {
    const box = $('.sn-record');
    if (!box || !$('.sn-rec', box)) return;
    const r = this.rec();
    const P = PRIORITY[r.priority];

    // ações
    const done = r.stateKey === 'resolved' || r.stateKey === 'closed';
    $('.sn-rec-actions', box).innerHTML = r.own ? `
      ${!r.assignee ? `<button class="btn snow" data-a="assign">${ic('userPlus', 15)} Atribuir a mim</button>` : ''}
      ${r.assignee && !done ? `<button class="btn snow" data-a="resolve">${ic('check', 15)} Resolver</button>` : ''}
      ${done ? `<span class="sn-done">${ic('check', 15)} ${r.state}</span>` : ''}
      <button class="icon-btn" tabindex="-1">${ic('more', 18)}</button>` : `
      <button class="btn" tabindex="-1">${ic('team', 15)} Comunicar afetados</button><button class="icon-btn" tabindex="-1">${ic('more', 18)}</button>`;
    $('[data-a="assign"]', box)?.addEventListener('click', () => Flow.techAssign());
    $('[data-a="resolve"]', box)?.addEventListener('click', () => this.openResolve());

    // selos
    $('.sn-rec-badges', box).innerHTML = `
      <span class="prio ${P.cls}">${P.label}</span>
      <span class="pill ${r.stateKey}">${r.state}</span>
      ${r.major ? `<span class="sn-chip mi">${ic('alert', 13)} Incidente em massa · ${r.children} filhos</span>` : ''}
      ${r.own ? `<span class="sn-chip teams">${ic('team', 13)} Microsoft Teams · Atlas</span>` : `<span class="sn-chip">${ic('sparkle', 13)} Detectado pelo Atlas</span>`}
      <span class="sn-chip muted">${ic('clock', 13)} Aberto às ${r.openedAt}</span>`;

    // SLA
    if (r.own) {
      const total = P.sla * 60000, left = Math.max(0, r.slaDue - Date.now());
      const pct = done ? 100 : Math.max(2, 100 - (left / total) * 100);
      $('.sn-sla', box).innerHTML = `
        <span class="sn-sla-l">${ic('clock', 14)} SLA de resposta · ${P.short}</span>
        <div class="sn-sla-bar"><i style="width:${pct}%" class="${done ? 'ok' : ''}"></i></div>
        <span class="sn-sla-r" ${done ? '' : 'data-sla'}>${done ? 'Cumprido' : slaText(r)}</span>`;
    } else {
      $('.sn-sla', box).innerHTML = `<span class="sn-sla-l">${ic('activity', 14)} Comunicado enviado no Teams para ${r.children} afetados · próxima atualização 10:00</span>`;
    }

    // formulário
    const fields = r.own ? [
      ['Número', r.number], ['Solicitante', `${CONFIG.user.full}`, 'caller'],
      ['Canal', 'Microsoft Teams · Atlas'], ['Estado', r.state],
      ['Categoria', r.category], ['Subcategoria', r.sub],
      ['Item de configuração', r.ci], ['Impacto', r.impact],
      ['Urgência', r.urgency], ['Prioridade', P.label],
      ['Grupo de atribuição', r.group], ['Atribuído a', r.assignee || '—'],
      ['Incidente pai', r.parent || '—', r.parent ? 'link' : ''], ['Base usada', r.kb ? r.kb.id : '—'],
    ] : [
      ['Número', r.number], ['Solicitante', r.caller], ['Canal', r.channel], ['Estado', r.state],
      ['Categoria', r.category], ['Subcategoria', r.sub], ['Item de configuração', r.ci], ['Impacto', r.impact],
      ['Urgência', r.urgency], ['Prioridade', P.label], ['Grupo de atribuição', r.group], ['Atribuído a', r.assignee],
      ['Incidentes filhos', String(r.children)], ['Gestor do incidente', 'Carla Nunes'],
    ];
    const fresh = r.own && r.justCreated;
    $('.sn-form', box).innerHTML = fields.map(([k, v, kind], i) => {
      const changed = !first && this.prevForm[k] !== undefined && this.prevForm[k] !== v;
      const val = kind === 'caller' ? `${avatar(CONFIG.user.initials, { size: 18, presence: 'available', color: '#5b5fc7' })} ${esc(v)}` : kind === 'link' ? `<a>${esc(v)}</a>` : esc(v);
      return `<label class="sn-f${changed ? ' flash' : ''}${fresh ? ' fill' : ''}" style="${fresh ? `animation-delay:${i * 70}ms` : ''}"><span>${k}</span><div class="sn-in">${val}</div></label>`;
    }).join('');
    fields.forEach(([k, v]) => this.prevForm[k] = v);
    if (fresh) S.ticket.justCreated = false;

    // lateral
    const tp = S.ticket?.topic || S.topic;
    $('.sn-side', box).innerHTML = r.own ? `
      <div class="sn-card assist">
        <div class="sn-card-h">${ic('sparkle', 15)} Resumo do Now Assist</div>
        <p>${this.summary(r, tp)}</p>
        <div class="sn-assist-next"><small>Próximo passo sugerido</small>${r.parent ? 'Confirmar a correção do incidente principal e pedir novo teste pelo Teams.' : 'Validar a causa com diagnóstico remoto e pedir novo teste pelo Teams.'}</div>
      </div>
      <div class="sn-card">
        <div class="sn-card-h">${ic('user', 15)} Solicitante</div>
        <div class="sn-person">${avatar(CONFIG.user.initials, { size: 36, presence: 'available', color: '#5b5fc7' })}<div><b>${esc(CONFIG.user.full)}</b><small>${esc(CONFIG.user.dept)}</small><small class="ok">● Disponível no Teams</small></div></div>
        <button class="btn sm full sn-teamschat">${ic('team', 14)} Iniciar chat no Teams</button>
      </div>
      ${r.kb ? `<div class="sn-card">
        <div class="sn-card-h">${ic('book', 15)} Artigo usado pelo Atlas</div>
        <div class="sn-kb"><small>${r.kb.id}</small><b>${esc(r.kb.title)}</b><span class="sn-kb-res">${ic('x', 12)} Não resolveu neste caso</span></div>
      </div>` : `<div class="sn-card gap">
        <div class="sn-card-h">${ic('book', 15)} Lacuna de conhecimento</div>
        <p>O Atlas não encontrou artigo para este assunto. Ao resolver, registre a solução: o <b>Now Assist</b> gera o rascunho do artigo para revisão e o Atlas passa a orientar esse caso.</p>
      </div>`}
      ${r.parent ? `<div class="sn-card mi">
        <div class="sn-card-h">${ic('alert', 15)} Incidente principal</div>
        <button class="sn-parent" data-n="${r.parent}"><small>${r.parent} · P1 · Em andamento</small><b>${esc(tp.major.title)}</b><em>${S.majorCount} incidentes vinculados</em></button>
      </div>` : ''}` : `
      <div class="sn-card assist">
        <div class="sn-card-h">${ic('sparkle', 15)} Detecção do Atlas</div>
        <p>Agrupamento automático de conversas no Teams com o mesmo sintoma (“e-mails presos na Caixa de Saída”), todas ligadas ao CI <b>Exchange Online</b>.</p>
        <div class="sn-mini-chart">${[2, 3, 5, 9, 12, 14, S.majorCount].map(v => `<i style="height:${v / Math.max(15, S.majorCount) * 100}%"></i>`).join('')}</div>
        <small class="muted">Relatos a cada 5 min · último às ${clock()}</small>
      </div>
      <div class="sn-card"><div class="sn-card-h">${ic('team', 15)} Comunicação</div><p>Mensagem proativa enviada pelo Atlas para os ${r.children} afetados no Teams.</p></div>`;
    $('.sn-parent', box)?.addEventListener('click', () => this.select('INC0010231'));
    $('.sn-teamschat', box)?.addEventListener('click', () => { App.setView('split'); Flow.openTechChat(); });

    this.renderStream();
  },

  /** resumo do Now Assist, montado no idioma da demo */
  summary(r, tp) {
    const who = esc(CONFIG.user.first), prompt = esc(tp.prompt);
    const tried = tp.ticket.tried.map(esc).join('; ').toLowerCase();
    const code = r.errorCode ? `<b>${esc(r.errorCode)}</b>` : '', parent = r.parent ? `<b>${r.parent}</b>` : '';
    return L3({
      pt: `${who} relata: “${prompt}”${code ? ` O print anexado mostra o erro ${code} (falha de conexão SMTP).` : ''} Já tentou: ${tried}.${parent ? ` Provável relação com ${parent} (${S.majorCount} relatos).` : ''}`,
      en: `${who} reports: “${prompt}”${code ? ` The attached screenshot shows error ${code} (SMTP connection failure).` : ''} Already tried: ${tried}.${parent ? ` Likely related to ${parent} (${S.majorCount} reports).` : ''}`,
      es: `${who} informa: “${prompt}”${code ? ` La captura adjunta muestra el error ${code} (falla de conexión SMTP).` : ''} Ya intentó: ${tried}.${parent ? ` Probable relación con ${parent} (${S.majorCount} reportes).` : ''}`,
    });
  },

  renderStream() {
    const s = $('.sn-stream');
    if (!s) return;
    const items = this.acts[this.sel] || [];
    const icon = { system: 'activity', comment: 'chat', work: 'lock', chat: 'team', ai: 'sparkle', transcript: 'files', image: 'image' };
    const label = { system: 'Sistema', comment: 'Comentário adicional', work: 'Nota de trabalho', chat: 'Chat no Teams', ai: 'Now Assist', transcript: 'Anexo', image: 'Anexo · imagem' };
    s.innerHTML = items.map((a, i) => `
      <div class="sn-act k-${a.kind}${a.fresh ? ' is-fresh' : ''}">
        <span class="sn-act-ic">${ic(icon[a.kind], 14)}</span>
        <div class="sn-act-body">
          <div class="sn-act-meta"><b>${esc(a.who || (a.kind === 'ai' ? 'Now Assist' : 'Sistema'))}</b><span>${esc(label[a.kind])}${a.via ? ` · via ${a.via}` : ''}</span><em>${a.t}</em></div>
          ${a.kind === 'transcript' ? `
            <details class="sn-transcript"><summary>${ic('files', 13)} conversa-teams.txt · ${a.lines.length} mensagens com o Atlas</summary>
              ${a.lines.map(l => `<p><b>${esc(l.who)}</b> <em>${l.t}</em><br>${esc(l.text)}</p>`).join('')}
            </details>` : a.kind === 'image' ? `
            <button class="sn-img" type="button" data-src="${i}"><img src="${a.src}" alt=""><span><b>${esc(a.name)}</b><small>Enviado pelo Teams · texto lido pela IA: <code>${esc(a.code || '')}</code></small></span></button>` : `<p>${md(a.text)}</p>`}
        </div>
      </div>`).join('') || `<p class="muted sn-empty">Sem atividades.</p>`;
    $$('.sn-img', s).forEach(b => b.onclick = () => lightbox(items[b.dataset.src].src));
    items.forEach(a => a.fresh = false);
  },

  addAct(number, a) {
    if (!number) return;
    (this.acts[number] ||= []).unshift({ t: clock(), fresh: true, ...a });
    if (this.sel === number) this.renderStream();
  },

  // ---------- eventos de chamado ----------
  onTicket(d) {
    const t = S.ticket;
    if (!t) return;
    if (d.type === 'created') {
      t.justCreated = true;
      this.queue.unshift({ number: t.number, short: t.short, priority: t.priority, state: 'Novo', who: '—', updated: clock(), teams: true, fresh: true });
      this.addAct(t.number, { kind: 'system', who: 'Atlas (integração)', text: `Criado em nome de **${CONFIG.user.full}** a partir de uma conversa no **Microsoft Teams**` });
      this.bell++; const b = $('.sn-bell .badge'); b.hidden = false; b.textContent = this.bell;
      this.sel = t.number;
      this.renderTabs(); this.renderQueue(); this.renderRecord();
      this.banner(`Novo incidente via Teams: <b>${t.number}</b> · ${esc(t.short)}`);
      setTimeout(() => { const q = this.queue.find(x => x.number === t.number); if (q) q.fresh = false; }, 4000);
      return;
    }
    if (d.type === 'transcript') this.addAct(t.number, { kind: 'transcript', who: 'Atlas', lines: t.transcript });
    if (d.type === 'image') this.addAct(t.number, { kind: 'image', who: 'Atlas', src: t.image.src, name: t.image.name, code: t.errorCode });
    if (d.type === 'linked') this.addAct(t.number, { kind: 'system', who: 'Atlas (integração)', text: `Vinculado ao incidente principal **${t.parent}**` });
    if (d.type === 'ready') this.addAct(t.number, { kind: 'system', text: `Atribuído ao grupo **${t.group}** (regra: CI ${t.ci})` });
    const q = this.queue.find(x => x.number === t.number);
    if (q) { q.state = t.state; q.who = t.assignee || '—'; q.updated = clock(); }
    this.renderQueue();
    if (this.sel === t.number) this.update();
  },

  banner(html) {
    const sn = $('.sn-work');
    const b = h(`<div class="sn-banner">${ic('bell', 15)}<span>${html}</span></div>`);
    sn.prepend(b);
    setTimeout(() => { b.classList.add('out'); setTimeout(() => b.remove(), 400); }, 4500);
  },

  // ---------- ações do técnico ----------
  async suggest() {
    const ta = $('.sn-composer textarea');
    if (!S.ticket?.techMsg) return;
    this.composerMode = 'comment';
    $$('.sn-comp-tabs button').forEach(x => x.classList.toggle('on', x.dataset.m === 'comment'));
    $('.sn-composer').classList.remove('is-work');
    $('.sn-suggest').classList.add('is-loading');
    await Integration.call({ from: 'snow', to: 'ai', method: 'POST', path: '/now-assist/generate · resposta ao cliente', status: 200, ms: 420, note: 'Now Assist redigiu a resposta com base no incidente pai' }).catch(() => {});
    $('.sn-suggest').classList.remove('is-loading');
    await typeInto(ta, tr(S.ticket.techMsg), 90);
  },

  post() {
    const ta = $('.sn-composer textarea');
    const text = ta.value.trim();
    if (!text || !S.ticket || this.sel !== S.ticket.number) return;
    ta.value = '';
    if (this.composerMode === 'work') {
      this.addAct(S.ticket.number, { kind: 'work', who: CONFIG.tech.full, text });
      Integration.call({ from: 'snow', to: 'snow', method: 'POST', path: 'journal · work_notes', status: 201, ms: 60, note: 'Nota interna (não enviada ao Teams)' }).catch(() => {});
      return;
    }
    if (!S.ticket.assignee) Flow.techAssign();
    Flow.techComment(text, true);
  },

  openResolve() {
    const p = $('.sn-resolve');
    const t = S.ticket;
    p.hidden = false;
    p.innerHTML = `
      <div class="sn-res-grid">
        <label class="sn-f"><span>Código de resolução</span><select><option>Solução aplicada</option><option>Resolvido pelo incidente pai</option><option>Solução de contorno</option></select></label>
        <label class="sn-f wide"><span>Notas de resolução <small class="assist-tag">${ic('sparkle', 11)} Now Assist</small></span><textarea rows="3">${esc(t.closeNotes)}</textarea></label>
      </div>
      <div class="sn-res-bar">
        ${S.userConfirmed ? `<span class="sn-ok-note">${ic('check', 13)} Usuário confirmou a solução no Teams</span>` : '<span></span>'}
        <div><button class="btn sm" data-a="cancel">Cancelar</button><button class="btn snow sm" data-a="confirm">Confirmar resolução</button></div>
      </div>`;
    $('[data-a="cancel"]', p).onclick = () => p.hidden = true;
    $('[data-a="confirm"]', p).onclick = () => { t.closeNotes = $('textarea', p).value; p.hidden = true; Flow.techResolve(); };
    reveal(p);
  },
};

// mantém o SLA da barra do ServiceNow andando
setInterval(() => { if (S.ticket && Snow.sel === S.ticket.number && S.view !== 'teams' && S.view !== 'dash') { const bar = $('.sn-sla-bar i'); if (bar && !bar.classList.contains('ok')) { const P = PRIORITY[S.ticket.priority]; bar.style.width = Math.max(2, 100 - ((S.ticket.slaDue - Date.now()) / (P.sla * 60000)) * 100) + '%'; } } }, 5000);
