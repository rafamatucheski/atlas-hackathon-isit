/* =========================================================
   Fluxo da conversa + orquestração da integração
   ========================================================= */

// entende respostas em português, inglês e espanhol
const POSITIVE = /(resolv|funcion|deu certo|consegui|conectou|saíram|sairam|tudo certo|melhorou|ficou (bem )?(mais )?r[aá]pid|worked|works|working|solved|fixed|it'?s ok|all good|connected|went out|faster|ya (funciona|está|anda)|se resolvi|conect[oó]|salieron|todo bien|mejor[oó]|m[aá]s r[aá]pid|i'?m in|got in|pude entrar|logr[eé] entrar)/i;
const NEGATIVE = /(n[aã]o (resolveu|funciona|consigo|deu)|ainda n[aã]o|continua|persiste|not (working|solved|fixed)|doesn'?t|didn'?t|still|can'?t|no (funciona|se resolvi|puedo|anda)|todav[ií]a|sigue|a[uú]n no)/i;
const SHORT = {
  outlook: 'Outlook não envia e-mails', computador: 'Notebook muito lento', rede: 'VPN não conecta', acesso: 'Conta bloqueada',
  senha: 'Quero trocar a senha', pin: 'Esqueci o PIN do computador', permissao: 'Acesso a uma pasta', impressora: 'Impressora não imprime', reuniao: 'Microfone não funciona', software: 'Instalar um programa',
};
// estados em que o Atlas ainda está trabalhando
const BUSY = ['thinking', 'creating', 'automating'];
// conversa social (pt · en · es)
const SMALL = {
  greet: /^(oi+e?|ol[aá]|opa|e a[ií]|eai|bom dia|boa tarde|boa noite|hello|hi|hey|hola|buen[oa]s?( d[ií]as| tardes| noches)?|salve)[\s!.,?]*(atlas)?[\s!.,?]*$/i,
  howru: /tudo bem|tudo bom|como vai|como voc[eê] est[aá]|how are you|how'?s it going|qu[eé] tal|c[oó]mo est[aá]s/i,
  who: /quem (é|e) voc[eê]|o que voc[eê] (faz|sabe|resolve)|como voc[eê] funciona|what can you do|who are you|qui[eé]n eres|qu[eé] puedes hacer|o que (é|e) o atlas/i,
  help: /^(ajuda|socorro|help|ayuda|menu|op[cç][oõ]es|opciones|options|\?)[\s!.,?]*$/i,
  human: /humano|atendente|falar com (uma |um )?(pessoa|algu[eé]m|t[eé]cnico|suporte|service desk|help ?desk)|quero um t[eé]cnico|liga(r)? (para|pro) (o )?suporte|talk to (a )?(human|person|agent)|real person|hablar con (una persona|alguien|un t[eé]cnico)/i,
  thanks: /^(muito )?(obrigad[oa]|valeu|vlw|brigad[oa]|agradecid[oa]|thanks?( a lot)?|thank you|thx|ty|gracias|muchas gracias)[\s!.,?]*(atlas)?[\s!.,?💜❤️🙏]*$/i,
  bye: /^(tchau|at[eé] (mais|logo|amanh[aã])|falou|bye|goodbye|see you|adi[oó]s|chau|hasta luego)[\s!.,?]*$/i,
  yes: /^(sim|s|isso|claro|pode|ok|okay|beleza|blz|yes|yep|yeah|sure|s[ií]|vale|dale)[\s!.,?]*$/i,
  yesish: /^(sim|pode|claro|ok|okay|isso|beleza|yes|sure|s[ií]|dale|vale)\b/i,
  confused: /n[aã]o entendi|confus|complicad|explica (melhor|de novo)|como assim|didn'?t (get|understand)|no entiendo|no entend[ií]/i,
  also: /tamb[eé]m|outr[oa] (coisa|problema)|al[eé]m disso|e agora|another|also|tambi[eé]n|otra cosa/i,
  no: /^(n[aã]o|nao|nope|no|negativo)[\s!.,?]*$/i,
  ticket: /(abr(e|ir|a)|quero|pode|preciso|criar?|registr).{0,20}(chamado|ticket|incidente|solicita[cç][aã]o)|open (a )?ticket|abrir (un )?ticket|chamado( agora)?$/i,
  another: /(outr[ao] (d[uú]vida|coisa|problema|assunto)|tenho mais|mais uma|another (question|issue|thing)|otra (duda|cosa|pregunta))/i,
  fail: /erro|error|falh|fail|n[aã]o deu|n[aã]o rolou|nada|piorou|mesma coisa|igual|sigue igual|same/i,
};

let INC_SEQ = 10248;
S.majorCount = 14;

const Flow = {
  timers: {},
  sessionStart: null,
  techChatOpened: false,
  techCommented: false,

  later(key, ms, fn) { clearTimeout(this.timers[key]); this.timers[key] = setTimeout(fn, ms / CONFIG.speed); },
  snowVisible() { return S.view === 'split' || S.view === 'snow'; },

  // ---------------------------------------------------------------- início
  start() {
    Teams.divider('Hoje');
    Teams.log().appendChild(this.welcomeCard());
    S.stage = 'awaitProblem';
    this.defaultSuggestions();
  },

  defaultSuggestions() {
    Teams.setSuggestions(TOPIC_ORDER.slice(0, 3).map(k => ({ label: SHORT[k], run: () => Teams.typeAndSend(TOPICS[k].prompt) })));
  },

  welcomeCard() {
    const u = CONFIG.user;
    const el = h(`<div class="welcome is-in">
      <div class="welcome-av">${nexoAv(64)}</div>
      <h2>Olá, ${esc(u.first)}. Como posso ajudar?</h2>
      <p>Sou o Atlas, seu assistente de TI. Resolvo com você usando a base oficial e, se precisar, abro o chamado com tudo o que conversamos.</p>
      <div class="welcome-src">${ic('book', 15)} Base de conhecimento ServiceNow · 1.240 artigos</div>
      <div class="topic-grid">
        ${TOPIC_ORDER.map(k => { const t = TOPICS[k]; return `
          <button class="topic" data-k="${k}">
            <span class="topic-ic">${ic(t.icon, 20)}</span>
            <span class="topic-txt"><b>${t.label}</b><small>${t.desc}</small></span>
            ${ic('chevR', 16, 'topic-go')}
          </button>`; }).join('')}
      </div>
      <div class="topic-more"><small>Outros assuntos</small>
        ${MORE_TOPICS.map(k => `<button class="topic-chip" data-k="${k}">${ic(TOPICS[k].icon, 14)} ${TOPICS[k].label}</button>`).join('')}
      </div>
      <small class="welcome-hint">Escolha um assunto ou conte com suas palavras o que aconteceu. Também dá para mandar um print.</small>
    </div>`);
    $$('.topic, .topic-chip', el).forEach(b => b.onclick = () => this.chooseTopic(b.dataset.k));
    return el;
  },

  /** o usuário clicou num assunto (no card de boas-vindas ou numa sugestão) */
  async chooseTopic(k, label) {
    if (BUSY.includes(S.stage)) return this.busyNote();
    const t = TOPICS[k];
    this.leaveCurrent();
    S.stage = 'awaitProblem';
    S.pendingTopic = k;
    Teams.setSuggestions([]);
    Teams.addUser(label || t.label);
    await this.say(`Certo! Conte com suas palavras o que está acontecendo com <strong>${esc(t.label.toLowerCase())}</strong>. Quanto mais detalhes, melhor — e, se tiver, mande um print.`);
    Teams.setSuggestions([{ label: SHORT[k], run: () => Teams.typeAndSend(t.prompt) }, { label: 'Outro assunto', run: () => this.menu('Outro assunto') }]);
  },

  // ---------------------------------------------------------------- utilidades de conversa
  async say(html, { ms = 700, ai = false } = {}) {
    Teams.typing(true); await sleep(ms); Teams.typing(false);
    return Teams.addBot(`<p class="msg-p">${html}</p>`, { ai });
  },
  topicOf(text) { return text ? INTENT_ORDER.find(k => TOPICS[k].match.test(text)) || null : null; },
  isPositive(text) { return !!text && POSITIVE.test(text) && !NEGATIVE.test(text); },
  busyNote() {
    const log = Teams.log('nexo');
    if ($('.sys-line.busy:last-child', log)) return;
    log.appendChild(h(`<div class="sys-line busy">${ic('clock', 12)} Um instante: o Atlas está terminando a resposta anterior.</div>`));
    Teams.scrollBottom();
  },
  /** sai do assunto atual sem perder nada (trava o card aberto e avisa sobre o chamado em andamento) */
  leaveCurrent() {
    const open = $$('.tm-log[data-conv="nexo"] .ac:not(.is-locked)').filter(c => c.matches('.ac-review, .ac-gap') || c.querySelector('.ac-ask'));
    open.forEach(c => { this.lock(c, ''); $$('input,select', c).forEach(i => i.disabled = true); });
    S.nudges = 0;
    if (S.ticket && !['resolved', 'closed'].includes(S.ticket.stateKey) && S.stage !== 'awaitProblem' && !S.ticketNoteShown) {
      S.ticketNoteShown = true;
      Teams.log('nexo').appendChild(h(`<div class="sys-line">${ic('link', 12)} Seu chamado ${S.ticket.number} continua em andamento. Te aviso aqui quando houver novidade.</div>`));
    }
  },
  allSuggestions() {
    return [...TOPIC_ORDER, ...MORE_TOPICS].map(k => ({ label: TOPICS[k].label, run: () => this.chooseTopic(k) }));
  },
  async menu(userText) {
    if (userText) Teams.addUser(userText);
    this.leaveCurrent();
    S.stage = 'awaitProblem';
    await this.say('Claro! Sobre o que é? Escolha um assunto ou escreva com suas palavras.');
    Teams.setSuggestions(this.allSuggestions());
  },

  // ---------------------------------------------------------------- texto livre do usuário (Atlas)
  async onUserText(text, img, queued) {
    if (!queued) Teams.addUser(text, 'nexo', img);
    text = (text || '').trim();
    const st = S.stage;
    // o Atlas ainda está respondendo: guarda a mensagem e responde em seguida
    if (BUSY.includes(st)) {
        this.queue = [...(this.queue || []), { text, img }];
      this.busyNote();
      if (!this.qTimer) this.qTimer = setInterval(() => {
        if (!this.queue?.length) { clearInterval(this.qTimer); this.qTimer = null; return; }
        if (BUSY.includes(S.stage)) return;
        const next = this.queue.shift();
        $$('.tm-log[data-conv="nexo"] .sys-line.busy').forEach(e => e.remove());
        this.onUserText(next.text, next.img, true);
      }, 400);
      return;
    }
    const k = this.topicOf(text);
    const pos = this.isPositive(text);

    // resposta ao técnico enquanto o usuário já falava de outra coisa
    if (S.ticket && S.ticketAwaitsUser && !['open', 'inProgress', 'guidance'].includes(st) && (pos || NEGATIVE.test(text)) && (!k || k === S.ticket.topicKey)) {
      return this.userComment(text, 'nexo');
    }
    // pedidos que valem em qualquer momento
    if (!img && SMALL.another.test(text)) { this.leaveCurrent(); S.stage = 'awaitProblem'; return this.menu(); }
    if (!img && SMALL.human.test(text)) return this.human();

    // frase que parece complemento do assunto atual ("é no notebook novo", "foi ontem")
    const detail = /^(é|e|eh|foi|fica|tá|ta|está|esta|era|it'?s|it was|es|fue)(?=\s|$)/i.test(text) && text.split(/\s+/).length <= 7;
    // complemento de um relato desconhecido ("dá erro quando…", "aparece…", "no sistema X")
    const gapDetail = detail || /^(dá|da|deu|aparece|apareceu|quando|no|na|nele|nela|ele|ela|it|when|cuando|sale|usando|tentei|tento)(?=\s|$)/i.test(text);
    const words = text.split(/\s+/).filter(Boolean).length;
    if (st === 'guidance') {
      if (img) return this.switchTopic(text, img, k);
      if (k && k !== S.topic?.key && !pos) return detail ? this.confirmSwitch(text, k) : this.switchTopic(text, img, k);
      if (pos) return this.resolved(false);
      if (SMALL.confused.test(text)) return this.simplify();
      if (k && k === S.topic?.key) return this.notResolved(false);
      if (NEGATIVE.test(text) || SMALL.fail.test(text) || SMALL.ticket.test(text) || SMALL.no.test(text)) return this.notResolved(false);
      if (SMALL.thanks.test(text)) { await this.say('De nada! 😊 Conseguiu resolver com esses passos?'); return this.askResolved(); }
      if (words >= 3 && !/\?\s*$/.test(text)) return detail ? this.sameOrNew(text) : this.switchTopic(text, null, null);
      return this.guidanceNudge(text);
    }
    if (st === 'review') {
      if (SMALL.yesish.test(text) || /^(abr|confirm|pode abrir|open|go ahead|adelante|puedes)/i.test(text)) return $('.ac-review:not(.is-locked) [data-a="ok"]')?.click();
      if (SMALL.no.test(text) || /^(cancel|volta|espera|wait|later|depois|agora n[aã]o)/i.test(text)) return $('.ac-review:not(.is-locked) [data-a="back"]')?.click();
      if (img || (k && k !== S.topic?.key && !detail)) return this.switchTopic(text, img, k);
      return this.addDetail(text, img);
    }
    if (st === 'unknown') {
      if (img || (k && !pos)) return this.switchTopic(text, img, k);
      if (SMALL.ticket.test(text) || SMALL.yesish.test(text)) return $('.ac-gap:not(.is-locked) [data-a="ticket"]')?.click();
      if (SMALL.no.test(text) || SMALL.thanks.test(text) || SMALL.bye.test(text)) { this.leaveCurrent(); S.stage = 'awaitProblem'; return this.smallTalk(text) || this.say('Tudo bem! Se mudar de ideia, é só me chamar. 💜'); }
      if (!gapDetail && words >= 3) return this.switchTopic(text, null, null);
      return this.addGapDetail(text);
    }
    if (st === 'clarify') {
      if (k) { this.leaveCurrent(); S.stage = 'awaitProblem'; return this.newProblem(text, img, k); }
    }
    if (['open', 'inProgress'].includes(st) && S.ticket) {
      if (img || (k && k !== S.ticket.topicKey && !pos)) return this.switchTopic(text, img, k);
      if (!S.ticketAwaitsUser && this.smallTalk(text, true)) return;
      return this.userComment(text, 'nexo');
    }
    if (st === 'resolved') {
      if (img || (k && k !== S.topic?.key && !pos)) return this.switchTopic(text, img, k);
      if (NEGATIVE.test(text)) return this.reopen();
      if (this.smallTalk(text, true)) return;
      if (pos || text.split(/\s+/).length < 2) return this.say('Anotado! Se puder, avalie o atendimento no card acima — leva 2 segundos 🙂');
      this.leaveCurrent();
      return this.newProblem(text, null, k);
    }
    return this.newProblem(text, img, k);
  },

  /** primeiro contato com um problema (ou conversa) */
  async newProblem(text, img, k) {
    S.stage = 'awaitProblem';
    Teams.setSuggestions([]);
    if (img?.sample) return this.guidance(TOPICS.outlook, text, img);
    if (img) return this.readImage(text, img, k);
    if (!k && this.smallTalk(text)) return;
    if (!k && SMALL.ticket.test(text)) return this.unknown(text, null, { direct: true });
    // complementa um relato anterior que o Atlas não reconheceu
    if (!k && S.gapPrev) { const prev = S.gapPrev; S.gapPrev = null; return this.unknown(`${prev} · ${text}`, S.gapImg, {}); }
    if (!k) {
      const c = CLARIFY.find(c => c.re.test(text));
      if (c) return this.clarify(c);
    }
    k = k || S.pendingTopic;
    if (k) return this.guidance(TOPICS[k], text, null);
    return this.unknown(text, null, {});
  },

  /** respostas sociais; devolve true se respondeu */
  smallTalk(text, quiet) {
    if (!text) return false;
    const first = esc(CONFIG.user.first);
    const go = (html, sugs) => { this.say(html).then(() => { if (sugs) Teams.setSuggestions(sugs); }); return true; };
    const tops = () => [...TOPIC_ORDER.slice(0, 2), 'senha', 'impressora'].map(k => ({ label: SHORT[k], run: () => Teams.typeAndSend(TOPICS[k].prompt) }));
    if (SMALL.greet.test(text)) return go(`Oi, ${first}! 👋 Tudo bem? Me conta o que está acontecendo — pode escrever do seu jeito ou mandar um print.`, quiet ? null : tops());
    if (SMALL.howru.test(text)) return go('Tudo ótimo por aqui, pronto para ajudar! 😄 E com você, algum problema de TI para resolver?', quiet ? null : tops());
    if (SMALL.who.test(text)) return go('Sou o <strong>Atlas</strong>, o assistente de TI da empresa aqui no Teams. Eu <strong>oriento</strong> com a base oficial do ServiceNow, <strong>resolvo sozinho</strong> algumas coisas (como desbloquear conta e trocar senha) e, quando não dá, <strong>abro o chamado</strong> já preenchido. E se eu não souber, peço ajuda ao Help Desk e aprendo com eles.', quiet ? null : this.allSuggestions().slice(0, 5));
    if (SMALL.help.test(text)) return go('Posso ajudar com estes assuntos — ou escreva com suas palavras:', this.allSuggestions());
    if (SMALL.thanks.test(text)) return go(`De nada, ${first}! 💜 Precisando, é só chamar.`, quiet ? null : [{ label: 'Tenho outra dúvida', run: () => this.another() }]);
    if (SMALL.bye.test(text)) return go(`Até mais, ${first}! Bom trabalho 👋`);
    if (SMALL.yes.test(text) && !quiet) return go('Combinado! Me conta qual é o problema que eu já começo a procurar.', tops());
    if (SMALL.no.test(text) && !quiet) return go('Tudo bem! Se precisar de algo, estou por aqui. 🙂');
    return false;
  },

  async clarify(c) {
    S.stage = 'clarify';
    await this.say(esc(c.q));
    Teams.setSuggestions(c.opts.map(([label, k]) => ({ label, run: () => { Teams.addUser(label); S.stage = 'awaitProblem'; this.guidance(TOPICS[k], label, null); } })));
  },

  async askResolved() {
    Teams.setSuggestions([
      { label: 'Resolveu!', run: () => { Teams.addUser('Resolveu!'); this.resolved(false); } },
      { label: 'Ainda não resolveu', run: () => { Teams.addUser(S.topic.followup || 'Ainda não resolveu.'); this.notResolved(false); } },
    ]);
  },

  /** durante a orientação: responde sem cair em loop (na 2ª vez oferece o chamado) */
  async guidanceNudge(text) {
    S.nudges = (S.nudges || 0) + 1;
    if (S.nudges >= 2) {
      await this.say('Entendi. Para não te fazer perder tempo, vou preparar o chamado com tudo o que conversamos — você só confere.');
      return this.notResolved(false);
    }
    const q = /\?\s*$/.test(text) || /^(como|onde|qual|o que|por ?que|how|where|what|why|c[oó]mo|d[oó]nde|qu[eé])\b/i.test(text);
    await this.say(q
      ? 'Boa pergunta! O passo a passo completo está no artigo da base — toque em <strong>[1]</strong> nas fontes acima para abrir. Depois me diga: resolveu?'
      : 'Anotei. Conseguiu seguir os passos acima? Se resolveu, me avise; se apareceu algum erro, me conte o que apareceu na tela.');
    Teams.setSuggestions([
      { label: 'Resolveu!', run: () => { Teams.addUser('Resolveu!'); this.resolved(false); } },
      { label: 'Ainda não resolveu', run: () => { Teams.addUser(S.topic.followup || 'Ainda não resolveu.'); this.notResolved(false); } },
      { label: 'Outro assunto', run: () => this.menu('Outro assunto') },
    ]);
  },

  /** outro assunto apareceu no meio da orientação: confirma antes de mudar */
  async confirmSwitch(text, k) {
    const t = TOPICS[k];
    await this.say(`Isso parece ser sobre <strong>${esc(t.label.toLowerCase())}</strong>. Quer que eu mude de assunto? O que já fizemos sobre <strong>${esc(S.topic.label.toLowerCase())}</strong> fica guardado aqui.`, { ms: 500 });
    Teams.setSuggestions([
      { label: `Sim, falar de ${t.label.toLowerCase()}`, run: () => { Teams.addUser(`Sim, vamos falar de ${t.label.toLowerCase()}.`); this.switchTopic(text, null, k); } },
      { label: 'Não, continuar', run: async () => { Teams.addUser('Não, vamos continuar.'); await this.say('Combinado! Conseguiu seguir os passos acima?'); this.askResolved(); } },
    ]);
  },

  /** frase longa sem assunto reconhecido no meio da orientação */
  async sameOrNew(text) {
    await this.say('Entendi. Isso é sobre o <strong>mesmo problema</strong> ou é <strong>outro assunto</strong>?', { ms: 500 });
    Teams.setSuggestions([
      { label: 'Mesmo problema, não resolveu', run: () => { Teams.addUser('É o mesmo problema, ainda não resolveu.'); S.topic.ticket = { ...S.topic.ticket, tried: [...S.topic.ticket.tried, `Detalhe do usuário: ${text}`] }; this.notResolved(false); } },
      { label: 'É outro assunto', run: () => { Teams.addUser('É outro assunto.'); this.leaveCurrent(); S.stage = 'awaitProblem'; this.newProblem(text, null, null); } },
    ]);
  },

  /** o usuário não entendeu: explica de um jeito mais simples */
  async simplify() {
    const t = S.topic, s = t.steps[0];
    await this.say(`Sem problema, vou simplificar 🙂 Comece só por isto: <strong>${esc(s.t)}</strong> — ${md(s.d)}${t.action ? ` Se preferir, eu faço com você: toque em <strong>${esc(t.action.label)}</strong>.` : ' Se não der certo, eu abro o chamado para você.'}`, { ms: 600 });
    Teams.setSuggestions([
      ...(t.action ? [{ label: t.action.label, run: () => $$('.tm-log[data-conv="nexo"] [data-a="act"]:not([disabled])').pop()?.click() }] : []),
      { label: 'Resolveu!', run: () => { Teams.addUser('Resolveu!'); this.resolved(false); } },
      { label: 'Abrir chamado', run: () => { Teams.addUser('Prefiro abrir um chamado.'); this.notResolved(false); } },
    ]);
  },

  async switchTopic(text, img, k) {
    this.leaveCurrent();
    S.stage = 'awaitProblem';
    const prev = S.topic && !S.topic.gap ? S.topic.label.toLowerCase() : null;
    if (k && !img) await this.say(`Beleza, vamos para <strong>${esc(TOPICS[k].label.toLowerCase())}</strong>.${prev ? ` O que vimos sobre ${esc(prev)} fica guardado aqui em cima.` : ''}`, { ms: 450 });
    return this.newProblem(text, img, k);
  },

  /** pedido para falar com uma pessoa */
  async human() {
    this.leaveCurrent();
    S.stage = 'awaitProblem';
    await this.say(`Claro, ${esc(CONFIG.user.first)}! Posso <strong>abrir um chamado</strong> agora para o Help Desk, já com o que conversamos — um analista fala com você aqui mesmo no Teams. Ou, se for urgente, você pode ligar para o Service Desk no ramal <strong>4000</strong>.`);
    Teams.setSuggestions([
      { label: 'Abrir chamado', run: () => { Teams.addUser('Pode abrir um chamado.'); this.unknown('Usuário pediu atendimento humano', null, { direct: true }); } },
      { label: 'Ligar para o Service Desk', run: () => Apps.call('4000') },
      { label: 'Tentar com o Atlas', run: () => this.menu('Quero tentar com você primeiro') },
    ]);
  },

  /** detalhe extra enquanto o chamado está em revisão: entra no próprio card */
  async addDetail(text, img) {
    const card = $('.ac-review:not(.is-locked)');
    if (card && text) {
      $('.ac-tried ul', card)?.insertAdjacentHTML('beforeend', `<li class="is-new">${ic('plus', 13)} ${esc(text)}</li>`);
      S.topic.ticket = { ...S.topic.ticket, tried: [...S.topic.ticket.tried, `Detalhe do usuário: ${text}`] };
    }
    await this.say('Anotei e incluí no chamado. 👍 Quando estiver tudo certo, toque em <strong>Confirmar e abrir chamado</strong>.', { ms: 500 });
  },

  // ---------------------------------------------------------------- imagem enviada pelo usuário (não é o print de exemplo)
  async readImage(text, img, k) {
    S.stage = 'thinking';
    Teams.setSuggestions([]);
    await Integration.call({ from: 'teams', to: 'nexo', method: 'POST', path: '/api/messages', status: 200, ms: 70,
      note: `Mensagem de **${CONFIG.user.full}** + imagem anexada · identidade verificada pelo Entra ID`,
      body: { type: 'message', channelId: 'msteams', text, attachments: [{ contentType: 'image/png', name: img.name }] } });
    const th = Teams.thinking(['Lendo a imagem que você enviou…', 'Procurando códigos de erro e o aplicativo…', 'Comparando com a base de conhecimento do **ServiceNow**…']);
    th.active(0);
    await Integration.call({ from: 'nexo', to: 'ai', method: 'POST', path: '/v1/vision/analyze', status: 200, ms: 760,
      note: 'Imagem analisada · **nenhum código de erro conhecido** encontrado', body: { error_code: null, known_app: null, confidence: 0.38 } });
    th.done(0, 'Li a imagem');
    th.active(1); await sleep(500);
    th.done(1, 'Não reconheci nenhum código de erro conhecido');
    th.active(2);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'GET', path: '/api/now/v1/search?sources=knowledge&image_ocr=true', status: 200, ms: 420,
      note: k ? `Assunto pelo texto: **${TOPICS[k].label}**` : '**0 artigos** parecidos com a imagem', body: { results: [] } });
    th.done(2, k ? `Pelo que você escreveu, o assunto é **${TOPICS[k].label}**` : 'Nenhum artigo parecido na base');
    await sleep(300);
    th.collapse(k ? `Leu a imagem · assunto identificado pelo texto` : 'Leu a imagem · assunto ainda desconhecido');
    if (k) {
      await this.say(`Recebi sua imagem, mas ainda não reconheço o erro que aparece nela. Pelo que você escreveu, parece ser <strong>${esc(TOPICS[k].label.toLowerCase())}</strong> — vou te orientar e guardo a imagem para anexar ao chamado, se precisar.`, { ai: true });
      return this.guidance(TOPICS[k], text, img, { skipMsg: true });
    }
    return this.unknown(text, img, { fromImage: true });
  },

  // ---------------------------------------------------------------- assunto que o Atlas ainda não conhece
  gapTopic(text, img) {
    const clean = (text || '').replace(/\s+/g, ' ').trim();
    const short = clean ? clean.slice(0, 80) : 'Erro desconhecido enviado por imagem';
    return {
      key: 'novo', label: 'Novo assunto', icon: 'sparkle', gap: true,
      prompt: clean || 'Enviou um print de um erro que o Atlas ainda não conhece.',
      followup: 'Ainda não resolveu.', search: clean || 'imagem', kbs: [],
      ticket: {
        short: clean ? `Novo assunto: ${short}` : short, category: 'Dúvida / Outros', sub: 'Assunto sem artigo na base',
        ci: 'A identificar', group: 'Service Desk N1', impact: 'Só eu', urgency: 'Média', priority: 3,
        tried: ['Atlas pesquisou a base: nenhum artigo encontrado', ...(img ? ['Imagem do problema enviada no chat'] : [])],
      },
      major: null,
      techMsg: `Oi, ${CONFIG.user.first}! Esse caso ainda não estava na nossa base. Já li a conversa${img ? ' e vi a imagem' : ''} — fiz um ajuste remoto aqui. Pode testar e me dizer se resolveu?`,
      userReply: 'Testei agora e funcionou, obrigado!',
      closeNotes: 'Caso novo, sem artigo na base. Service Desk diagnosticou e resolveu; solução registrada no rascunho KB0012904 para revisão. Depois de publicado, o Atlas passa a orientar este assunto sozinho.',
    };
  },

  async unknown(text, img, { fromImage, direct } = {}) {
    S.stage = 'thinking';
    S.topic = this.gapTopic(text, img);
    S.image = img || null;
    S.pendingTopic = null;
    this.sessionStart = Date.now();
    if (!fromImage && !direct) {
      const th = Teams.thinking(['Entendendo sua mensagem…', 'Buscando na base de conhecimento do **ServiceNow**…']);
      th.active(0);
      await Integration.call({ from: 'nexo', to: 'ai', method: 'POST', path: '/v1/intent/classify', status: 200, ms: 320,
        note: 'Intenção **não reconhecida** · confiança 0,31', body: { intent: null, confidence: 0.31, pii_masked: true } });
      th.done(0, 'Não reconheci esse assunto'); th.active(1);
      await Integration.call({ from: 'nexo', to: 'snow', method: 'GET', path: `/api/now/v1/search?q=${encodeURIComponent((text || '').slice(0, 40))}&sources=knowledge`, status: 200, ms: 380,
        note: '**0 artigos** relevantes · lacuna de conhecimento', body: { results: [] } });
      th.done(1, 'Nenhum artigo na base sobre isso');
      await sleep(250);
      th.collapse('Pesquisou na base ServiceNow · nenhum artigo encontrado');
    }
    if (direct) { S.stage = 'guidance'; return this.notResolved(false); }
    Teams.typing(true); await sleep(600); Teams.typing(false);
    const card = h(`<div class="ac ac-gap">
      ${img ? `<button class="gap-img" type="button" title="Ampliar"><img src="${img.src}" alt="Imagem enviada"></button>` : ''}
      <div class="gap-head"><span class="gap-ic">${ic('book', 18)}</span><div><small>Assunto novo para mim</small><h3 class="ac-title">Ainda não sei resolver isso — mas quero aprender.</h3></div></div>
      <p class="gap-p">Procurei nos <strong>1.240 artigos</strong> da base do ServiceNow e não encontrei nada parecido${img ? ' com a imagem que você enviou' : ''}. Posso abrir um chamado para o <strong>Help Desk</strong> com ${img ? 'a imagem e ' : ''}tudo o que conversamos. Quando eles resolverem, a solução vira um artigo — e da próxima vez eu resolvo sozinho.</p>
      <ol class="gap-learn">
        <li><span>1</span>O Help Desk resolve com você</li>
        <li><span>2</span>A solução vira artigo na base</li>
        <li><span>3</span>O Atlas aprende para todo mundo</li>
      </ol>
      <div class="ac-actions">
        <button class="btn" data-a="more">Vou explicar melhor</button>
        <button class="btn primary" data-a="ticket">${ic('headset', 15)} Abrir chamado para o Help Desk</button>
      </div>
    </div>`);
    $('.gap-img', card)?.addEventListener('click', () => lightbox(img.src));
    $('[data-a="more"]', card).onclick = async () => {
      if (S.stage !== 'unknown') return;
      this.lock(card, 'more');
      Teams.addUser('Vou explicar melhor.');
      S.gapPrev = text; S.gapImg = img; S.stage = 'awaitProblem';
      await this.say('Claro! Me conte: <strong>qual sistema</strong> você estava usando, <strong>o que tentou fazer</strong> e <strong>o que apareceu na tela</strong>.');
    };
    $('[data-a="ticket"]', card).onclick = () => {
      if (S.stage !== 'unknown') return;
      this.lock(card, 'ticket');
      Teams.addUser('Pode abrir um chamado para o Help Desk.');
      S.stage = 'guidance';
      this.notResolved(false);
    };
    Teams.addBot(card, { ai: false });
    S.stage = 'unknown';
    Teams.setSuggestions([
      { label: 'Abrir chamado', run: () => $('[data-a="ticket"]', card).click() },
      ...[...MORE_TOPICS.slice(0, 2), ...TOPIC_ORDER.slice(0, 2)].map(k => ({ label: `É sobre ${TOPICS[k].label.toLowerCase()}`, run: () => this.chooseTopic(k) })),
    ]);
  },

  async addGapDetail(text) {
    S.topic.ticket.tried.push(`Detalhe do usuário: ${text}`);
    S.topic.prompt = `${S.topic.prompt} · ${text}`;
    await this.say('Anotei esse detalhe — ele vai junto no chamado e ajuda o Help Desk (e eu) a aprender. Quer que eu abra agora?', { ms: 500 });
    Teams.setSuggestions([{ label: 'Abrir chamado', run: () => $('.ac-gap:not(.is-locked) [data-a="ticket"]')?.click() }, { label: 'Outro assunto', run: () => this.menu('Outro assunto') }]);
  },

  // ---------------------------------------------------------------- orientação (RAG na base ServiceNow)
  async guidance(topic, text, img, opts = {}) {
    S.stage = 'thinking'; S.topic = topic; S.pendingTopic = null; S.nudges = 0; S.gapPrev = null;
    S.image = img || null;
    const vis = img?.sample && topic.vision ? topic.vision : null;
    this.sessionStart = Date.now();
    Teams.setSuggestions([]);
    fire('session', topic);

    if (!opts.skipMsg) await Integration.call({ from: 'teams', to: 'nexo', method: 'POST', path: '/api/messages', status: 200, ms: 70,
      note: `Mensagem de **${CONFIG.user.full}**${img ? ' + imagem anexada' : ''} · identidade verificada pelo Entra ID`,
      body: { type: 'message', channelId: 'msteams', from: { name: CONFIG.user.full, aadObjectId: '7f3c…e21a' }, text, attachments: img ? [{ contentType: 'image/png', name: img.name }] : [] } });

    const steps = [...(vis ? ['Lendo o print que você enviou…'] : []), 'Entendendo sua mensagem…', 'Buscando na base de conhecimento do **ServiceNow**…', 'Montando as orientações com as fontes…'];
    const th = Teams.thinking(steps);
    let i = 0;
    Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/interaction', status: 201, ms: 160,
      note: 'Interação **IMS0004821** registrada · canal Microsoft Teams',
      body: { type: 'chat', channel: 'Microsoft Teams', opened_for: CONFIG.user.full, short_description: (text || topic.label).slice(0, 80) } });
    if (vis) {
      th.active(0);
      await Integration.call({ from: 'nexo', to: 'ai', method: 'POST', path: '/v1/vision/analyze', status: 200, ms: 720,
        note: `Texto lido na imagem: **${vis.code}** · “Não foi possível conectar ao servidor de envio (SMTP)”`,
        body: { ocr: ['Microsoft Outlook', `Erro ao enviar (${vis.code}):`, 'Não foi possível conectar ao servidor de envio (SMTP).'], app: 'Outlook', error_code: vis.code, confidence: 0.97 } });
      th.done(i++, `Li o print: **erro ${vis.code}**`);
    }
    th.active(i);
    await Integration.call({ from: 'nexo', to: 'ai', method: 'POST', path: '/v1/intent/classify', status: 200, ms: 340,
      note: `Intenção: **${topic.label}** · confiança 0,94 · dados pessoais mascarados`,
      body: { intent: topic.key, confidence: 0.94, pii_masked: true, language: LOCALE } });
    th.done(i++, `Assunto identificado: **${topic.label}**`);
    th.active(i);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'GET', path: `/api/now/v1/search?q=${encodeURIComponent(vis ? vis.code + ' ' + topic.search : topic.search)}&sources=knowledge`, status: 200, ms: 420,
      note: `**${topic.kbs.length} artigos** relevantes · melhor resultado ${topic.kbs[0].id}`,
      body: { results: topic.kbs.map((k, j) => ({ number: k.id, title: k.title, score: +(0.93 - j * 0.07).toFixed(2), kb: 'TI · Autoatendimento' })) } });
    th.done(i++, `Encontrei **${topic.kbs.length} artigos** na base do ServiceNow`);
    th.active(i);
    await Integration.call({ from: 'nexo', to: 'ai', method: 'POST', path: '/v1/chat/completions', status: 200, ms: 560,
      note: 'Resposta gerada **apenas** com os artigos encontrados (RAG) · guardrails ok',
      body: { grounding: topic.kbs.map(k => k.id), temperature: 0.2, citations: true } });
    th.done(i++, 'Orientações prontas');
    await sleep(350);
    th.collapse(vis ? `Leu o print e pesquisou na base ServiceNow · ${topic.kbs.length} fontes` : `Pesquisou na base ServiceNow · ${topic.kbs.length} fontes`);

    Teams.typing(true); await sleep(650); Teams.typing(false);
    const card = this.guidanceCard(topic, vis);
    Teams.addBot(card, { feedback: true, cite: topic.kbs.length });
    Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/a:1x…/activities', status: 201, ms: 90, note: 'Adaptive Card 1.5 enviado com **streaming**' });
    if (vis) {
      const v = $('.ac-vision', card);
      v.classList.add('is-scanning');
      await sleep(1300);
      v.classList.remove('is-scanning'); v.classList.add('is-found');
      await sleep(500);
    }
    await Teams.stream($('.ac-intro', card), vis ? vis.intro : topic.intro);
    for (const li of $$('.ac-step', card)) { li.classList.add('is-shown'); Teams.scrollBottom(); await sleep(380); }
    $('.ac-action', card)?.classList.add('is-shown'); if (topic.action) await sleep(400);
    $('.ac-sources', card).classList.add('is-shown'); await sleep(300);
    $('.ac-ask', card).classList.add('is-shown');
    Teams.scrollBottom();
    S.stage = 'guidance';
    if (!S.auto) Teams.setSuggestions([
      ...(topic.action ? [{ label: topic.action.label, run: () => $('[data-a="act"]', card)?.click() }] : []),
      { label: 'Resolveu!', run: () => $('[data-a="yes"]', card)?.click() },
      { label: 'Ainda não resolveu', run: () => $('[data-a="no"]', card)?.click() },
      { label: 'Outro assunto', run: () => this.menu('Outro assunto') },
    ]);
  },

  guidanceCard(topic, vis) {
    const b = PRINT_BOX;
    const el = h(`<div class="ac">
      ${vis ? `<div class="ac-vision">
        <button class="vis-img" type="button" title="Ampliar">
          <img src="${S.image.src}" alt="Print enviado">
          ${S.image.sample ? `<i class="vis-box" style="left:${b.left}%;top:${b.top}%;width:${b.width}%;height:${b.height}%"></i>` : ''}
          <span class="vis-scan"></span>
        </button>
        <div class="vis-txt">
          <small>${ic('eye', 13)} Li no seu print</small>
          <b>${esc(vis.title)}</b>
          <p>${esc(vis.desc)}</p>
          <div class="vis-chips">${vis.chips.map(c => `<span>${esc(c)}</span>`).join('')}</div>
        </div>
      </div>` : ''}
      <h3 class="ac-title">${esc(topic.title)}</h3>
      <p class="ac-intro"></p>
      <ol class="ac-steps">
        ${topic.steps.map((s, i) => `<li class="ac-step">
          <button class="ac-check" type="button" aria-pressed="false" title="Marcar como feito"><span>${i + 1}</span>${ic('check', 14)}</button>
          <div><b>${esc(s.t)} <sup class="cite">${s.cite}</sup></b><p>${md(s.d)}</p></div>
        </li>`).join('')}
      </ol>
      ${topic.action ? `<div class="ac-action">
        <span class="ac-action-ic">${ic('zap', 18)}</span>
        <div><b>${esc(topic.action.title)}</b><p>${esc(topic.action.desc)}</p></div>
        <button class="btn primary" data-a="act">${ic('key', 15)} ${esc(topic.action.label)}</button>
      </div>` : ''}
      <div class="ac-sources">
        <div class="ac-src-h">${ic('book', 13)} Fontes · Base de conhecimento ServiceNow</div>
        ${topic.kbs.map((k, i) => `<button class="ac-src" type="button" data-i="${i}">
          <span class="cite lg">${i + 1}</span>
          <span class="ac-src-t"><small>${k.id} · ${k.helpful}% acharam útil</small><b>${esc(k.title)}</b></span>
          ${ic('external', 15)}
        </button>`).join('')}
      </div>
      <div class="ac-ask">
        <b>Conseguiu resolver?</b>
        <div class="ac-actions">
          <button class="btn" data-a="yes">${ic('check', 15)} Resolveu!</button>
          <button class="btn primary" data-a="no">Ainda não resolveu</button>
        </div>
      </div>
    </div>`);
    $$('.ac-check', el).forEach(b => b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', on);
      b.closest('.ac-step').classList.toggle('is-done', on);
    });
    $$('.ac-src', el).forEach(b => b.onclick = () => kbModal(topic.kbs[b.dataset.i], topic));
    $('.vis-img', el)?.addEventListener('click', () => lightbox(S.image.src));
    $('[data-a="act"]', el)?.addEventListener('click', () => { if (S.stage !== 'guidance' || S.topic !== topic) return; this.lock(el, 'act'); $('[data-a="act"]', el).disabled = true; this.runAction(); });
    $('[data-a="yes"]', el).onclick = () => { this.lock(el, 'yes'); this.resolved(true); };
    $('[data-a="no"]', el).onclick = () => { this.lock(el, 'no'); this.notResolved(true); };
    return el;
  },

  lock(card, chosen) {
    card.classList.add('is-locked');
    $$('.ac-actions .btn', card).forEach(b => { b.disabled = true; if (b.dataset.a === chosen) b.classList.add('is-chosen'); });
  },

  // ---------------------------------------------------------------- resolvido sem chamado
  async resolved(fromButton) {
    if (S.stage !== 'guidance') return;
    S.stage = 'closed';
    const topic = S.topic;
    if (fromButton) Teams.addUser('Resolveu! 🎉');
    const lastCard = $$('.tm-log[data-conv="nexo"] .ac').pop();
    if (lastCard && !lastCard.classList.contains('is-locked')) this.lock(lastCard, 'yes');
    Teams.typing(true); await sleep(700); Teams.typing(false);
    const secs = Math.max(48, Math.round((Date.now() - this.sessionStart) / 1000));
    const card = h(`<div class="ac ac-done">
      <div class="done-burst">${ic('check', 26)}</div>
      <h3>Boa, ${esc(CONFIG.user.first)}! Problema resolvido.</h3>
      <p>Que bom que funcionou. Registrei que a orientação resolveu — isso ajuda o Atlas a sugerir o mesmo para outras pessoas. <strong>Nenhum chamado foi aberto.</strong></p>
      <div class="done-stats">
        <span>${ic('clock', 14)} Resolvido em ${Math.floor(secs / 60)}min ${String(secs % 60).padStart(2, '0')}s</span>
        ${topic.kbs[0] ? `<span>${ic('book', 14)} ${topic.kbs[0].id} marcado como útil</span>` : ''}
      </div>
      ${this.csatBlock()}
    </div>`);
    Teams.addBot(card, { ai: false });
    this.bindCsat(card, null);
    S.deflected++;
    fire('deflected', topic);
    if (topic.kbs[0]) {
      Integration.call({ from: 'nexo', to: 'snow', method: 'PATCH', path: '/api/now/table/interaction/IMS0004821', status: 200, ms: 150, note: 'Interação encerrada · **resolvida por autoatendimento**', body: { state: 'closed_complete', u_deflected: true, u_kb_used: topic.kbs[0].id } });
      Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: `/api/sn_km_api/knowledge/articles/${topic.kbs[0].id}/feedback`, status: 201, ms: 130, note: `Artigo ${topic.kbs[0].id} avaliado como **útil**` });
    }
    Teams.setSuggestions([{ label: 'Tenho outra dúvida', run: () => this.another() }]);
  },

  async another() {
    return this.menu('Tenho outra dúvida');
  },

  // ---------------------------------------------------------------- automações (desbloqueio de conta · troca de senha)
  runAction() {
    const kind = S.topic?.action?.kind;
    if (kind === 'reset') return this.reset();
    return this.unlock();
  },

  /** MFA com number matching (usado pelas automações) */
  async mfa() {
    const num = String(10 + Math.floor(Math.random() * 89));
    const card = h(`<div class="ac ac-mfa">
      <div class="mfa-main">
        <div class="mfa-head">${ic('shield', 18)}<b>Confirme que é você</b></div>
        <p>Enviei uma notificação para o <strong>Microsoft Authenticator</strong> no seu celular. Toque no número abaixo para aprovar:</p>
        <div class="mfa-num">${num}</div>
        <div class="mfa-wait"><i class="spin"></i><span>Aguardando aprovação no celular…</span></div>
      </div>
      <div class="phone">
        <div class="phone-notch"></div>
        <div class="phone-time">${clock()}</div>
        <div class="phone-push">
          <div class="pp-app">${ic('shield', 12)} Authenticator · agora</div>
          <b>Aprovar entrada?</b>
          <small>${esc(CONFIG.company)} · ${esc(CONFIG.user.full)}</small>
          <div class="pp-nums">${[String(10 + Math.floor(Math.random() * 89)), num, String(10 + Math.floor(Math.random() * 89))].sort(() => Math.random() - .5).map(n => `<span class="${n === num ? 'ok' : ''}">${n}</span>`).join('')}</div>
        </div>
      </div>
    </div>`);
    Teams.addBot(card, { ai: false });
    await Integration.call({ from: 'nexo', to: 'entra', method: 'POST', path: '/v1.0/users/{id}/authentication/push · number matching', status: 202, ms: 320,
      note: 'Notificação de MFA enviada ao **Microsoft Authenticator**', body: { method: 'microsoftAuthenticator', numberMatch: num } });
    await sleep(500);
    card.classList.add('is-push');
    Sound.play('tap');
    await sleep(2200);
    $('.pp-nums .ok', card).classList.add('is-tap');
    Sound.play('tap');
    await sleep(600);
    card.classList.add('is-ok');
    $('.mfa-wait', card).innerHTML = `${ic('check', 16)}<span>Identidade confirmada</span>`;
    await Integration.event({ from: 'entra', to: 'nexo', path: 'MFA aprovado · number matching', note: 'Identidade confirmada com **2º fator**' });
  },

  /** troca de senha guiada: MFA → página segura da Microsoft → sessões antigas encerradas */
  async reset() {
    if (S.stage !== 'guidance') return;
    S.stage = 'automating';
    const t0 = Date.now();
    Teams.addUser('Trocar senha agora');
    Teams.typing(true); await sleep(600); Teams.typing(false);
    await this.mfa();
    await sleep(400);
    await this.say('Pronto! Abri a <strong>página segura de troca de senha</strong> da sua conta corporativa. Defina a nova senha lá — ela não passa pelo chat. 🔒', { ms: 500 });
    const ok = await passwordModal();
    if (!ok) {
      S.stage = 'guidance';
      await this.say('Sem problema, não alterei nada. Quando quiser, toque em <strong>Trocar senha agora</strong> de novo ou siga os passos acima.');
      Teams.setSuggestions([{ label: 'Trocar senha agora', run: () => { S.stage = 'guidance'; this.reset(); } }, { label: 'Outro assunto', run: () => this.menu('Outro assunto') }]);
      return;
    }
    const number = `INC00${INC_SEQ++}`;
    const prog = h(`<div class="ac ac-prog">
      <div class="prog-h"><span class="snow-mark">now</span><b>Finalizando a troca de senha</b></div>
      <ol>
        <li data-s="0" class="is-active"><i class="spin"></i>Senha atualizada no Entra ID</li>
        <li data-s="1"><i></i>Encerrando sessões com a senha antiga</li>
        <li data-s="2"><i></i>Registrando o atendimento</li>
      </ol>
    </div>`);
    Teams.addBot(prog, { ai: false });
    const step = (i, done) => { const li = $(`[data-s="${i}"]`, prog); li.classList.toggle('is-done', done); li.classList.toggle('is-active', !done); $('i', li).outerHTML = done ? ic('check', 14) : '<i class="spin"></i>'; };
    await Integration.event({ from: 'entra', to: 'nexo', path: 'passwordChanged · SSPR', note: 'Senha alterada pelo usuário na página segura (a senha não passa pelo Atlas)' });
    step(0, true); step(1, false);
    await Integration.call({ from: 'snow', to: 'entra', method: 'POST', path: '/v1.0/users/{id}/revokeSignInSessions', status: 200, ms: 320, note: 'Sessões antigas encerradas em **3 dispositivos**' });
    step(1, true); step(2, false);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/incident', status: 201, ms: 260,
      note: `**${number}** registrado e resolvido automaticamente (para métricas)`, body: { short_description: 'Troca de senha guiada pelo Atlas', state: 'Resolvido', close_code: 'Resolvido por automação', contact_type: 'Microsoft Teams (Atlas)' } });
    step(2, true);
    await sleep(400);
    prog.closest('.msg').remove();
    const secs = Math.max(20, Math.round((Date.now() - t0) / 1000 * CONFIG.speed));
    const card = h(`<div class="ac ac-done">
      <div class="done-burst">${ic('key', 24)}</div>
      <h3>Senha trocada, ${esc(CONFIG.user.first)}!</h3>
      <p>Sua nova senha já vale em todos os sistemas. Desconectei os aparelhos que ainda usavam a senha antiga, para sua conta não bloquear.</p>
      <div class="done-tip">${ic('smartphone', 15)} <span>Lembre de atualizar a senha no app de e-mail do celular.</span></div>
      <div class="done-stats">
        <span>${ic('clock', 14)} Resolvido em ${secs} segundos</span>
        <span>${ic('zap', 14)} Sem chamado</span>
        <span>${ic('layers', 14)} ${number} registrado</span>
      </div>
      ${this.csatBlock()}
    </div>`);
    Teams.addBot(card, { ai: false });
    Sound.play('success');
    this.bindCsat(card, null);
    S.deflected++;
    fire('automated', { topic: S.topic, number, secs });
    S.stage = 'closed';
    Teams.setSuggestions([{ label: 'Tenho outra dúvida', run: () => this.another() }]);
  },

  async unlock() {
    if (S.stage !== 'guidance') return;
    S.stage = 'automating';
    const t0 = Date.now();
    $$('.tm-log[data-conv="nexo"] [data-a="act"]').forEach(b => b.classList.add('is-chosen'));
    Teams.addUser('Desbloquear agora');
    Teams.typing(true); await sleep(600); Teams.typing(false);

    // 1. MFA com number matching
    const num = String(10 + Math.floor(Math.random() * 89));
    const mfa = h(`<div class="ac ac-mfa">
      <div class="mfa-main">
        <div class="mfa-head">${ic('shield', 18)}<b>Confirme que é você</b></div>
        <p>Enviei uma notificação para o <strong>Microsoft Authenticator</strong> no seu celular. Toque no número abaixo para aprovar:</p>
        <div class="mfa-num">${num}</div>
        <div class="mfa-wait"><i class="spin"></i><span>Aguardando aprovação no celular…</span></div>
      </div>
      <div class="phone">
        <div class="phone-notch"></div>
        <div class="phone-time">${clock()}</div>
        <div class="phone-push">
          <div class="pp-app">${ic('shield', 12)} Authenticator · agora</div>
          <b>Aprovar entrada?</b>
          <small>${esc(CONFIG.company)} · ${esc(CONFIG.user.full)}</small>
          <div class="pp-nums">${[String(10 + Math.floor(Math.random() * 89)), num, String(10 + Math.floor(Math.random() * 89))].sort(() => Math.random() - .5).map(n => `<span class="${n === num ? 'ok' : ''}">${n}</span>`).join('')}</div>
        </div>
      </div>
    </div>`);
    Teams.addBot(mfa, { ai: false });
    await Integration.call({ from: 'nexo', to: 'entra', method: 'POST', path: '/v1.0/users/{id}/authentication/push · number matching', status: 202, ms: 320,
      note: 'Notificação de MFA enviada ao **Microsoft Authenticator**', body: { method: 'microsoftAuthenticator', numberMatch: num } });
    await sleep(500);
    mfa.classList.add('is-push');
    Sound.play('tap');
    await sleep(2200);
    $('.pp-nums .ok', mfa).classList.add('is-tap');
    Sound.play('tap');
    await sleep(600);
    mfa.classList.add('is-ok');
    $('.mfa-wait', mfa).innerHTML = `${ic('check', 16)}<span>Identidade confirmada</span>`;
    await Integration.event({ from: 'entra', to: 'nexo', path: 'MFA aprovado · number matching', note: 'Identidade confirmada com **2º fator**' });

    // 2. fluxo no ServiceNow + Entra ID
    const number = `INC00${INC_SEQ++}`;
    const prog = h(`<div class="ac ac-prog">
      <div class="prog-h"><span class="snow-mark">now</span><b>Executando “Desbloqueio de conta” no ServiceNow</b></div>
      <ol>
        <li data-s="0"><i class="spin"></i>Iniciando o fluxo automatizado</li>
        <li data-s="1"><i></i>Desbloqueando a conta no Entra ID</li>
        <li data-s="2"><i></i>Encerrando sessões com a senha antiga</li>
        <li data-s="3"><i></i>Registrando o atendimento</li>
      </ol>
    </div>`);
    Teams.addBot(prog, { ai: false });
    const step = (i, done) => {
      const li = $(`[data-s="${i}"]`, prog);
      li.classList.toggle('is-done', done); li.classList.toggle('is-active', !done);
      $('i', li).outerHTML = done ? ic('check', 14) : '<i class="spin"></i>';
    };
    step(0, false);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/sn_fd/flow/desbloqueio_conta/execute', status: 201, ms: 380,
      note: 'Flow Designer · execução **FLW0019427** iniciada', body: { inputs: { user: CONFIG.user.full, mfa_verified: true, channel: 'Microsoft Teams' } } });
    step(0, true); step(1, false);
    await Integration.call({ from: 'snow', to: 'entra', method: 'POST', path: '/v1.0/users/{id} · unlock (Integration Hub)', status: 204, ms: 420,
      note: 'Spoke do Entra ID: **conta desbloqueada**' });
    step(1, true); step(2, false);
    await Integration.call({ from: 'snow', to: 'entra', method: 'POST', path: '/v1.0/users/{id}/revokeSignInSessions', status: 200, ms: 300,
      note: '**2 dispositivos** com a senha antiga desconectados' });
    step(2, true); step(3, false);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/incident', status: 201, ms: 260,
      note: `**${number}** registrado e resolvido automaticamente (para métricas)`, body: { short_description: 'Conta bloqueada após troca de senha', state: 'Resolvido', close_code: 'Resolvido por automação', contact_type: 'Microsoft Teams (Atlas)' } });
    step(3, true);
    await sleep(400);
    prog.closest('.msg').remove();

    // 3. resultado
    const secs = Math.max(14, Math.round((Date.now() - t0) / 1000 * CONFIG.speed));
    const card = h(`<div class="ac ac-done">
      <div class="done-burst">${ic('lock', 24)}</div>
      <h3>Conta desbloqueada, ${esc(CONFIG.user.first)}!</h3>
      <p>Encontrei <strong>2 dispositivos</strong> que ainda tentavam entrar com a senha antiga — era isso que bloqueava sua conta. Já desconectei os dois.</p>
      <div class="done-tip">${ic('smartphone', 15)} <span>Para não bloquear de novo: atualize a senha no app de e-mail do celular.</span></div>
      <div class="done-stats">
        <span>${ic('clock', 14)} Resolvido em ${secs} segundos</span>
        <span>${ic('zap', 14)} Resolvido automaticamente</span>
        <span>${ic('layers', 14)} ${number} registrado</span>
      </div>
      ${this.csatBlock()}
    </div>`);
    Teams.addBot(card, { ai: false });
    Sound.play('success');
    this.bindCsat(card, null);
    S.deflected++;
    fire('automated', { topic: S.topic, number, secs });
    S.stage = 'closed';
    Teams.setSuggestions([{ label: 'Tenho outra dúvida', run: () => this.another() }]);
  },

  // ---------------------------------------------------------------- não resolveu → revisão do chamado
  async notResolved(fromButton) {
    if (S.stage !== 'guidance') return;
    S.stage = 'thinking';
    const topic = S.topic;
    if (fromButton) Teams.addUser(topic.followup);
    const lastCard = $$('.tm-log[data-conv="nexo"] .ac').pop();
    if (lastCard && !lastCard.classList.contains('is-locked')) this.lock(lastCard, 'no');

    const th = Teams.thinking(['Registrando o que você já tentou…', 'Verificando incidentes ativos no **ServiceNow**…', 'Sugerindo prioridade e equipe…']);
    await sleep(450);
    th.done(0, `**${topic.ticket.tried.length} tentativas** registradas`);
    th.active(1);
    const ok = await Integration.call({ from: 'nexo', to: 'snow', method: 'GET', path: `/api/now/table/incident?sysparm_query=active=true^cmdb_ci.name=${encodeURIComponent(topic.ticket.ci)}^major_incident_state=accepted`, status: 200, ms: 380,
      note: topic.major ? `Incidente em massa encontrado: **${topic.major.number}** · ${topic.major.count} relatos` : 'Nenhum incidente ativo para este item',
      body: topic.major ? { result: [{ number: topic.major.number, short_description: topic.major.title, child_incidents: topic.major.count, priority: '1 - Crítica' }] } : { result: [] } });
    th.done(1, topic.major ? `Encontrei um **incidente em andamento** relacionado` : 'Nenhum incidente em massa ativo');
    th.active(2);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/v1/ml/predict · incident_categorization', status: 200, ms: 300,
      note: `Predictive Intelligence: **${PRIORITY[topic.ticket.priority].label}** · ${topic.ticket.group} · 91%`,
      body: { category: topic.ticket.category, assignment_group: topic.ticket.group, priority: topic.ticket.priority, confidence: 0.91 } });
    th.done(2, 'Prioridade e equipe sugeridas');
    await sleep(300);
    th.collapse(topic.major ? `Verificou o ServiceNow · incidente ${topic.major.number} encontrado` : 'Verificou o ServiceNow · chamado preparado');

    Teams.typing(true); await sleep(700); Teams.typing(false);
    const card = this.reviewCard(topic);
    Teams.addBot(card, { feedback: false });
    if (topic.major) Sound.play('alert');
    S.stage = 'review';
  },

  reviewCard(topic) {
    const tk = topic.ticket, mj = topic.major;
    const impacts = ['Só eu', 'Minha equipe', 'Toda a empresa'];
    const others = ['JP', 'BT', 'CN', 'MF', 'AL'];
    const el = h(`<div class="ac ac-review">
      ${mj ? `<div class="ac-major">
        <span class="ac-major-ic">${ic('alert', 18)}</span>
        <div>
          <b>Você não está sozinho.</b>
          <p><strong>${S.majorCount} colegas</strong> relataram o mesmo problema nos últimos ${mj.since} minutos. A equipe já está trabalhando no incidente <strong>${mj.number}</strong>.</p>
          <div class="stack">${others.map(i => avatar(i, { size: 22 })).join('')}<span>+${S.majorCount - others.length}</span></div>
        </div>
      </div>` : ''}
      ${topic.gap ? `<div class="ac-gapnote">${ic('book', 16)}<div><b>Assunto novo para o Atlas</b><p>Vai para o Help Desk com tudo o que conversamos. A solução vira artigo na base e eu aprendo a resolver isso.</p></div></div>` : ''}
      <h3 class="ac-title">Vamos abrir seu chamado.</h3>
      <p class="ac-sub">Já preenchi tudo com base na conversa. Confira e ajuste se precisar — se quiser acrescentar algo, é só escrever aqui no chat.</p>
      <label class="ac-field"><span>Assunto</span><input name="short" value="${esc(tk.short)}"></label>
      <div class="ac-row2">
        <label class="ac-field"><span>Categoria</span><select name="category"><option>${esc(tk.category)}</option><option>Software</option><option>Hardware</option><option>Rede</option><option>Acessos</option></select></label>
        <label class="ac-field"><span>Item afetado</span><input name="ci" value="${esc(tk.ci)}"></label>
      </div>
      <div class="ac-field"><span>Quem está sendo afetado?</span>
        <div class="seg" role="radiogroup">${impacts.map((x, i) => `<button type="button" role="radio" aria-checked="${i === 0}" class="${i === 0 ? 'on' : ''}" data-i="${i}">${x}</button>`).join('')}</div>
      </div>
      <div class="ac-ai">
        <span class="ac-ai-ic">${ic('sparkle', 16)}</span>
        <div><small>Sugerido pela IA · Predictive Intelligence</small>
          <b><span class="prio ${PRIORITY[tk.priority].cls}" data-prio>${PRIORITY[tk.priority].label}</span> ${ic('chevR', 12)} ${esc(tk.group)}</b></div>
        <span class="ac-conf">91%</span>
      </div>
      <div class="ac-tried"><span>Tentativas já registradas</span>
        <ul>${[...tk.tried, ...(S.image?.sample && topic.vision ? [`Print do erro (${topic.vision.code})`] : S.image && !topic.gap ? ['Imagem do problema enviada no chat'] : [])].map(x => `<li>${ic('check', 13)} ${esc(x)}</li>`).join('')}</ul>
      </div>
      ${mj ? `<label class="tgl"><input type="checkbox" name="link" checked><i></i> Vincular ao incidente principal <b>${mj.number}</b></label>` : ''}
      <label class="tgl"><input type="checkbox" name="transcript" checked><i></i> Anexar o histórico desta conversa</label>
      <div class="ac-actions">
        <button class="btn" data-a="back">Voltar</button>
        <button class="btn primary" data-a="ok">Confirmar e abrir chamado</button>
      </div>
    </div>`);
    let prio = tk.priority;
    $$('.seg button', el).forEach(b => b.onclick = () => {
      $$('.seg button', el).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-checked', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-checked', 'true');
      prio = Math.max(1, tk.priority - +b.dataset.i);
      const p = $('[data-prio]', el); p.className = `prio ${PRIORITY[prio].cls}`; p.textContent = PRIORITY[prio].label;
      p.classList.add('bump'); setTimeout(() => p.classList.remove('bump'), 400);
    });
    $('[data-a="back"]', el).onclick = async () => {
      this.lock(el, 'back');
      $$('input,select', el).forEach(i => i.disabled = true);
      Teams.addUser('Agora não.');
      if (topic.gap) {
        S.stage = 'awaitProblem';
        await this.say('Sem problema, não abri nada. Se quiser me explicar de outro jeito ou falar de outro assunto, estou aqui.');
        Teams.setSuggestions(this.allSuggestions().slice(0, 5));
        return;
      }
      await this.say('Sem problema, não abri nada! Se quiser tentar outra coisa antes, me diga o que aconteceu ao seguir os passos.');
      S.stage = 'guidance'; S.nudges = 0;
      this.askResolved();
    };
    $('[data-a="ok"]', el).onclick = () => {
      const form = {
        short: $('[name="short"]', el).value, category: $('[name="category"]', el).value, ci: $('[name="ci"]', el).value,
        impact: impacts[+$('.seg .on', el).dataset.i], priority: prio,
        link: !!$('[name="link"]', el)?.checked, transcript: $('[name="transcript"]', el).checked,
      };
      this.lock(el, 'ok');
      $$('input,select', el).forEach(i => i.disabled = true);
      this.createTicket(form);
    };
    return el;
  },

  // ---------------------------------------------------------------- criação do chamado
  async createTicket(form) {
    S.stage = 'creating';
    const topic = S.topic, tk = topic.ticket;
    // um chamado anterior ainda aberto vai para o histórico; o novo passa a ser acompanhado aqui
    if (S.ticket) {
      const old = S.ticket;
      if (!PAST_TICKETS.some(p => p.number === old.number)) PAST_TICKETS.unshift({ number: old.number, short: old.short, state: old.state, date: 'Hoje', via: 'Teams', rating: old.rating || 0 });
      clearTimeout(this.timers.assign); clearTimeout(this.timers.comment); clearTimeout(this.timers.resolve);
    }
    this.techCommented = false; this.techChatOpened = false;
    S.ticketAwaitsUser = false; S.ticketNoteShown = false; S.userConfirmed = false;
    Teams.addUser('Pode abrir o chamado.');
    const number = `INC00${INC_SEQ++}`;
    const prog = h(`<div class="ac ac-prog">
      <div class="prog-h"><span class="snow-mark">now</span><b>Criando seu chamado no ServiceNow</b></div>
      <ol>
        <li data-s="0"><i class="spin"></i>Criando o incidente</li>
        <li data-s="1"><i></i>Anexando o histórico da conversa</li>
        ${S.image ? `<li data-s="4"><i></i>${S.image.sample ? 'Anexando o print do erro' : 'Anexando a imagem que você enviou'}</li>` : ''}
        ${form.link && topic.major ? `<li data-s="2"><i></i>Vinculando ao ${topic.major.number}</li>` : ''}
        <li data-s="3"><i></i>Encaminhando para ${esc(tk.group)}</li>
      </ol>
    </div>`);
    Teams.addBot(prog, { ai: false });
    const step = (i, done) => {
      const li = $(`[data-s="${i}"]`, prog); if (!li) return;
      li.classList.toggle('is-done', done); li.classList.toggle('is-active', !done);
      $('i', li).outerHTML = done ? ic('check', 14) : '<i class="spin"></i>';
    };

    step(0, false);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/incident', status: 201, ms: 520,
      note: `Incidente **${number}** criado · ${PRIORITY[form.priority].label}`,
      body: { caller_id: CONFIG.user.full, contact_type: 'Microsoft Teams (Atlas)', short_description: form.short, category: form.category, cmdb_ci: form.ci, impact: form.impact, urgency: tk.urgency, priority: form.priority, assignment_group: tk.group, u_attempts: tk.tried } });

    S.ticket = {
      number, sysId: '9d3f2c' + Math.random().toString(16).slice(2, 8), short: form.short, category: form.category, sub: tk.sub, ci: form.ci,
      group: tk.group, impact: form.impact, urgency: tk.urgency, priority: form.priority, tried: tk.tried,
      parent: form.link && topic.major ? topic.major.number : null,
      state: 'Novo', stateKey: 'new', assignee: null, openedAt: clock(), openedTs: Date.now(),
      slaDue: Date.now() + PRIORITY[form.priority].sla * 60000,
      timeline: [{ t: clock(), text: 'Chamado aberto pelo Atlas no Teams' }],
      transcript: this.transcript(), kb: topic.kbs[0] || null, closeNotes: topic.closeNotes,
      topicKey: topic.key, gap: !!topic.gap, topic, techMsg: topic.techMsg, userReply: topic.userReply,
    };
    fire('ticket', { type: 'created' });
    step(0, true);

    step(1, false);
    await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: `/api/now/attachment/file?table_name=incident&table_sys_id=${S.ticket.sysId}&file_name=conversa-teams.txt`, status: 201, ms: 300,
      note: `Histórico anexado · ${S.ticket.transcript.length} mensagens` });
    fire('ticket', { type: 'transcript' });
    step(1, true);

    if (S.image) {
      step(4, false);
      await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: `/api/now/attachment/file?table_name=incident&table_sys_id=${S.ticket.sysId}&file_name=${encodeURIComponent(S.image.name)}`, status: 201, ms: 280,
        note: S.image.sample && topic.vision ? `Print anexado · código **${topic.vision.code}** registrado no chamado` : 'Imagem enviada pelo usuário anexada ao chamado' });
      S.ticket.image = S.image;
      S.ticket.errorCode = S.image.sample && topic.vision ? topic.vision.code : null;
      fire('ticket', { type: 'image' });
      step(4, true);
    }

    if (S.ticket.parent) {
      step(2, false);
      await Integration.call({ from: 'nexo', to: 'snow', method: 'PATCH', path: `/api/now/table/incident/${S.ticket.sysId}`, status: 200, ms: 260,
        note: `Vinculado ao incidente principal **${S.ticket.parent}**`, body: { parent_incident: S.ticket.parent } });
      S.majorCount++;
      fire('major', S.majorCount);
      fire('ticket', { type: 'linked' });
      step(2, true);
    }
    step(3, false);
    await Integration.event({ from: 'snow', to: 'nexo', path: 'webhook · incident.inserted', note: `Regra de atribuição: **${tk.group}** · SLA ${PRIORITY[form.priority].sla >= 60 ? PRIORITY[form.priority].sla / 60 + 'h' : PRIORITY[form.priority].sla + 'min'} iniciado` });
    step(3, true);
    await sleep(400);
    prog.closest('.msg').remove();

    const card = this.ticketCard();
    Teams.addBot(card, { ai: false });
    Sound.play('success');
    Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/a:1x…/activities', status: 201, ms: 80, note: 'Card do chamado enviado (atualizável)' });
    S.stage = 'open';
    fire('ticket', { type: 'ready' });

    // técnico assume sozinho se ninguém estiver operando o ServiceNow
    this.later('assign', 9000, () => this.autoTech('assign'));
  },

  transcript() {
    const lines = [];
    $$('.tm-log[data-conv="nexo"] .msg').forEach(m => {
      if (m.classList.contains('msg-think') || m.classList.contains('msg-typing')) return;
      const who = m.classList.contains('me') ? CONFIG.user.full : 'Atlas';
      const txt = (m.querySelector('.msg-bubble, .ac-title, .msg-p')?.textContent || '').trim();
      if (txt) lines.push({ who, t: m.querySelector('.msg-meta span')?.textContent || clock(), text: txt });
    });
    return lines;
  },

  ticketCard() {
    const t = S.ticket;
    const el = h(`<div class="ac ac-ticket">
      <div class="tk-head"><span class="ok-ring">${ic('check', 20)}</span>
        <div><h3>Chamado aberto, ${esc(CONFIG.user.first)}!</h3><p>O suporte já recebeu todo o contexto. Você não vai precisar explicar de novo.</p></div></div>
      <div class="tk-box">
        <div class="tk-box-top">
          <div><small>Incidente</small><span class="tk-big">${t.number}</span></div>
          <span class="pill ${t.stateKey}" data-live="state">${t.state}</span>
        </div>
        <b class="tk-short">${esc(t.short)}</b>
        <div class="tk-grid">
          <div><small>Prioridade</small><span class="prio ${PRIORITY[t.priority].cls}">${PRIORITY[t.priority].label}</span></div>
          <div><small>Equipe</small><span>${esc(t.group)}</span></div>
          <div><small>Responsável</small><span data-live="assignee" class="muted">Aguardando atribuição…</span></div>
          <div><small>SLA de 1ª resposta</small><span class="sla-live"><svg viewBox="0 0 20 20" class="sla-ring"><circle cx="10" cy="10" r="8"/><circle cx="10" cy="10" r="8" class="sla-arc" data-sla-ring/></svg><span data-sla>${slaText(t)}</span></span></div>
        </div>
        ${t.parent ? `<div class="tk-linked">${ic('link', 14)} Vinculado ao <b>${t.parent}</b> · <span data-live="major">${S.majorCount}</span> pessoas afetadas</div>` : ''}
      </div>
      <p class="ac-note">${ic('bell', 14)} Vou te avisar aqui a cada atualização.</p>
      <div class="ac-actions">
        <button class="btn" data-a="tickets">${ic('list', 15)} Ver em Meus chamados</button>
        <button class="btn" data-a="snow">${ic('external', 15)} Abrir no ServiceNow</button>
      </div>
    </div>`);
    $('[data-a="tickets"]', el).onclick = () => Teams.setTab('tickets');
    $('[data-a="snow"]', el).onclick = () => App.setView('split');
    S.ticketCard = el;
    return el;
  },

  setTicket(patch, timelineText) {
    Object.assign(S.ticket, patch);
    if (timelineText) S.ticket.timeline.push({ t: clock(), text: timelineText });
    const c = S.ticketCard;
    if (c) {
      const st = $('[data-live="state"]', c); st.className = `pill ${S.ticket.stateKey}`; st.textContent = S.ticket.state;
      st.classList.add('bump'); setTimeout(() => st.classList.remove('bump'), 500);
      if (S.ticket.assignee) $('[data-live="assignee"]', c).outerHTML = `<span data-live="assignee" class="who">${avatar(CONFIG.tech.initials, { size: 20, presence: 'available' })} ${esc(S.ticket.assignee)}</span>`;
      if (S.ticket.stateKey === 'resolved' || S.ticket.stateKey === 'closed') {
        const s = $('[data-sla]', c); if (s) s.textContent = 'Cumprido ✓';
        c.classList.add('is-resolved');
      }
    }
    fire('ticket', { type: 'update', patch });
  },

  autoTech(what) {
    // só automatiza o técnico se o ServiceNow não estiver visível (ou se a apresentação automática estiver rodando, ela mesma conduz)
    if (S.auto) return;
    if (this.snowVisible()) { this.later(what, 5000, () => this.autoTech(what)); return; }
    if (what === 'assign') this.techAssign();
    if (what === 'comment') this.techComment(S.ticket.techMsg);
    if (what === 'resolve') this.techResolve();
  },

  // ---------------------------------------------------------------- lado do técnico (ServiceNow → Teams)
  async techAssign() {
    const t = S.ticket;
    if (!t || t.assignee) return;
    clearTimeout(this.timers.assign);
    this.setTicket({ assignee: CONFIG.tech.full, state: 'Em andamento', stateKey: 'progress' }, `**${CONFIG.tech.full}** assumiu o chamado`);
    if (S.stage === 'open') S.stage = 'inProgress';
    fire('snow-activity', { kind: 'system', text: `Atribuído a **${CONFIG.tech.full}** · Estado: Em andamento` });
    await Integration.event({ from: 'snow', to: 'nexo', path: 'webhook · incident.updated (assigned_to, state)', note: 'Business Rule → Outbound REST para o Atlas' });
    await Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/a:1x…/activities', status: 201, ms: 90, note: 'Mensagem **proativa** + notificação no feed de Atividade' });
    Teams.notify({ title: `${CONFIG.tech.first} assumiu seu chamado`, text: `${t.number} · Em andamento`, kind: 'tech', go: () => { App.setView('teams'); Teams.openConv('nexo'); } });
    const card = h(`<div class="ac ac-update">
      <div class="upd-h">${ic('bell', 14)} Atualização · ${t.number}</div>
      <div class="upd-row">
        ${avatar(CONFIG.tech.initials, { size: 40, presence: 'available' })}
        <div><b>${esc(CONFIG.tech.full)}</b> assumiu seu chamado<small>${esc(CONFIG.tech.role)} · ${esc(t.group)}</small></div>
        <span class="pill progress">Em andamento</span>
      </div>
      <div class="ac-actions"><button class="btn primary" data-a="chat">${ic('chat', 15)} Conversar com ${esc(CONFIG.tech.first)}</button></div>
    </div>`);
    $('[data-a="chat"]', card).onclick = () => this.openTechChat();
    Teams.addBot(card, { ai: false });
    this.later('comment', 7000, () => { if (!this.techCommented) this.autoTech('comment'); });
  },

  async techComment(text, manual = false) {
    const t = S.ticket;
    if (!t || (this.techCommented && !manual)) return;
    this.techCommented = true;
    clearTimeout(this.timers.comment);
    fire('snow-activity', { kind: 'comment', who: CONFIG.tech.full, text, visible: true });
    t.timeline.push({ t: clock(), text: `${CONFIG.tech.first} comentou: “${tr(text).slice(0, 60)}…”` });
    fire('ticket', { type: 'comment' });
    await Integration.event({ from: 'snow', to: 'nexo', path: 'webhook · incident.comments', note: 'Comentário adicional (visível ao cliente)' });
    await Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/a:1x…/activities', status: 201, ms: 80, note: 'Comentário entregue no chat do Atlas' });
    Teams.notify({ title: `${CONFIG.tech.first} comentou no ${t.number}`, text: tr(text).slice(0, 90) + '…', kind: 'tech', go: () => { App.setView('teams'); Teams.openConv('nexo'); } });
    const card = h(`<div class="ac ac-comment">
      <div class="upd-h">${ic('chat', 14)} ${esc(CONFIG.tech.first)} comentou no ${t.number}</div>
      <div class="cm-row">${avatar(CONFIG.tech.initials, { size: 32, presence: 'available' })}<blockquote>${esc(text)}</blockquote></div>
      <small class="cm-hint">${ic('link', 12)} Responda aqui mesmo — sua resposta vai direto para o chamado.</small>
    </div>`);
    Teams.addBot(card, { ai: false });
    S.ticketAwaitsUser = true;
    const reply = S.ticket.userReply || S.topic.userReply;
    Teams.setSuggestions([{ label: 'Funcionou!', run: () => Teams.typeAndSend(reply) }, { label: 'Ainda não funciona', run: () => Teams.typeAndSend('Testei de novo e ainda não funciona.') }], 'nexo');
  },

  async userComment(text, via) {
    const t = S.ticket;
    S.ticketAwaitsUser = false;
    await Integration.call({ from: 'nexo', to: 'snow', method: 'PATCH', path: `/api/now/table/incident/${t.sysId}`, status: 200, ms: 220,
      note: `Resposta de ${CONFIG.user.first} adicionada ao ${t.number}`, body: { comments: text, u_source: via === 'lucas' ? 'Teams chat' : 'Atlas' } });
    fire('snow-activity', { kind: 'comment', who: CONFIG.user.full, text, visible: true, via: 'Teams' });
    if (via === 'nexo') {
      const el = h(`<div class="sys-line">${ic('check', 12)} Enviado para o chamado ${t.number} · ${esc(CONFIG.tech.first)} vê no ServiceNow</div>`);
      Teams.log('nexo').appendChild(el); Teams.scrollBottom();
    }
    if (POSITIVE.test(text) && !NEGATIVE.test(text)) {
      S.userConfirmed = true;
      fire('snow-activity', { kind: 'ai', text: 'Usuário confirmou que o problema foi resolvido. Sugestão: **resolver o chamado**.' });
      this.later('resolve', 5000, () => this.autoTech('resolve'));
    }
  },

  async openTechChat() {
    const t = S.ticket;
    App.setView(S.view === 'snow' ? 'split' : S.view);
    Teams.updateChat('lucas', { hidden: false, sub: t ? `Sobre o ${t.number}` : '' });
    Teams.openConv('lucas');
    if (this.techChatOpened) return;
    this.techChatOpened = true;
    Teams.divider('Hoje', 'lucas');
    Teams.log('lucas').appendChild(h(`<div class="sys-line center">${ic('link', 12)} Chat iniciado a partir do chamado <b>${t.number}</b> · as mensagens ficam registradas no chamado</div>`));
    Integration.event({ from: 'nexo', to: 'snow', path: `chat Teams vinculado ao ${t.number}`, note: 'Transcrição do chat será sincronizada no registro' });
    fire('snow-activity', { kind: 'system', text: `${CONFIG.user.full} iniciou um chat no **Microsoft Teams** com ${CONFIG.tech.full}` });
    await sleep(900);
    Teams.typing(true, 'lucas', CONFIG.tech.first); await sleep(1500); Teams.typing(false, 'lucas');
    const msg = this.techCommented ? `Oi, ${CONFIG.user.first}! Estou por aqui. Conseguiu testar?` : S.ticket.techMsg;
    this.techCommented = true;
    clearTimeout(this.timers.comment);
    Teams.addBot(`<p class="msg-p">${esc(msg)}</p>`, { conv: 'lucas', sender: CONFIG.tech.full, senderAv: avatar(CONFIG.tech.initials, { size: 32, presence: 'available' }) });
    fire('snow-activity', { kind: 'chat', who: CONFIG.tech.full, text: msg });
    Teams.setSuggestions([{ label: 'Funcionou!', run: () => Teams.typeAndSend(S.ticket.userReply) }]);
  },

  async onLucasText(text) {
    Teams.addUser(text, 'lucas');
    fire('snow-activity', { kind: 'chat', who: CONFIG.user.full, text });
    Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: `/api/now/table/sys_journal_field · ${S.ticket?.number}`, status: 201, ms: 140, note: 'Mensagem do chat Teams sincronizada no chamado' });
    if (POSITIVE.test(text) && !NEGATIVE.test(text) && S.ticket && S.ticket.stateKey !== 'resolved') {
      S.userConfirmed = true;
      await sleep(900);
      Teams.typing(true, 'lucas', CONFIG.tech.first); await sleep(1400); Teams.typing(false, 'lucas');
      const reply = 'Perfeito! Vou encerrar o chamado então. Qualquer coisa, é só chamar 👍';
      Teams.addBot(`<p class="msg-p">${esc(reply)}</p>`, { conv: 'lucas', sender: CONFIG.tech.full, senderAv: avatar(CONFIG.tech.initials, { size: 32, presence: 'available' }) });
      fire('snow-activity', { kind: 'chat', who: CONFIG.tech.full, text: reply });
      if (!S.auto) this.later('resolve', 2500, () => { if (!this.snowVisible()) this.techResolve(); else fire('snow-activity', { kind: 'ai', text: 'Usuário confirmou a solução no chat. Sugestão: **resolver o chamado**.' }); });
    }
  },

  async techResolve() {
    const t = S.ticket;
    if (!t || t.stateKey === 'resolved' || t.stateKey === 'closed') return;
    clearTimeout(this.timers.resolve);
    if (!t.assignee) this.setTicket({ assignee: CONFIG.tech.full });
    this.setTicket({ state: 'Resolvido', stateKey: 'resolved', resolvedAt: clock() }, `Resolvido por **${CONFIG.tech.full}**`);
    S.ticketAwaitsUser = false;
    if (['open', 'inProgress', 'closed', 'awaitProblem'].includes(S.stage)) { S.stage = 'resolved'; S.topic = t.topic; }
    fire('snow-activity', { kind: 'system', text: `Estado alterado para **Resolvido** · Código: Solução aplicada` });
    await Integration.event({ from: 'snow', to: 'nexo', path: 'webhook · incident.resolved', note: 'Pesquisa de satisfação **ASMT0019324** gerada' });
    await Integration.call({ from: 'nexo', to: 'teams', method: 'POST', path: '/v3/conversations/a:1x…/activities', status: 201, ms: 90, note: 'Resolução + pesquisa de satisfação no chat' });
    Teams.notify({ title: 'Seu chamado foi resolvido', text: `${t.number} · Conte como foi o atendimento`, go: () => { App.setView('teams'); Teams.openConv('nexo'); } });
    const mins = Math.max(1, Math.round((Date.now() - t.openedTs) / 60000));
    const card = h(`<div class="ac ac-resolved">
      <div class="tk-head"><span class="ok-ring">${ic('check', 20)}</span>
        <div><h3>Chamado resolvido</h3><p>${t.number} · ${esc(t.short)}</p></div></div>
      <div class="res-box">
        <small>O que foi feito</small>
        <p>${esc(t.closeNotes)}</p>
        <div class="res-meta">
          <span>${avatar(CONFIG.tech.initials, { size: 20 })} ${esc(CONFIG.tech.full)}</span>
          <span>${ic('clock', 13)} Resolvido em ${mins} min</span>
          <span>${ic('check', 13)} SLA cumprido</span>
        </div>
        ${t.parent ? `<div class="res-major">${ic('team', 14)} Os outros ${S.majorCount - 1} colegas afetados também foram avisados automaticamente.</div>` : ''}
        ${t.gap ? `<div class="res-learn">${ic('book', 14)} <span><b>O Atlas aprendeu algo novo.</b> A solução virou o rascunho <b>KB0012904</b>; depois da revisão do Help Desk, eu resolvo esse problema sozinho para todo mundo.</span></div>` : ''}
      </div>
      ${this.csatBlock()}
      <div class="ac-actions"><button class="btn sm" data-a="reopen">Ainda não resolveu</button></div>
    </div>`);
    $('[data-a="reopen"]', card).onclick = () => this.reopen();
    if (Teams.conv !== 'nexo') { Teams.updateChat('nexo', { unread: true }); }
    Teams.addBot(card, { ai: false });
    Sound.play('success');
    this.bindCsat(card, t);
    fire('resolved', t);
    Teams.setSuggestions([]);
  },

  async reopen() {
    const t = S.ticket;
    if (!t) return;
    this.setTicket({ state: 'Em andamento', stateKey: 'progress', resolvedAt: null }, 'Reaberto pelo usuário');
    S.stage = 'inProgress';
    fire('snow-activity', { kind: 'system', text: 'Chamado **reaberto** pelo usuário via Teams' });
    Integration.call({ from: 'nexo', to: 'snow', method: 'PATCH', path: `/api/now/table/incident/${t.sysId}`, status: 200, ms: 200, note: `${t.number} reaberto`, body: { state: 2, comments: 'Usuário informou que o problema persiste.' } });
    Teams.typing(true); await sleep(600); Teams.typing(false);
    Teams.addBot(`<p class="msg-p">Reabri o <strong>${t.number}</strong> e avisei o ${esc(CONFIG.tech.first)}. Ele volta a falar com você por aqui.</p>`, { ai: false });
  },

  // ---------------------------------------------------------------- satisfação
  csatBlock() {
    const faces = ['Muito ruim', 'Ruim', 'Ok', 'Bom', 'Excelente'];
    return `<div class="csat"><b>Como foi seu atendimento?</b>
      <div class="csat-row">${faces.map((f, i) => `<button type="button" class="csat-b" data-v="${i + 1}" title="${f}">${ic('star', 22)}</button>`).join('')}</div>
      <small class="csat-l">Toque para avaliar</small></div>`;
  },

  bindCsat(card, ticket) {
    const btns = $$('.csat-b', card);
    const labels = ['Muito ruim', 'Ruim', 'Ok', 'Bom', 'Excelente'];
    btns.forEach(b => {
      b.onmouseenter = () => btns.forEach(x => x.classList.toggle('hover', +x.dataset.v <= +b.dataset.v));
      b.onmouseleave = () => btns.forEach(x => x.classList.remove('hover'));
      b.onclick = async () => {
        const v = +b.dataset.v;
        btns.forEach(x => { x.classList.toggle('on', +x.dataset.v <= v); x.disabled = true; });
        $('.csat-l', card).textContent = `${labels[v - 1]} · obrigado!`;
        card.querySelector('.csat').classList.add('is-done');
        await Integration.call({ from: 'nexo', to: 'snow', method: 'POST', path: '/api/now/table/asmt_metric_result', status: 201, ms: 170,
          note: `Pesquisa respondida: **${v}/5**${ticket ? ` · ${ticket.number}` : ''}`, body: { instance: 'ASMT0019324', metric: 'Satisfação geral', value: v } });
        fire('csat', v);
        if (ticket) {
          this.setTicket({ state: 'Encerrado', stateKey: 'closed', rating: v }, `Avaliado com ${v}/5 e encerrado`);
          fire('snow-activity', { kind: 'system', text: `Pesquisa de satisfação respondida: **${v}/5** · Estado: Encerrado` });
          PAST_TICKETS.unshift({ number: ticket.number, short: ticket.short, state: 'Resolvido', date: 'Hoje', via: 'Teams', rating: v });
        }
        if (!['guidance', 'review', 'unknown', 'clarify', ...BUSY].includes(S.stage)) S.stage = 'closed';
        Teams.typing(true); await sleep(700); Teams.typing(false);
        Teams.addBot(`<p class="msg-p">Obrigado pela avaliação, ${esc(CONFIG.user.first)}! Estou por aqui se precisar de mais alguma coisa. 💜</p>`, { ai: false });
        Teams.setSuggestions([{ label: 'Tenho outra dúvida', run: () => this.another() }]);
      };
    });
  },
};

