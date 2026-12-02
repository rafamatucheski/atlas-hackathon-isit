/* =========================================================
   Chats com pessoas do projeto (grupo, chefe, sponsors) e memes
   ========================================================= */

const PEOPLE = {
  MS: { name: 'Mauricio Sguario', role: 'Gestor · seu líder', presence: 'available', color: '#0f6cbd' },
  KI: { name: 'Kessila Isabele', role: 'Equipe Hackathon IS IT', presence: 'available', color: '#c4314b' },
  JL: { name: 'Juliana de Lima', role: 'Equipe Hackathon IS IT', presence: 'busy', color: '#8764b8' },
  ER: { name: 'Erik Rosa', role: 'Equipe Hackathon IS IT', presence: 'available', color: '#038387' },
  FB: { name: 'Felipe Barraza', role: 'Equipe Hackathon IS IT', presence: 'away', color: '#ca5010' },
  RG: { name: 'Rocio Garcia', role: 'Equipe Hackathon IS IT', presence: 'available', color: '#e3008c' },
  RS: { name: 'Ruben dos Santos', role: 'Equipe Hackathon IS IT', presence: 'busy', color: '#498205' },
  MA: { name: 'Mathias Arrue', role: 'Sponsor do projeto', presence: 'available', color: '#986f0b' },
  DD: { name: 'Daniel Descalzo', role: 'Sponsor do projeto', presence: 'away', color: '#4f6bed' },
};
const GROUP_MEMBERS = ['KI', 'JL', 'ER', 'FB', 'RG', 'RS'];
const firstName = id => PEOPLE[id].name.split(' ')[0];

const grpAv = (s = 32) => `<span class="av av-grp" style="--s:${s}px">🏆</span>`;
const personAv = (id, s = 32, presence = true) => avatar(id, { size: s, color: PEOPLE[id].color, presence: presence ? PEOPLE[id].presence : undefined });

