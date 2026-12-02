/* =========================================================
   "Pergunte ao Atlas" — o gestor conversa com os dados
   (respostas prontas, em PT / EN / ES)
   ========================================================= */

const ASK_QA = [
  {
    key: 'vpn',
    match: /vpn|rede|network|red\b|conex/i,
    q: { pt: 'Por que os chamados de VPN subiram esta semana?', en: 'Why did VPN tickets go up this week?', es: '¿Por qué subieron los tickets de VPN esta semana?' },
    steps: {
      pt: ['Consultando incidentes de VPN · últimos 7 dias', 'Cruzando com mudanças e atualizações recentes', 'Identificando a causa provável'],
      en: ['Querying VPN incidents · last 7 days', 'Cross-checking recent changes and updates', 'Finding the likely root cause'],
      es: ['Consultando incidentes de VPN · últimos 7 días', 'Cruzando con cambios y actualizaciones recientes', 'Identificando la causa probable'],
    },
    a: {
      pt: 'Os chamados de VPN subiram **38%** desde terça. **71%** vêm de usuários com **certificado expirado** depois da atualização do cliente VPN 6.2 (CHG0004512, dia 25/11). Sugestão: renovar os certificados em massa pelo Intune — e o Atlas pode avisar os **214 usuários afetados** antes que eles abram chamado.',
      en: 'VPN tickets are up **38%** since Tuesday. **71%** come from users with an **expired certificate** after the VPN client 6.2 update (CHG0004512, Nov 25). Suggestion: bulk-renew certificates via Intune — and Atlas can notify the **214 affected users** before they open a ticket.',
      es: 'Los tickets de VPN subieron un **38%** desde el martes. El **71%** viene de usuarios con **certificado vencido** tras la actualización del cliente VPN 6.2 (CHG0004512, 25/11). Sugerencia: renovar los certificados de forma masiva con Intune — y Atlas puede avisar a los **214 usuarios afectados** antes de que abran un ticket.',
    },
    chart: { labels: { pt: ['Qua', 'Qui', 'Sex', 'Sáb', 'Dom', 'Seg', 'Ter'], en: ['Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue'], es: ['Mié', 'Jue', 'Vie', 'Sáb', 'Dom', 'Lun', 'Mar'] }, values: [12, 14, 13, 6, 5, 27, 31], hi: [5, 6],
      title: { pt: 'Chamados de VPN por dia', en: 'VPN tickets per day', es: 'Tickets de VPN por día' } },
    action: { label: { pt: 'Avisar os 214 usuários no Teams', en: 'Notify the 214 users in Teams', es: 'Avisar a los 214 usuarios en Teams' },
      done: { pt: 'Comunicado enviado pelo Atlas para 214 pessoas', en: 'Atlas sent the notice to 214 people', es: 'Atlas envió el aviso a 214 personas' } },
  },
  {
    key: 'savings',
    match: /econom|sav|ahorr|custo|cost|dinheiro|money|dinero|roi|hora|hour/i,
    q: { pt: 'Quanto economizamos com o Atlas este mês?', en: 'How much did we save with Atlas this month?', es: '¿Cuánto ahorramos con Atlas este mes?' },
    steps: {
      pt: ['Somando atendimentos resolvidos sem chamado', 'Aplicando o tempo médio de triagem', 'Calculando o custo evitado'],
      en: ['Adding up cases solved without a ticket', 'Applying the average triage time', 'Calculating avoided cost'],
      es: ['Sumando atenciones resueltas sin ticket', 'Aplicando el tiempo medio de triaje', 'Calculando el costo evitado'],
    },
    a: {
      pt: 'Em novembro, o Atlas resolveu **2.318 atendimentos sem abrir chamado** (64%). Isso equivale a **312 horas** de analistas — cerca de **R$ 46,8 mil** (custo médio de R$ 150/h). A taxa de resolução sem chamado subiu de 38% para 64% em 30 dias.',
      en: 'In November, Atlas solved **2,318 cases without a ticket** (64%). That equals **312 analyst hours** — about **US$ 9.4k** (average cost US$ 30/h). The self-resolution rate went from 38% to 64% in 30 days.',
      es: 'En noviembre, Atlas resolvió **2.318 atenciones sin abrir ticket** (64%). Eso equivale a **312 horas** de analistas — unos **US$ 9,4 mil** (costo medio de US$ 30/h). La tasa de resolución sin ticket pasó del 38% al 64% en 30 días.',
    },
    chart: { line: true, title: { pt: 'Resolvidos sem chamado · 30 dias (%)', en: 'Solved without a ticket · 30 days (%)', es: 'Resueltos sin ticket · 30 días (%)' } },
    action: { label: { pt: 'Exportar relatório para a diretoria', en: 'Export report for leadership', es: 'Exportar informe para la dirección' },
      done: { pt: 'Relatório gerado e enviado ao Mauricio no Teams', en: 'Report generated and sent to Mauricio in Teams', es: 'Informe generado y enviado a Mauricio en Teams' } },
  },
  {
    key: 'kb',
    match: /artigo|article|art[ií]culo|base|kb|conhecimento|knowledge|conocimiento/i,
    q: { pt: 'Quais artigos da base precisam ser atualizados?', en: 'Which knowledge articles need updating?', es: '¿Qué artículos de la base hay que actualizar?' },
    steps: {
      pt: ['Analisando feedback 👍👎 dos artigos', 'Comparando com chamados abertos depois da leitura', 'Ordenando por impacto'],
      en: ['Analyzing 👍👎 feedback on articles', 'Comparing with tickets opened after reading', 'Ranking by impact'],
      es: ['Analizando el feedback 👍👎 de los artículos', 'Comparando con tickets abiertos después de leer', 'Ordenando por impacto'],
    },
    a: {
      pt: '**3 artigos** estão resolvendo pouco: **KB0010981** (VPN) caiu para 52% de utilidade — ainda cita a versão antiga do cliente VPN. **KB0011204** (computador lento) está em 61% e **KB0010533** em 68%. O Atlas já preparou um rascunho de atualização para o KB0010981 com a solução que os técnicos aplicaram nesta semana.',
      en: '**3 articles** are underperforming: **KB0010981** (VPN) dropped to 52% helpful — it still mentions the old VPN client. **KB0011204** (slow computer) is at 61% and **KB0010533** at 68%. Atlas already drafted an update for KB0010981 using the fix technicians applied this week.',
      es: '**3 artículos** están resolviendo poco: **KB0010981** (VPN) bajó al 52% de utilidad — todavía menciona la versión antigua del cliente VPN. **KB0011204** (computadora lenta) está en 61% y **KB0010533** en 68%. Atlas ya preparó un borrador de actualización para el KB0010981 con la solución que aplicaron los técnicos esta semana.',
    },
    chart: { labels: { pt: ['KB0010981', 'KB0011204', 'KB0010533', 'KB0012389', 'KB0010102'], en: ['KB0010981', 'KB0011204', 'KB0010533', 'KB0012389', 'KB0010102'], es: ['KB0010981', 'KB0011204', 'KB0010533', 'KB0012389', 'KB0010102'] }, values: [52, 61, 68, 92, 94], hi: [0], unit: '%',
      title: { pt: 'Utilidade dos artigos (% 👍)', en: 'Article helpfulness (% 👍)', es: 'Utilidad de los artículos (% 👍)' } },
    action: { label: { pt: 'Revisar rascunho do KB0010981', en: 'Review KB0010981 draft', es: 'Revisar borrador del KB0010981' },
      done: { pt: 'Rascunho enviado para aprovação do dono do artigo', en: 'Draft sent to the article owner for approval', es: 'Borrador enviado al responsable del artículo para aprobación' } },
  },
  {
    key: 'teams',
    match: /equipe|team|equipo|fila|queue|cola|sobrecarreg|overload|sobrecarg/i,
    q: { pt: 'Qual equipe está mais sobrecarregada?', en: 'Which team is most overloaded?', es: '¿Qué equipo está más sobrecargado?' },
    steps: {
      pt: ['Lendo a fila de cada grupo de atribuição', 'Comparando com a média dos últimos 30 dias', 'Projetando as próximas 24 horas'],
      en: ['Reading each assignment group queue', 'Comparing with the 30-day average', 'Projecting the next 24 hours'],
      es: ['Leyendo la cola de cada grupo de asignación', 'Comparando con el promedio de 30 días', 'Proyectando las próximas 24 horas'],
    },
    a: {
      pt: '**Mensageria & Colaboração** está com **2,3×** a fila média, por causa do incidente em massa INC0010231 (15 chamados vinculados). Como o Atlas agrupou tudo, a equipe trabalha **1 incidente em vez de 15**. Atenção: **Redes & Segurança** deve ser a próxima, pela tendência de VPN.',
      en: '**Messaging & Collaboration** has **2.3×** its average queue, because of major incident INC0010231 (15 linked tickets). Since Atlas grouped them, the team works **1 incident instead of 15**. Heads-up: **Network & Security** is likely next, given the VPN trend.',
      es: '**Mensajería y Colaboración** tiene **2,3×** su cola promedio, por el incidente masivo INC0010231 (15 tickets vinculados). Como Atlas los agrupó, el equipo trabaja **1 incidente en lugar de 15**. Atención: **Redes y Seguridad** probablemente sea el siguiente, por la tendencia de VPN.',
    },
    chart: { labels: { pt: ['Mensageria', 'Redes', 'Identidade', 'Campo SP', 'Apps'], en: ['Messaging', 'Network', 'Identity', 'Field SP', 'Apps'], es: ['Mensajería', 'Redes', 'Identidad', 'Campo SP', 'Apps'] }, values: [23, 17, 9, 8, 6], hi: [0], unit: '',
      title: { pt: 'Chamados abertos por equipe', en: 'Open tickets per team', es: 'Tickets abiertos por equipo' } },
    action: { label: { pt: 'Remanejar 2 analistas para Redes', en: 'Move 2 analysts to Network', es: 'Reasignar 2 analistas a Redes' },
      done: { pt: 'Sugestão enviada ao coordenador de Redes', en: 'Suggestion sent to the Network lead', es: 'Sugerencia enviada al coordinador de Redes' } },
  },
];

