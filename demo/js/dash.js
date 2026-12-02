/* =========================================================
   Painel do gestor (Performance Analytics) · atualiza ao vivo
   ========================================================= */

const Dash = {
  k: { ...DASH.kpis, deflection: 64.0, hoursSaved: 312.0 },
  feed: DASH.feed.slice(),
  topics: DASH.topics.map(t => ({ ...t })),

  mount() {
    $('#pane-dash').innerHTML = `
    <div class="db">
      <header class="db-top">
        <div>
          <small class="db-kicker"><span class="snow-mark">now</span> Performance Analytics · Suporte de TI</small>
          <h1>Atlas no Teams · visão do gestor</h1>
        </div>
        <div class="db-top-r">
          <div class="seg sm"><button>Hoje</button><button class="on">30 dias</button><button>Trimestre</button></div>
          <span class="db-live"><i></i>Atualizando ao vivo</span>
        </div>
      </header>
      <div class="db-kpis"></div>
      <section class="db-ask"></section>
      <div class="db-grid">
        <section class="db-card db-trend">
          <div class="db-card-h"><div><h3>Resolvidos sem abrir chamado</h3><small>% de atendimentos no Teams resolvidos pelo Atlas · últimos 30 dias</small></div></div>
          <div class="db-chart" id="trend"></div>
        </section>
        <section class="db-card db-major">
          <div class="db-card-h"><div><h3>${ic('alert', 16)} Incidente em massa ativo</h3><small>Detectado automaticamente pelo Atlas</small></div></div>
          <div class="db-major-body"></div>
        </section>
        <section class="db-card">
          <div class="db-card-h"><div><h3>Principais assuntos hoje</h3><small>Atendimentos por tema</small></div></div>
          <div class="db-bars" id="topics"></div>
        </section>
        <section class="db-card">
          <div class="db-card-h"><div><h3>Canal de entrada dos chamados</h3><small>% dos atendimentos · 30 dias</small></div></div>
          <div class="db-bars" id="channels"></div>
        </section>
        <section class="db-card">
          <div class="db-card-h"><div><h3>Agora no Teams</h3><small>Últimos atendimentos</small></div></div>
          <ol class="db-feed"></ol>
        </section>
      </div>
    </div>`;
    this.renderKpis();
    AskAI.mount();
    this.renderTrend();
    this.renderBars('#topics', this.topics, v => fmt(v));
    this.renderBars('#channels', DASH.channels, v => v + '%', 0);
    this.renderMajor();
    this.renderFeed();

    on('session', tp => {
      this.k.sessions++;
      const map = { outlook: 'E-mail e Outlook', acesso: 'Acessos e senhas', rede: 'Rede e VPN', computador: 'Computador' };
      const row = this.topics.find(x => x.label === map[tp.key]); if (row) row.v++;
      this.renderBars('#topics', this.topics, v => fmt(v), map[tp.key]);
      this.push({ who: CONFIG.user.full, what: `Iniciou atendimento · ${tp.label}`, kind: 'chat' });
      this.renderKpis('sessions');
    });
    on('deflected', tp => {
      this.k.deflection = +(this.k.deflection + 0.2).toFixed(1);
      this.k.hoursSaved = +(this.k.hoursSaved + 0.4).toFixed(1);
      this.push({ who: CONFIG.user.full, what: `Resolveu sozinho · ${tp.label}`, kind: 'ok' });
      this.renderKpis('deflection', 'hours');
    });
    on('automated', a => {
      this.k.deflection = +(this.k.deflection + 0.2).toFixed(1);
      this.k.hoursSaved = +(this.k.hoursSaved + 0.5).toFixed(1);
      this.push({ who: 'Atlas', what: `Resolveu automaticamente · desbloqueio de conta em ${a.secs} s`, kind: 'ok' });
      this.renderKpis('deflection', 'hours');
    });
    on('ticket', d => {
      if (d.type === 'created') this.push({ who: CONFIG.user.full, what: `Chamado ${S.ticket.number} aberto pelo Atlas`, kind: 'link' });
      if (d.type === 'linked') this.push({ who: 'Atlas', what: `${S.ticket.number} vinculado ao ${S.ticket.parent}`, kind: 'major' });
    });
    on('major', () => this.renderMajor());
    on('resolved', t => {
      this.k.hoursSaved = +(this.k.hoursSaved + 0.3).toFixed(1);
      this.push({ who: CONFIG.tech.full, what: `Resolveu ${t.number} em ${Math.max(1, Math.round((Date.now() - t.openedTs) / 60000))} min`, kind: 'ok' });
      this.renderKpis('hours');
    });
    on('csat', v => {
      this.k.csat = (this.k.csat * this.k.csatCount + v) / (this.k.csatCount + 1);
      this.k.csatCount++;
      this.push({ who: CONFIG.user.full, what: `Avaliou o atendimento: ${v}/5`, kind: 'star' });
      this.renderKpis('csat');
    });
  },

  renderKpis(...bump) {
    const k = this.k;
    const dec = (n, d = 1) => n.toLocaleString(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d });
    const tiles = [
      { id: 'deflection', label: 'Resolvidos sem chamado', value: `${dec(k.deflection)}%`, delta: `▲ ${dec(k.deflection - k.deflectionPrev)} p.p. vs. mês anterior`, good: true },
      { id: 'sessions', label: 'Atendimentos no Teams hoje', value: fmt(k.sessions), delta: '▲ 23% vs. média diária', good: true },
      { id: 'fr', label: 'Tempo até 1ª resposta', value: `${k.firstResponse} min`, delta: `antes: ${k.firstResponsePortal} min pelo portal`, good: true },
      { id: 'hours', label: 'Horas do suporte economizadas', value: `${dec(k.hoursSaved)} h`, delta: 'no mês · ≈ 2 analistas', good: true },
      { id: 'csat', label: 'Satisfação (CSAT)', value: `${dec(k.csat, 2)}`, unit: '/5', delta: `${fmt(k.csatCount)} avaliações`, good: true },
    ];
    $('.db-kpis').innerHTML = tiles.map(t => `
      <div class="db-kpi${bump.includes(t.id) ? ' bump' : ''}">
        <small>${t.label}</small>
        <b>${t.value}${t.unit ? `<i>${t.unit}</i>` : ''}</b>
        <span class="${t.good ? 'good' : ''}">${t.delta}</span>
      </div>`).join('');
  },

  renderTrend() {
    const data = DASH.trend, W = 640, H = 220, pad = { l: 36, r: 16, t: 14, b: 26 };
    const min = 30, max = 70;
    const x = i => pad.l + i * (W - pad.l - pad.r) / (data.length - 1);
    const y = v => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b);
    const pts = data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    const grid = [30, 40, 50, 60, 70].map(v => `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end" class="ax">${v}%</text>`).join('');
    const xl = [0, 9, 19, 29].map(i => `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="ax">${i === 29 ? 'hoje' : `-${29 - i}d`}</text>`).join('');
    const last = data.length - 1;
    $('#trend').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="db-svg" role="img" aria-label="Taxa de resolução sem chamado subiu de 38% para 64% em 30 dias">
        ${grid}${xl}
        <path d="M${pts[0]} L${pts.join(' L')} L${x(last)},${y(min)} L${x(0)},${y(min)} Z" class="area"/>
        <path d="M${pts.join(' L')}" class="line"/>
        <circle cx="${x(last)}" cy="${y(data[last])}" r="5" class="end"/>
        <text x="${x(last) - 8}" y="${y(data[last]) - 12}" text-anchor="end" class="lbl">64%</text>
        <text x="${x(0) + 4}" y="${y(data[0]) - 10}" class="lbl muted">38%</text>
        <line class="cross" y1="${pad.t}" y2="${H - pad.b}" x1="0" x2="0" style="opacity:0"/>
        <circle class="hov" r="5" style="opacity:0"/>
        <rect x="${pad.l}" y="0" width="${W - pad.l - pad.r}" height="${H}" fill="transparent" class="hit"/>
      </svg>
      <div class="db-tip" hidden></div>`;
    const svg = $('#trend svg'), tip = $('#trend .db-tip'), cross = $('.cross', svg), hov = $('.hov', svg);
    $('.hit', svg).addEventListener('mousemove', e => {
      const r = svg.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * W;
      const i = Math.max(0, Math.min(last, Math.round((px - pad.l) / ((W - pad.l - pad.r) / last))));
      cross.setAttribute('x1', x(i)); cross.setAttribute('x2', x(i)); cross.style.opacity = 1;
      hov.setAttribute('cx', x(i)); hov.setAttribute('cy', y(data[i])); hov.style.opacity = 1;
      tip.hidden = false;
      tip.innerHTML = `<small>${i === last ? 'Hoje' : `Há ${last - i} dias`}</small><b>${data[i]}%</b> resolvidos sem chamado`;
      tip.style.left = (x(i) / W * r.width) + 'px';
      tip.style.top = (y(data[i]) / H * r.height) + 'px';
    });
    $('.hit', svg).addEventListener('mouseleave', () => { tip.hidden = true; cross.style.opacity = 0; hov.style.opacity = 0; });
  },

  renderBars(sel, rows, f, hi) {
    const max = Math.max(...rows.map(r => r.v));
    $(sel).innerHTML = rows.map((r, i) => `
      <div class="db-bar${r.label === hi ? ' bump' : ''}${i === 0 && hi === 0 ? ' top' : ''}" title="${esc(r.label)}: ${f(r.v)}">
        <span class="db-bar-l">${esc(r.label)}</span>
        <span class="db-bar-t"><i style="width:${(r.v / max * 100).toFixed(1)}%"></i></span>
        <b>${f(r.v)}</b>
      </div>`).join('');
  },

  renderMajor() {
    const n = S.majorCount;
    const series = [2, 3, 5, 9, 12, 14, n];
    $('.db-major-body').innerHTML = `
      <div class="db-mi-top"><span class="prio p1">P1</span><b>INC0010231</b><span class="pill progress">Em andamento</span></div>
      <p>${esc(TOPICS.outlook.major.title)}</p>
      <div class="db-mi-num"><b>${n}</b><span>colaboradores afetados<br><small>vinculados automaticamente pelo Atlas</small></span></div>
      <div class="db-mi-bars">${series.map((v, i) => `<i style="height:${v / Math.max(15, n) * 100}%" title="${v} relatos"${i === series.length - 1 ? ' class="now"' : ''}></i>`).join('')}</div>
      <ul class="db-mi-list">
        <li>${ic('sparkle', 14)} Detectado às 09:30 a partir de 9 conversas parecidas</li>
        <li>${ic('team', 14)} Comunicado proativo enviado no Teams para ${n} pessoas</li>
        <li>${ic('clock', 14)} ≈ ${Math.round(n * 12)} min de triagem evitados</li>
      </ul>`;
  },

  push(item) {
    this.feed.unshift({ t: clock(), fresh: true, ...item });
    this.feed = this.feed.slice(0, 7);
    this.renderFeed();
  },

  renderFeed() {
    const icon = { ok: 'check', link: 'link', major: 'alert', chat: 'chat', star: 'star' };
    $('.db-feed').innerHTML = this.feed.map(f => `
      <li class="k-${f.kind}${f.fresh ? ' is-fresh' : ''}"><span class="db-feed-ic">${ic(icon[f.kind] || 'chat', 13)}</span>
        <div><b>${esc(f.who)}</b><p>${esc(f.what)}</p></div><em>${f.t}</em></li>`).join('');
    this.feed.forEach(f => f.fresh = false);
  },
};