// ---------- conversas iniciais ----------
const SOCIAL = {
  grp: {
    group: true,
    msgs: [
      { day: 'Ontem' },
      { who: 'KI', t: '18:02', text: 'Gente, nome do bot definido? Votação aberta 🗳️' },
      { who: 'ER', t: '18:04', text: 'ATLAS. Segura o suporte inteiro nas costas 💪🌍', reacts: [['🔥', 5], ['💯', 2]] },
      { who: 'FB', t: '18:06', meme: { type: 'nobody', lines: ['Ninguém:', 'Absolutamente ninguém:', 'O time às 23h:'], punch: '“só mais um ajustezinho no CSS”' } },
      { who: 'RG', t: '18:07', text: 'kkkkkkk real demais 😂', reacts: [['😂', 4]] },
      { day: 'Hoje' },
      { who: 'JL', t: '08:12', text: 'Bom dia, time! Quem trouxe café? ☕' },
      { who: 'RS', t: '08:13', sticker: { emoji: '☕☕☕', text: 'combustível oficial do hackathon' } },
      { who: 'RS', t: '08:14', meme: { type: 'expect', a: ['✨', 'Demo rodando liso na frente dos sponsors'], b: ['🫠', '“Na minha máquina funcionava…”'] } },
      { who: 'me', t: '08:20', text: 'Relaxa, agora tem até apresentação automática 😎 é só apertar A', reacts: [['😂', 3], ['🙌', 4]] },
      { who: 'FB', t: '08:21', meme: { type: 'status', rows: [['Bug', '❌'], ['Feature não documentada', '✅']] } },
      { who: 'KI', t: '08:22', text: 'Ensaio às 14h? O Mauricio vai assistir 👀' },
      { who: 'ER', t: '08:25', text: 'Testei o desbloqueio automático agora. Ficou ABSURDO 🤯', reacts: [['🤯', 3], ['🚀', 2]] },
    ],
    replies: ['😂😂😂', 'Bora! 🚀', 'Concordo 100%', 'kkkkkkk', 'Atlas presidente 🗳️', 'Isso aí, time! 💜', 'Já é! 🔥', 'Anotado ✍️'],
  },
  MS: {
    msgs: [
      { day: 'Ontem' },
      { who: 'MS', t: '17:40', text: `${CONFIG.user.first}, como está o projeto do hackathon?` },
      { who: 'me', t: '17:42', text: 'Quase pronto! O Atlas já resolve dentro do Teams e abre o chamado no ServiceNow com tudo preenchido.' },
      { who: 'MS', t: '17:45', text: 'Excelente. Os sponsors vão gostar de ver a parte dos incidentes em massa.' },
      { day: 'Hoje' },
      { who: 'MS', t: '08:30', text: 'Boa sorte hoje, time! Estou na torcida 🍀', reacts: [['💜', 1]] },
    ],
    replies: ['Perfeito, obrigado pela atualização! 👏', 'Show! Me mostra no ensaio das 14h.', 'Ótimo trabalho, segue assim.'],
  },
  MA: {
    msgs: [
      { day: 'Ontem' },
      { who: 'MA', t: '16:10', text: `${CONFIG.user.first}, só pra contextualizar a dor: semana passada foram 40 chamados de Outlook em uma manhã 😩` },
      { who: 'MA', t: '16:11', text: 'E metade sem informação nenhuma. O analista precisa ligar pra cada um.' },
      { who: 'me', t: '16:20', text: 'É exatamente isso que o Atlas resolve: o chamado já chega com print, tentativas e histórico da conversa.' },
      { who: 'MA', t: '16:24', text: 'Se reduzir a triagem pela metade já é vitória. Quero ver amanhã! 👀' },
    ],
    replies: ['Ótimo, conto com vocês!', 'Isso resolve uma dor enorme do time.', 'Me manda o resumo depois da apresentação 🙏'],
  },
  DD: {
    msgs: [
      { day: 'Ontem' },
      { who: 'DD', t: '15:02', text: 'Minha maior dor: o usuário não sabe que já existe um incidente em massa e abre mais um chamado.' },
      { who: 'DD', t: '15:03', text: 'A gente passa o dia vinculando duplicados na mão 🫠' },
      { who: 'me', t: '15:15', text: 'O Atlas detecta sozinho, vincula ao incidente principal e avisa o usuário que já estamos trabalhando nisso.' },
      { who: 'DD', t: '15:18', text: 'Isso muda o jogo. 🚀', reacts: [['🚀', 1]] },
    ],
    replies: ['Perfeito!', 'Quero ver isso funcionando ao vivo.', 'Excelente, parabéns ao time.'],
  },
  KI: { msgs: [{ day: 'Hoje' }, { who: 'KI', t: '07:58', text: 'Montei os slides do pitch, dá uma olhada? 📊' }, { who: 'me', t: '08:01', text: 'Vou ver agora!' }, { who: 'KI', t: '08:02', text: 'Coloquei o Antes/Depois logo no começo 😉' }], replies: ['Fechou! 💜', 'Combinado 😉'] },
  JL: { msgs: [{ day: 'Hoje' }, { who: 'JL', t: '08:40', text: 'Revisei todos os textos do Atlas, tá tudo certinho ✅' }, { who: 'JL', t: '08:40', sticker: { emoji: '✍️✅', text: 'revisão aprovada' } }], replies: ['Disponha! ✨', 'Qualquer coisa me chama'] },
  ER: { msgs: [{ day: 'Hoje' }, { who: 'ER', t: '09:05', text: 'Testa o modo escuro no projetor, fica lindo 🌙' }, { who: 'ER', t: '09:05', text: 'Tecla D 😎' }], replies: ['Boa! 🔥', 'Tamo junto 🤝'] },
  FB: { msgs: [{ day: 'Hoje' }, { who: 'FB', t: '09:12', text: 'Achei um bug grave no Atlas' }, { who: 'FB', t: '09:12', text: 'ele é bom demais 😂' }], replies: ['kkkkkk', 'Bora pra cima! 🚀'] },
  RG: { msgs: [{ day: 'Hoje' }, { who: 'RG', t: '09:20', text: 'Trouxe brigadeiro pro ensaio 🍫🍫', reacts: [['😍', 1]] }], replies: ['Tem pra todo mundo 😄', '🍫💜'] },
  RS: { msgs: [{ day: 'Hoje' }, { who: 'RS', t: '09:31', text: 'Gravei o vídeo de backup da demo, tá no OneDrive 🎬' }, { who: 'RS', t: '09:31', text: 'Se o projetor travar, a gente tá coberto 😅' }], replies: ['Fechado! 👍', 'Tamo coberto 😎'] },
};

