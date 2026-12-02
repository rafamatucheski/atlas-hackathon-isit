/* =========================================================
   Console "Integração ao vivo" — mostra cada chamada entre
   Teams ⇄ Atlas ⇄ ServiceNow ⇄ IA, com diagrama animado.
   ========================================================= */

const NODES = {
  teams: { label: 'Microsoft Teams', sub: 'Bot Framework', x: 62,  y: 40, cls: 'n-teams' },
  nexo:  { label: 'Atlas',         sub: 'Azure Bot',     x: 210, y: 40, cls: 'n-nexo' },
  snow:  { label: 'ServiceNow',      sub: 'REST · Table API', x: 358, y: 40, cls: 'n-snow' },
  ai:    { label: 'IA generativa',   sub: 'RAG · visão · guardrails', x: 128, y: 112, cls: 'n-ai' },
  entra: { label: 'Entra ID',        sub: 'Graph API · MFA', x: 292, y: 112, cls: 'n-entra' },
};
const EDGES = [['teams', 'nexo'], ['nexo', 'snow'], ['nexo', 'ai'], ['nexo', 'entra'], ['snow', 'entra']];

const Integration = {
  open: false,
  count: 0,

  mount() {
    const box = $('#console');
    box.innerHTML = `
      <button class="con-pill" type="button" aria-expanded="false">
        ${ic('zap', 16)} <span>Integração ao vivo</span>
        <span class="con-live"><i></i>ao vivo</span>
        <span class="con-count">0</span>
      </button>
      <div class="con-panel">
        <header class="con-head">
          <div>
            <strong>${ic('zap', 16)} Integração ao vivo</strong>
            <small>Eventos reais da demonstração · ${esc(CONFIG.instance)}</small>
          </div>
          <button class="icon-btn con-close" type="button" title="Minimizar (I)">${ic('chevD', 18)}</button>
        </header>
        <div class="con-diagram">${this.diagram()}</div>
        <div class="con-stats">
          <span><b class="st-calls">0</b> chamadas</span>
          <span><b class="st-ok">0</b> sucesso</span>
          <span><b class="st-lat">—</b> latência média</span>
        </div>
        <ol class="con-log" aria-live="polite"></ol>
      </div>`;
    $('.con-pill', box).onclick = () => this.toggle(true);
    $('.con-close', box).onclick = () => this.toggle(false);
    this.lat = [];
  },

  diagram() {
    const edge = ([a, b]) => {
      const A = NODES[a], B = NODES[b];
      return `<path id="e-${a}-${b}" class="con-edge" d="M${A.x} ${A.y} L${B.x} ${B.y}"/>`;
    };
    const node = (k) => {
      const n = NODES[k];
      return `<g class="con-node ${n.cls}" id="n-${k}" transform="translate(${n.x} ${n.y})">
        <rect x="-62" y="-19" width="124" height="38" rx="10"/>
        <text y="-2" text-anchor="middle" class="t1">${n.label}</text>
        <text y="12" text-anchor="middle" class="t2">${n.sub}</text>
      </g>`;
    };
    return `<svg viewBox="0 0 420 140" class="con-svg" role="img" aria-label="Arquitetura: Teams, Atlas, ServiceNow e IA">
      ${EDGES.map(edge).join('')}
      <g class="con-pulses"></g>
      ${Object.keys(NODES).map(node).join('')}
    </svg>`;
  },

  toggle(force) {
    this.open = force ?? !this.open;
    $('#console').classList.toggle('is-open', this.open);
    document.body.classList.toggle('console-open', this.open);
    $('.con-pill').setAttribute('aria-expanded', this.open);
  },

  pulse(from, to, ok = true) {
    const A = NODES[from], B = NODES[to];
    if (!A || !B) return;
    const g = $('.con-pulses');
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('r', 5);
    c.setAttribute('class', `con-dot to-${to}${ok ? '' : ' err'}`);
    g.appendChild(c);
    const dur = 650 / CONFIG.speed, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      c.setAttribute('cx', A.x + (B.x - A.x) * e);
      c.setAttribute('cy', A.y + (B.y - A.y) * e);
      if (p < 1) requestAnimationFrame(step);
      else { c.remove(); this.flash(to); }
    };
    requestAnimationFrame(step);
    const edge = $(`#e-${from}-${to}`) || $(`#e-${to}-${from}`);
    if (edge) { edge.classList.add('is-hot'); setTimeout(() => edge.classList.remove('is-hot'), 900); }
  },

  flash(k) {
    const n = $(`#n-${k}`);
    if (!n) return;
    n.classList.remove('is-flash'); void n.getBBox(); n.classList.add('is-flash');
  },

  /** Registra uma chamada. Retorna promessa que resolve após a "latência". */
  async call({ from, to, method = 'POST', path, status = 200, ms = 180, note = '', body = null }) {
    this.count++; S.apiCalls++;
    const row = h(`<li class="con-row is-pending">
      <div class="con-line">
        <span class="con-time">${clockSec()}</span>
        <span class="con-route"><i class="tag t-${from}">${NODES[from].label.split(' ')[0]}</i>${ic('chevR', 12)}<i class="tag t-${to}">${NODES[to].label.split(' ')[0]}</i></span>
        <span class="con-method m-${method.toLowerCase()}">${method}</span>
        <span class="con-path" title="${esc(path)}">${esc(path)}</span>
        <span class="con-status"><i class="spin"></i></span>
      </div>
      ${note ? `<div class="con-note">${md(note)}</div>` : ''}
      ${body ? `<pre class="con-body">${esc(JSON.stringify(body, null, 2))}</pre>` : ''}
    </li>`);
    if (body) row.classList.add('has-body'), row.onclick = () => row.classList.toggle('is-expanded');
    const log = $('.con-log');
    log.prepend(row);
    while (log.children.length > 60) log.lastChild.remove();
    $('.con-count').textContent = this.count;
    $('.st-calls').textContent = this.count;
    this.pulse(from, to);
    fire('api', { from, to, method, path, phase: 'start' });
    await sleep(ms);
    const ok = status < 400;
    row.classList.remove('is-pending');
    row.querySelector('.con-status').innerHTML = `<b class="${ok ? 'ok' : 'err'}">${status}</b><small>${ms} ms</small>`;
    this.pulse(to, from, ok);
    this.lat.push(ms);
    $('.st-ok').textContent = this.lat.length;
    $('.st-lat').textContent = Math.round(this.lat.reduce((a, b) => a + b, 0) / this.lat.length) + ' ms';
    fire('api', { from, to, method, path, phase: 'end', status });
    return ok;
  },

  /** Evento assíncrono (webhook / business rule) sem esperar. */
  event(opts) { return this.call({ method: 'EVENT', status: 202, ms: 90, ...opts }); },
};