// ---------------------------------------------------------------- pré-visualização de artigo KB
function kbModal(kb, topic) {
  Integration.call({ from: 'nexo', to: 'snow', method: 'GET', path: `/api/sn_km_api/knowledge/articles/${kb.id}`, status: 200, ms: 180, note: `Artigo ${kb.id} aberto pelo usuário` });
  const m = h(`<div class="modal-bg"><div class="modal" role="dialog" aria-label="${esc(kb.title)}">
    <header><div class="kb-crumb"><span class="snow-mark">now</span> Base de conhecimento · TI · Autoatendimento</div><button class="icon-btn sm">${ic('x', 18)}</button></header>
    <div class="kb-body">
      <small class="kb-id">${kb.id} · Atualizado há 12 dias · ${kb.views} visualizações</small>
      <h2>${esc(kb.title)}</h2>
      <div class="kb-help">${ic('thumbUp', 14)} ${kb.helpful}% das pessoas acharam útil</div>
      <h4>Sintomas</h4>
      <p>Situação descrita em chamados recorrentes de ${esc(topic.label.toLowerCase())}. Siga os passos abaixo antes de abrir um chamado.</p>
      <h4>Resolução</h4>
      <ol>${topic.steps.map(s => `<li><b>${esc(s.t)}.</b> ${md(s.d)}</li>`).join('')}</ol>
      <h4>Ainda com problema?</h4>
      <p>Fale com o Atlas no Microsoft Teams — ele abre o chamado com estas tentativas já registradas.</p>
    </div>
  </div></div>`);
  document.body.appendChild(m);
  const close = () => m.remove();
  m.onclick = e => { if (e.target === m) close(); };
  $('header .icon-btn', m).onclick = close;
}