const ASK_UI = {
  title: { pt: 'Pergunte ao Atlas', en: 'Ask Atlas', es: 'Pregúntale a Atlas' },
  sub: { pt: 'IA sobre os dados do ServiceNow · Performance Analytics', en: 'AI over your ServiceNow data · Performance Analytics', es: 'IA sobre los datos de ServiceNow · Performance Analytics' },
  ph: { pt: 'Pergunte em linguagem natural… ex.: por que os chamados de VPN subiram?', en: 'Ask in plain language… e.g. why did VPN tickets go up?', es: 'Pregunta en lenguaje natural… ej.: ¿por qué subieron los tickets de VPN?' },
  ask: { pt: 'Perguntar', en: 'Ask', es: 'Preguntar' },
  sources: { pt: 'Fontes: Performance Analytics · 1.284 incidentes · 30 dias', en: 'Sources: Performance Analytics · 1,284 incidents · 30 days', es: 'Fuentes: Performance Analytics · 1.284 incidentes · 30 días' },
  fallback: {
    pt: 'Ainda não tenho essa análise pronta, mas aqui vai o resumo do mês: **64%** dos atendimentos foram resolvidos sem chamado, a 1ª resposta caiu para **3 min** e o CSAT está em **4,7**. Tente perguntar sobre VPN, economia, artigos da base ou equipes.',
    en: 'I don\'t have that analysis ready yet, but here is the monthly summary: **64%** of cases were solved without a ticket, first response dropped to **3 min** and CSAT is **4.7**. Try asking about VPN, savings, knowledge articles or teams.',
    es: 'Todavía no tengo ese análisis listo, pero aquí va el resumen del mes: el **64%** de las atenciones se resolvió sin ticket, la 1.ª respuesta bajó a **3 min** y el CSAT está en **4,7**. Prueba a preguntar sobre VPN, ahorro, artículos de la base o equipos.',
  },
  fbSteps: { pt: ['Consultando os indicadores do mês'], en: ['Querying this month\'s KPIs'], es: ['Consultando los indicadores del mes'] },
  planTitle: { pt: 'Plano de ação sugerido pelo Atlas', en: 'Action plan suggested by Atlas', es: 'Plan de acción sugerido por Atlas' },
  planSub: { pt: 'baseado nos dados acima · revise antes de aprovar', en: 'based on the data above · review before approving', es: 'basado en los datos de arriba · revisa antes de aprobar' },
  impact: { pt: 'Impacto estimado', en: 'Estimated impact', es: 'Impacto estimado' },
  approve: { pt: 'Aprovar plano e criar tarefas', en: 'Approve plan and create tasks', es: 'Aprobar plan y crear tareas' },
  creating: { pt: 'Criando no ServiceNow…', en: 'Creating in ServiceNow…', es: 'Creando en ServiceNow…' },
  approved: { pt: 'Plano aprovado · {n} tarefas criadas', en: 'Plan approved · {n} tasks created', es: 'Plan aprobado · {n} tareas creadas' },
  notified: { pt: 'Responsáveis avisados nos canais do Teams', en: 'Owners notified in their Teams channels', es: 'Responsables avisados en sus canales de Teams' },
  toastT: { pt: 'Plano de ação em execução', en: 'Action plan in progress', es: 'Plan de acción en ejecución' },
};