const Social = {
  ids: ['grp', 'MS', ...GROUP_MEMBERS, 'MA', 'DD'],

  chatEntries() {
    const last = id => {
      const m = SOCIAL[id].msgs.filter(x => x.who).pop();
      const prefix = m.who === 'me' ? L3({ pt: 'Você: ', en: 'You: ', es: 'Tú: ' }) : (SOCIAL[id].group ? firstName(m.who) + ': ' : '');
      return prefix + (m.text ? tr(m.text) : (m.meme ? '📷 meme' : m.sticker ? m.sticker.emoji : ''));
    };
    return [
      { id: 'grp', name: 'Melhor Grupo Hackathon IS IT', sub: last('grp'), social: true, groupChat: true, group: 'fav', unread: true },
      { id: 'MS', name: PEOPLE.MS.name, sub: last('MS'), social: true, initials: 'MS', presence: PEOPLE.MS.presence, color: PEOPLE.MS.color, group: 'fav' },
      { id: 'MA', name: PEOPLE.MA.name, sub: last('MA'), social: true, initials: 'MA', presence: PEOPLE.MA.presence, color: PEOPLE.MA.color, group: 'spon' },
      { id: 'DD', name: PEOPLE.DD.name, sub: last('DD'), social: true, initials: 'DD', presence: PEOPLE.DD.presence, color: PEOPLE.DD.color, group: 'spon' },
      ...GROUP_MEMBERS.map(id => ({ id, name: PEOPLE[id].name, sub: last(id), social: true, initials: id, presence: PEOPLE[id].presence, color: PEOPLE[id].color, group: 'rec' })),
    ];
  },

  isSocial(id) { return !!SOCIAL[id]; },

  seed(id, log) {
    const isGroup = !!SOCIAL[id].group;
    SOCIAL[id].msgs.forEach(m => {
      if (m.day) { log.appendChild(h(`<div class="tm-divider"><span>${m.day}</span></div>`)); return; }
      log.appendChild(this.msgEl(m, isGroup, false));
    });
  },

  content(m) {
    if (m.text) return `<p class="msg-p">${esc(m.text)}</p>`;
    if (m.sticker) return `<div class="sticker"><span>${m.sticker.emoji}</span><small>${esc(m.sticker.text)}</small></div>`;
    const mm = m.meme;
    if (mm.type === 'nobody') return `<div class="meme meme-nobody">${mm.lines.map(l => `<p>${esc(l)}</p>`).join('')}<b>${esc(mm.punch)}</b><span class="meme-wm">memes do time</span></div>`;
    if (mm.type === 'expect') return `<div class="meme meme-expect">
      <div><small>Expectativa</small><span>${mm.a[0]}</span><b>${esc(mm.a[1])}</b></div>
      <div><small>Realidade</small><span>${mm.b[0]}</span><b>${esc(mm.b[1])}</b></div></div>`;
    if (mm.type === 'status') return `<div class="meme meme-status">${mm.rows.map(r => `<div><b>${esc(r[0])}</b><span>${r[1]}</span></div>`).join('')}</div>`;
    return '';
  },

  msgEl(m, isGroup, animate = true) {
    const reacts = m.reacts ? `<div class="reacts">${m.reacts.map(r => `<span>${r[0]} ${r[1]}</span>`).join('')}</div>` : '';
    if (m.who === 'me') {
      return h(`<div class="msg me${animate ? ' is-in' : ''}">
        <div class="msg-meta"><span>${m.t}</span></div>
        <div class="msg-bubble">${esc(m.text)}</div>${reacts}
      </div>`);
    }
    return h(`<div class="msg bot${animate ? ' is-in' : ''}">
      <div class="msg-av">${personAv(m.who)}</div>
      <div class="msg-body">
        <div class="msg-meta">${isGroup ? `<b>${esc(PEOPLE[m.who].name)}</b>` : `<b>${esc(firstName(m.who))}</b>`}<span>${m.t}</span></div>
        <div class="msg-content">${this.content(m)}</div>${reacts}
      </div>
    </div>`);
  },

  async onText(id, text) {
    Teams.addUser(text, id);
    const conf = SOCIAL[id];
    const who = conf.group ? GROUP_MEMBERS[Math.floor(Math.random() * GROUP_MEMBERS.length)] : id;
    const reply = conf.replies[Math.floor(Math.random() * conf.replies.length)];
    await sleep(900);
    const log = Teams.log(id);
    const typing = h(`<div class="msg bot msg-typing"><div class="msg-av">${personAv(who)}</div><div class="msg-body"><div class="typing-bubble"><i></i><i></i><i></i></div><div class="typing-l">${esc(firstName(who))} está digitando…</div></div></div>`);
    log.appendChild(typing); Teams.scrollBottom();
    await sleep(1300 + Math.random() * 900);
    typing.remove();
    log.appendChild(this.msgEl({ who, t: clock(), text: reply }, conf.group));
    Sound.play('receive');
    Teams.scrollBottom();
    Teams.updateChat(id, { sub: (conf.group ? firstName(who) + ': ' : '') + reply });
  },

  head(id) {
    if (SOCIAL[id].group) {
      return `
        <div class="tm-head-id">${grpAv(36)}
          <div><h1>Melhor Grupo Hackathon IS IT</h1><small class="stack-sm">${['me', ...GROUP_MEMBERS].slice(0, 5).map(x => x === 'me' ? avatar(CONFIG.user.initials, { size: 18, color: '#5b5fc7' }) : personAv(x, 18, false)).join('')}<span>${GROUP_MEMBERS.length + 1} participantes</span></small></div></div>
        <nav class="tm-tabs"><button class="on" tabindex="-1">Chat</button><button tabindex="-1">Arquivos</button><button tabindex="-1">Fotos</button></nav>
        <div class="tm-head-r"><button class="btn sm" tabindex="-1" data-call="grp" data-video="1">${ic('video', 15)} Reunir agora</button><button class="icon-btn" tabindex="-1" title="Adicionar pessoas">${ic('userPlus', 18)}</button></div>`;
    }
    const p = PEOPLE[id];
    const pres = { available: 'Disponível', busy: 'Ocupado(a)', away: 'Ausente' }[p.presence];
    return `
      <div class="tm-head-id">${personAv(id, 36)}
        <div><h1>${esc(p.name)}</h1><small>${esc(p.role)} · ${esc(pres)}</small></div></div>
      <nav class="tm-tabs"><button class="on" tabindex="-1">Chat</button><button tabindex="-1">Arquivos</button><button tabindex="-1">Fotos</button></nav>
      <div class="tm-head-r"><button class="icon-btn" tabindex="-1" title="Chamada de vídeo" data-call="${id}" data-video="1">${ic('video', 19)}</button><button class="icon-btn" tabindex="-1" title="Chamada de áudio" data-call="${id}">${ic('phone', 18)}</button></div>`;
  },

  placeholder(id) { return SOCIAL[id].group ? 'Escreva uma mensagem para o grupo…' : `Escreva uma mensagem para ${firstName(id)}…`; },

  feedSeed() {
    return [
      { av: personAv('KI', 32, false), t: 'Kessila Isabele', d: 'reagiu com 😂 à sua mensagem em Melhor Grupo Hackathon IS IT', when: '08:24', go: 'grp' },
      { av: personAv('MA', 32, false), t: 'Mathias Arrue', d: '“Quero ver amanhã! 👀”', when: 'Ontem', go: 'MA' },
      { av: personAv('MS', 32, false), t: 'Mauricio Sguario', d: 'Boa sorte hoje, time! Estou na torcida 🍀', when: '08:30', go: 'MS' },
    ];
  },
};