// ---------------------------------------------------------------- página segura de troca de senha (simulada)
function passwordModal() {
  return new Promise(resolve => {
    const reqs = [
      ['len', 'Pelo menos 12 caracteres', v => v.length >= 12],
      ['up', 'Uma letra maiúscula', v => /[A-Z]/.test(v)],
      ['num', 'Um número', v => /\d/.test(v)],
      ['sym', 'Um símbolo (ex.: ! @ #)', v => /[^A-Za-z0-9]/.test(v)],
    ];
    const m = h(`<div class="modal-bg"><div class="modal pw-modal" role="dialog" aria-label="Alterar senha">
      <header><div class="kb-crumb">${ic('lock', 14)} login.${esc(CONFIG.company.toLowerCase())}.demo · Página segura</div><button class="icon-btn sm" data-x>${ic('x', 18)}</button></header>
      <div class="pw-body">
        <div class="pw-who">${avatar(CONFIG.user.initials, { size: 40, color: '#5b5fc7' })}<div><b>${esc(CONFIG.user.full)}</b><small>${esc(CONFIG.user.first.toLowerCase())}@${esc(CONFIG.company.toLowerCase())}.demo</small></div></div>
        <h2>Alterar senha</h2>
        <p class="pw-sub">${ic('shield', 13)} Identidade confirmada pelo Authenticator. Esta página é da sua conta corporativa — o Atlas não vê a senha.</p>
        <label class="pw-f"><span>Nova senha</span><input type="password" name="p1" autocomplete="new-password"></label>
        <div class="pw-meter"><i></i></div>
        <ul class="pw-reqs">${reqs.map(([k, t]) => `<li data-r="${k}">${ic('check', 12)} ${t}</li>`).join('')}</ul>
        <label class="pw-f"><span>Confirmar nova senha</span><input type="password" name="p2" autocomplete="new-password"></label>
        <small class="pw-match" hidden>As senhas não conferem</small>
        <button class="pw-gen" type="button">${ic('sparkle', 13)} Sugerir uma senha forte</button>
        <div class="pw-actions"><button class="btn" data-x>Cancelar</button><button class="btn primary" data-save disabled>Alterar senha</button></div>
      </div>
    </div></div>`);
    document.body.appendChild(m);
    const p1 = $('[name="p1"]', m), p2 = $('[name="p2"]', m), save = $('[data-save]', m);
    const check = () => {
      const v = p1.value; let n = 0;
      reqs.forEach(([k, , fn]) => { const ok = fn(v); n += ok; $(`[data-r="${k}"]`, m).classList.toggle('ok', ok); });
      const meter = $('.pw-meter i', m); meter.style.width = `${n * 25}%`; meter.dataset.lv = n;
      const match = p2.value && p2.value === v;
      $('.pw-match', m).hidden = !p2.value || match;
      save.disabled = !(n === 4 && match);
    };
    p1.oninput = p2.oninput = check;
    $('.pw-gen', m).onclick = () => {
      const words = ['Atlas', 'Nuvem', 'Ponte', 'Farol', 'Rio', 'Monte'];
      const pw = `${words[Math.floor(Math.random() * words.length)]}-${words[Math.floor(Math.random() * words.length)].toLowerCase()}${10 + Math.floor(Math.random() * 89)}!`;
      p1.type = p2.type = 'text'; p1.value = p2.value = pw; check();
      setTimeout(() => { p1.type = p2.type = 'password'; }, 1600);
    };
    const done = ok => { m.remove(); resolve(ok); };
    $$('[data-x]', m).forEach(b => b.onclick = () => done(false));
    save.onclick = () => { save.disabled = true; save.innerHTML = '<i class="spin"></i> Salvando…'; setTimeout(() => done(true), 900); };
    setTimeout(() => p1.focus(), 50);
  });
}

// relógio de SLA
setInterval(() => {
  const t = S.ticket;
  if (!t || t.stateKey === 'resolved' || t.stateKey === 'closed') return;
  const txt = slaText(t);
  const total = PRIORITY[t.priority].sla * 60000;
  const frac = Math.max(0, Math.min(1, (t.slaDue - Date.now()) / total));
  $$('[data-sla]').forEach(e => e.textContent = txt);
  $$('[data-sla-ring]').forEach(c => { const L = 2 * Math.PI * 8; c.style.strokeDasharray = L; c.style.strokeDashoffset = L * (1 - frac); });
}, 1000);

on('major', n => $$('[data-live="major"]').forEach(e => e.textContent = n));