// planos de ação sugeridos (passos reais de ITSM, com dono, prazo e registro criado)
const ASK_PLANS = {
  vpn: {
    impact: { pt: '−70% de chamados de VPN em 48 h · ≈ 41 h de suporte poupadas', en: '−70% VPN tickets in 48 h · ≈ 41 support hours saved', es: '−70% de tickets de VPN en 48 h · ≈ 41 h de soporte ahorradas' },
    steps: [
      { t: { pt: 'Renovar certificados em massa via Intune (mudança padrão)', en: 'Bulk-renew certificates via Intune (standard change)', es: 'Renovar certificados en masa con Intune (cambio estándar)' }, owner: { pt: 'Redes & Segurança', en: 'Network & Security', es: 'Redes y Seguridad' }, when: { pt: 'hoje, 18h', en: 'today, 6 pm', es: 'hoy, 18 h' }, rec: { type: 'CHG', num: 'CHG0004533', path: '/api/now/table/change_request' } },
      { t: { pt: 'Atlas avisa os 214 usuários afetados com o passo a passo', en: 'Atlas notifies the 214 affected users with the steps', es: 'Atlas avisa a los 214 usuarios afectados con el paso a paso' }, owner: { pt: 'Atlas (automático)', en: 'Atlas (automatic)', es: 'Atlas (automático)' }, when: { pt: 'agora', en: 'now', es: 'ahora' }, rec: { type: 'MSG', num: '214 ✓', path: '/v1.0/teamwork/sendActivityNotificationToRecipients', to: 'teams' } },
      { t: { pt: 'Atualizar o KB0010981 para o cliente VPN 6.2', en: 'Update KB0010981 for VPN client 6.2', es: 'Actualizar el KB0010981 para el cliente VPN 6.2' }, owner: { pt: 'Gestão do Conhecimento', en: 'Knowledge Management', es: 'Gestión del Conocimiento' }, when: { pt: 'amanhã', en: 'tomorrow', es: 'mañana' }, rec: { type: 'KB', num: 'KB0010981 v2', path: '/api/sn_km_api/knowledge/articles/KB0010981/versions' } },
      { t: { pt: 'Abrir problema: causa raiz da atualização 6.2 (CHG0004512)', en: 'Open problem: root cause of the 6.2 update (CHG0004512)', es: 'Abrir problema: causa raíz de la actualización 6.2 (CHG0004512)' }, owner: { pt: 'Gestão de Problemas', en: 'Problem Management', es: 'Gestión de Problemas' }, when: { pt: 'em 2 dias', en: 'in 2 days', es: 'en 2 días' }, rec: { type: 'PRB', num: 'PRB0002011', path: '/api/now/table/problem' } },
    ],
  },
  savings: {
    impact: { pt: '+9 p.p. de resolução sem chamado em 60 dias · ≈ +120 h/mês', en: '+9 pts self-resolution in 60 days · ≈ +120 h/month', es: '+9 p.p. de resolución sin ticket en 60 días · ≈ +120 h/mes' },
    steps: [
      { t: { pt: 'Expandir automação: reset de senha com MFA pelo Atlas', en: 'Expand automation: MFA password reset via Atlas', es: 'Ampliar automatización: reset de contraseña con MFA vía Atlas' }, owner: { pt: 'Identidade & Acessos', en: 'Identity & Access', es: 'Identidad y Accesos' }, when: { pt: '2 semanas', en: '2 weeks', es: '2 semanas' }, rec: { type: 'STRY', num: 'STRY0011204', path: '/api/now/table/rm_story' } },
      { t: { pt: 'Cobrir os próximos temas: impressão e instalação de software', en: 'Cover the next topics: printing and software install', es: 'Cubrir los próximos temas: impresión e instalación de software' }, owner: { pt: 'Time Atlas', en: 'Atlas team', es: 'Equipo Atlas' }, when: { pt: '3 semanas', en: '3 weeks', es: '3 semanas' }, rec: { type: 'STRY', num: 'STRY0011205', path: '/api/now/table/rm_story' } },
      { t: { pt: 'Relatório mensal de ROI para a diretoria', en: 'Monthly ROI report for leadership', es: 'Informe mensual de ROI para la dirección' }, owner: { pt: 'Mauricio Sguario', en: 'Mauricio Sguario', es: 'Mauricio Sguario' }, when: { pt: 'sexta-feira', en: 'Friday', es: 'viernes' }, rec: { type: 'PA', num: 'PA · ROI', path: '/api/now/pa/scorecards/subscribe' } },
    ],
  },
  kb: {
    impact: { pt: '+12 p.p. de utilidade média dos artigos · −18% de chamados repetidos', en: '+12 pts average article helpfulness · −18% repeat tickets', es: '+12 p.p. de utilidad media de los artículos · −18% de tickets repetidos' },
    steps: [
      { t: { pt: 'Publicar o rascunho do KB0010981 escrito pelo Atlas', en: 'Publish the KB0010981 draft written by Atlas', es: 'Publicar el borrador del KB0010981 escrito por Atlas' }, owner: { pt: 'Dono do artigo', en: 'Article owner', es: 'Responsable del artículo' }, when: { pt: 'hoje', en: 'today', es: 'hoy' }, rec: { type: 'KB', num: 'KB0010981 v2', path: '/api/sn_km_api/knowledge/articles/KB0010981/publish' } },
      { t: { pt: 'Revisar o KB0011204 com dados de telemetria dos notebooks', en: 'Revise KB0011204 using laptop telemetry data', es: 'Revisar el KB0011204 con datos de telemetría de las laptops' }, owner: { pt: 'Suporte de Campo', en: 'Field Support', es: 'Soporte de Campo' }, when: { pt: 'em 3 dias', en: 'in 3 days', es: 'en 3 días' }, rec: { type: 'TASK', num: 'KBT0000871', path: '/api/now/table/kb_feedback_task' } },
      { t: { pt: 'Regra: artigo abaixo de 70% de utilidade gera revisão automática', en: 'Rule: articles below 70% helpful trigger an automatic review', es: 'Regla: artículos por debajo del 70% de utilidad generan revisión automática' }, owner: { pt: 'Gestão do Conhecimento', en: 'Knowledge Management', es: 'Gestión del Conocimiento' }, when: { pt: 'em 5 dias', en: 'in 5 days', es: 'en 5 días' }, rec: { type: 'FLOW', num: 'Flow · KB < 70%', path: '/api/sn_fd/flow/kb_quality_review/activate' } },
    ],
  },
  teams: {
    impact: { pt: 'Fila de Redes −35% · SLA protegido nas próximas 24 h', en: 'Network queue −35% · SLA protected for the next 24 h', es: 'Cola de Redes −35% · SLA protegido en las próximas 24 h' },
    steps: [
      { t: { pt: 'Remanejar 2 analistas de Identidade para Redes por 48 h', en: 'Move 2 analysts from Identity to Network for 48 h', es: 'Reasignar 2 analistas de Identidad a Redes por 48 h' }, owner: { pt: 'Coordenação de TI', en: 'IT coordination', es: 'Coordinación de TI' }, when: { pt: 'hoje', en: 'today', es: 'hoy' }, rec: { type: 'TASK', num: 'TASK0019882', path: '/api/now/table/sc_task' } },
      { t: { pt: 'Ativar comunicado proativo do Atlas sobre a VPN', en: 'Turn on Atlas proactive notice about the VPN', es: 'Activar el aviso proactivo de Atlas sobre la VPN' }, owner: { pt: 'Atlas (automático)', en: 'Atlas (automatic)', es: 'Atlas (automático)' }, when: { pt: 'agora', en: 'now', es: 'ahora' }, rec: { type: 'MSG', num: '214 ✓', path: '/v1.0/teamwork/sendActivityNotificationToRecipients', to: 'teams' } },
      { t: { pt: 'Abrir problema para a tendência de VPN', en: 'Open a problem record for the VPN trend', es: 'Abrir un problema para la tendencia de VPN' }, owner: { pt: 'Gestão de Problemas', en: 'Problem Management', es: 'Gestión de Problemas' }, when: { pt: 'amanhã', en: 'tomorrow', es: 'mañana' }, rec: { type: 'PRB', num: 'PRB0002011', path: '/api/now/table/problem' } },
    ],
  },
};

const AskAI = {
  busy: false,

  mount() {
    const box = $('.db-ask');
    box.innerHTML = `
      <div class="ask-h">
        <span class="ask-ic">${ic('sparkle', 18)}</span>
        <div><h3>${L3(ASK_UI.title)}</h3><small>${L3(ASK_UI.sub)}</small></div>
      </div>
      <form class="ask-form" autocomplete="off">
        ${ic('search', 17)}
        <input name="q" placeholder="${esc(L3(ASK_UI.ph))}" aria-label="${esc(L3(ASK_UI.title))}">
        <button class="btn primary" type="submit">${ic('sparkle', 14)} ${L3(ASK_UI.ask)}</button>
      </form>
      <div class="ask-chips">${ASK_QA.map((x, i) => `<button type="button" class="chip-sug" data-i="${i}">${esc(L3(x.q))}</button>`).join('')}</div>
      <div class="ask-out"></div>`;
    $('.ask-form', box).onsubmit = e => { e.preventDefault(); const q = $('input', box).value.trim(); if (q) this.ask(q); };
    $$('.ask-chips .chip-sug', box).forEach(b => b.onclick = () => this.ask(L3(ASK_QA[b.dataset.i].q)));
  },

  /** modo apresentação: digita a pergunta e envia */
  async autoAsk(i = 0) {
    const input = $('.ask-form input');
    if (S.auto) { await Cursor.moveTo(input, 0.3); Cursor.click(); }
    await typeInto(input, L3(ASK_QA[i].q), 30);
    await sleep(300);
    await press($('.ask-form button'));
    await new Promise(r => { const t = setInterval(() => { if (!this.busy) { clearInterval(t); r(); } }, 150); });
  },

  async ask(q) {
    if (this.busy) return;
    this.busy = true;
    const box = $('.db-ask'), out = $('.ask-out', box);
    $('input', box).value = '';
    const qa = ASK_QA.find(x => x.match.test(q));
    const steps = qa ? L3(qa.steps) : L3(ASK_UI.fbSteps);
    out.innerHTML = `
      <div class="ask-q">${avatar('MS', { size: 26, color: '#0f6cbd' })}<p>${esc(q)}</p></div>
      <div class="ask-a">
        <span class="ask-a-av">${nexoAv(26)}</span>
        <div class="ask-a-body">
          <div class="think">${steps.map((s, i) => `<div class="think-step" data-i="${i}"><span class="think-ic"><i class="spin"></i></span><span>${esc(s)}</span></div>`).join('')}</div>
        </div>
      </div>`;
    const body = $('.ask-a-body', out);
    Integration.call({ from: 'snow', to: 'ai', method: 'POST', path: '/now-assist/pa/ask', status: 200, ms: 260,
      note: `“${q.slice(0, 70)}”` });
    for (let i = 0; i < steps.length; i++) {
      $(`.think-step[data-i="${i}"]`, body).classList.add('is-active');
      await Integration.call({ from: 'snow', to: 'snow', method: 'GET', path: ['/api/now/pa/scorecards', '/api/now/table/incident?sysparm_query=…', '/api/now/table/change_request?…'][i % 3], status: 200, ms: 340 + i * 120 });
      const st = $(`.think-step[data-i="${i}"]`, body);
      st.classList.add('is-done'); $('.think-ic', st).innerHTML = ic('check', 14);
    }
    await sleep(300);
    $('.think', body).classList.add('is-small');
    const plan = qa && ASK_PLANS[qa.key];
    const ans = h(`<div class="ask-ans"><p class="ask-txt"></p>${qa ? this.chart(qa) : ''}${plan ? this.planHtml(plan) : ''}<div class="ask-foot"><small>${ic('book', 12)} ${L3(ASK_UI.sources)}</small></div></div>`);
    body.appendChild(ans);
    Sound.play('receive');
    await Teams.stream($('.ask-txt', ans), L3(qa ? qa.a : ASK_UI.fallback), 34, true);
    $('.ask-chart', ans)?.classList.add('is-shown');
    if (plan) {
      await sleep(500);
      const box = $('.ask-plan', ans);
      box.classList.add('is-shown');
      for (const li of $$('.plan-steps li', box)) { await sleep(260); li.classList.add('is-shown'); }
      $('.plan-go', box).onclick = () => this.runPlan(plan, box, qa);
    }
    this.busy = false;
  },

  planHtml(p) {
    return `<section class="ask-plan">
      <div class="plan-h"><span>${ic('sparkle', 15)} ${L3(ASK_UI.planTitle)}</span><small>${L3(ASK_UI.planSub)}</small></div>
      <ol class="plan-steps">${p.steps.map((s, i) => `
        <li data-i="${i}">
          <span class="plan-n">${i + 1}</span>
          <div class="plan-txt"><b>${esc(L3(s.t))}</b><small>${ic('user', 12)} ${esc(L3(s.owner))} · ${ic('clock', 12)} ${esc(L3(s.when))}</small></div>
          <span class="plan-type t-${s.rec.type}">${s.rec.type}</span>
          <span class="plan-rec"></span>
        </li>`).join('')}
      </ol>
      <div class="plan-foot">
        <span class="plan-impact">${ic('chart', 14)} ${L3(ASK_UI.impact)}: <b>${esc(L3(p.impact))}</b></span>
        <button class="btn primary sm plan-go">${ic('check', 14)} ${L3(ASK_UI.approve)}</button>
      </div>
    </section>`;
  },

  async runPlan(p, box, qa) {
    const go = $('.plan-go', box);
    if (go.disabled) return;
    go.disabled = true;
    go.innerHTML = `<i class="spin"></i> ${L3(ASK_UI.creating)}`;
    for (const [i, s] of p.steps.entries()) {
      const li = $(`li[data-i="${i}"]`, box);
      li.classList.add('is-run');
      await Integration.call({ from: 'nexo', to: s.rec.to === 'teams' ? 'teams' : 'snow', method: 'POST', path: s.rec.path, status: 201, ms: 280 + i * 60,
        note: `${s.rec.num} · ${L3(s.t)}` });
      li.classList.remove('is-run'); li.classList.add('is-done');
      $('.plan-rec', li).innerHTML = `${ic('check', 12)} ${s.rec.num}`;
    }
    Sound.play('success');
    go.classList.add('is-done');
    go.innerHTML = `${ic('check', 14)} ${L3(ASK_UI.approved).replace('{n}', p.steps.length)}`;
    Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/{canal}/activities', status: 201, ms: 120, note: L3(ASK_UI.notified) });
    toast({ app: 'Atlas', title: L3(ASK_UI.toastT), text: L3(ASK_UI.approved).replace('{n}', p.steps.length) + ' · ' + L3(qa.action.done) });
    Sound.play('notify');
    Dash.push({ who: 'Atlas', what: L3(ASK_UI.approved).replace('{n}', p.steps.length), kind: 'ok' });
  },

  /** modo apresentação: aprova o plano */
  async autoApprove() {
    const b = $('.ask-plan .plan-go');
    if (!b) return;
    await press(b);
    await new Promise(r => { const t = setInterval(() => { if (b.classList.contains('is-done')) { clearInterval(t); r(); } }, 150); });
  },

  chart(qa) {
    const c = qa.chart;
    if (c.line) {
      const d = DASH.trend, W = 520, H = 120, min = 30, max = 70;
      const x = i => 8 + i * (W - 16) / (d.length - 1), y = v => 8 + (1 - (v - min) / (max - min)) * (H - 24);
      const pts = d.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' L');
      return `<figure class="ask-chart"><figcaption>${L3(c.title)}</figcaption>
        <svg viewBox="0 0 ${W} ${H}" class="db-svg"><path d="M${pts} L${x(d.length - 1)},${H - 16} L${x(0)},${H - 16} Z" class="area"/><path d="M${pts}" class="line"/>
        <circle cx="${x(d.length - 1)}" cy="${y(d[d.length - 1])}" r="4.5" class="end"/><text x="${x(d.length - 1) - 6}" y="${y(d[d.length - 1]) - 9}" text-anchor="end" class="lbl">64%</text><text x="${x(0) + 2}" y="${y(d[0]) - 8}" class="lbl muted">38%</text></svg></figure>`;
    }
    const max = Math.max(...c.values), labels = L3(c.labels);
    return `<figure class="ask-chart"><figcaption>${L3(c.title)}</figcaption>
      <div class="ask-bars">${c.values.map((v, i) => `<div class="ask-bar${c.hi.includes(i) ? ' hi' : ''}" title="${esc(labels[i])}: ${v}${c.unit || ''}"><b>${v}${c.unit || ''}</b><i style="--h:${(v / max * 100).toFixed(0)}%"></i><span>${esc(labels[i])}</span></div>`).join('')}</div></figure>`;
  },
};
