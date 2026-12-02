/* =========================================================
   Dados fictícios da demonstração
   ========================================================= */

// Print de exemplo (janela de erro do Outlook) desenhado em SVG — sem imagens externas
const SAMPLE_PRINT = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="300" viewBox="0 0 560 300" font-family="Segoe UI, Arial, sans-serif">
  <defs><filter id="s" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-opacity=".22"/></filter></defs>
  <rect width="560" height="300" fill="#dfe5ec"/>
  <rect x="18" y="14" width="524" height="272" rx="6" fill="#fff" stroke="#c3cad3"/>
  <path d="M18 20a6 6 0 0 1 6-6h512a6 6 0 0 1 6 6v24H18z" fill="#0f6cbd"/>
  <text x="34" y="34" font-size="12" fill="#fff">${L3({ pt: "Caixa de Saída", en: "Outbox", es: "Bandeja de salida" })} — ${CONFIG.user.first.toLowerCase()}@${CONFIG.company.toLowerCase()}.demo — Outlook</text>
  <rect x="18" y="44" width="120" height="242" fill="#f3f5f8"/>
  <text x="32" y="70" font-size="11" fill="#555">${L3({ pt: "Caixa de Entrada", en: "Inbox", es: "Bandeja de entrada" })}</text>
  <text x="32" y="92" font-size="11" fill="#0f6cbd" font-weight="700">${L3({ pt: "Caixa de Saída (3)", en: "Outbox (3)", es: "Bandeja de salida (3)" })}</text>
  <text x="32" y="114" font-size="11" fill="#555">${L3({ pt: "Itens Enviados", en: "Sent Items", es: "Elementos enviados" })}</text>
  <g fill="#e9edf2"><rect x="152" y="60" width="370" height="26" rx="3"/><rect x="152" y="94" width="370" height="26" rx="3"/><rect x="152" y="128" width="370" height="26" rx="3"/></g>
  <g filter="url(#s)"><rect x="112" y="78" width="350" height="172" rx="6" fill="#fff" stroke="#9aa4af"/></g>
  <text x="126" y="100" font-size="12" fill="#222">Microsoft Outlook</text>
  <line x1="112" y1="110" x2="462" y2="110" stroke="#e3e6ea"/>
  <circle cx="146" cy="142" r="15" fill="#c42b1c"/>
  <path d="M140 136l12 12M152 136l-12 12" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>
  <text x="172" y="136" font-size="12.5" fill="#1f1f1f" font-weight="700">${L3({ pt: "Erro ao enviar (0x800CCC0E):", en: "Send error (0x800CCC0E):", es: "Error al enviar (0x800CCC0E):" })}</text>
  <text x="172" y="155" font-size="12" fill="#444">${L3({ pt: 'Não foi possível conectar ao servidor de', en: 'Couldn’t connect to the outgoing', es: 'No se pudo conectar al servidor de' })}</text>
  <text x="172" y="171" font-size="12" fill="#444">${L3({ pt: "envio (SMTP). Verifique sua conexão.", en: "(SMTP) server. Check your connection.", es: "envío (SMTP). Verifica tu conexión." })}</text>
  <rect x="300" y="210" width="72" height="26" rx="4" fill="#fff" stroke="#9aa4af"/><text x="336" y="227" font-size="12" text-anchor="middle" fill="#222">${L3({ pt: "Detalhes", en: "Details", es: "Detalles" })}</text>
  <rect x="380" y="210" width="68" height="26" rx="4" fill="#0f6cbd"/><text x="414" y="227" font-size="12" text-anchor="middle" fill="#fff">OK</text>
</svg>`);
const PRINT_BOX = { left: 28, top: 41, width: 54, height: 18 }; // área destacada (em %) onde está o código de erro

const TOPICS = {
  outlook: {
    key: 'outlook',
    label: 'E-mail e Outlook', icon: 'mail', desc: 'Envio, acesso e configuração',
    match: /outlook|e-?mail|correo|caixa de sa[ií]da|bandeja de salida|outbox|enviar|envia|send/i,
    prompt: 'Meu Outlook não envia e-mails desde hoje cedo. As mensagens ficam na Caixa de Saída.',
    followup: 'Ainda não resolveu. No Outlook na Web também não consigo enviar.',
    search: 'outlook mensagens caixa de saída não envia',
    title: 'Vamos verificar juntos.',
    intro: 'Mensagens presas na Caixa de Saída costumam ser **modo offline** ou **falha de sincronização**. Separei o que resolve a maioria dos casos:',
    imagePrompt: 'Meu Outlook não envia e-mails desde cedo. Aparece esse erro:',
    vision: {
      code: '0x800CCC0E',
      title: 'Erro 0x800CCC0E no Outlook',
      desc: 'O Outlook não consegue falar com o servidor de envio (SMTP). Isso confirma que o problema é no envio, não na sua caixa.',
      chips: ['App: Outlook', 'Código: 0x800CCC0E', 'Pasta: Caixa de Saída (3)'],
      intro: 'O código **0x800CCC0E** indica falha de conexão com o servidor de envio. Separei o que resolve a maioria dos casos:',
    },
    steps: [
      { t: 'Confira o modo de conexão', d: 'Na guia **Enviar/Receber**, veja se **Trabalhar Offline** está desativado.', cite: 1 },
      { t: 'Teste no navegador', d: 'Abra o **Outlook na Web** e envie um e-mail de teste para você mesmo.', cite: 2 },
      { t: 'Reinicie o Outlook', d: 'Feche por completo e abra de novo. A Caixa de Saída será reenviada.', cite: 1 },
    ],
    kbs: [
      { id: 'KB0012389', title: 'Outlook: mensagens presas na Caixa de Saída', helpful: 92, views: '1.284' },
      { id: 'KB0010877', title: 'Como testar o envio pelo Outlook na Web', helpful: 88, views: '640' },
    ],
    ticket: {
      short: 'Outlook não envia e-mails (mensagens presas na Caixa de Saída)',
      category: 'E-mail e colaboração', sub: 'Envio de mensagens', ci: 'Exchange Online',
      group: 'Mensageria & Colaboração', impact: 'Só eu', urgency: 'Alta',
      priority: 2, tried: ['Modo offline conferido (desativado)', 'Teste no Outlook na Web sem sucesso'],
    },
    major: { number: 'INC0010231', title: 'Falha intermitente no envio de e-mails (Exchange Online)', count: 14, since: 30 },
    techMsg: 'Oi, Rafael! Identificamos uma falha no conector de envio do Exchange Online que afetou parte da empresa. A correção já foi aplicada — pode tentar enviar de novo?',
    userReply: 'Testei agora e funcionou! Os e-mails saíram da Caixa de Saída. Valeu!',
    closeNotes: 'Causa: falha no conector de saída do Exchange Online (INC0010231). Correção aplicada pela equipe de Mensageria; envio normalizado e confirmado pelo usuário via Teams.',
  },
  computador: {
    key: 'computador',
    label: 'Computador', icon: 'monitor', desc: 'Lentidão, erros e equipamentos',
    match: /lent|slow|computador|computer|notebook|laptop|port[aá]til|travando|trava|freez|pc|máquina|maquina/i,
    prompt: 'Meu notebook está muito lento desde ontem, demora para abrir qualquer programa.',
    followup: 'Ainda não resolveu, continua bem lento.',
    search: 'notebook lento desempenho',
    title: 'Vamos deixar ele rápido de novo.',
    intro: 'Lentidão repentina costuma vir de **atualização pendente** ou **processo travado**. Tente nesta ordem:',
    steps: [
      { t: 'Reinicie (de verdade)', d: 'Use **Iniciar › Energia › Reiniciar** — desligar pelo botão não limpa a memória.', cite: 1 },
      { t: 'Instale atualizações pendentes', d: 'Abra o **Centro de Software** e conclua as atualizações marcadas como obrigatórias.', cite: 2 },
      { t: 'Veja o Gerenciador de Tarefas', d: 'Pressione **Ctrl + Shift + Esc** e encerre apps acima de 80% de CPU.', cite: 1 },
    ],
    kbs: [
      { id: 'KB0011204', title: 'Computador lento: verificações rápidas', helpful: 86, views: '2.031' },
      { id: 'KB0010533', title: 'Usando o Centro de Software', helpful: 90, views: '915' },
    ],
    ticket: {
      short: 'Notebook com lentidão generalizada', category: 'Hardware', sub: 'Desempenho',
      ci: 'NB-SP-0482 (Dell Latitude 5440)', group: 'Suporte de Campo SP', impact: 'Só eu', urgency: 'Média',
      priority: 3, tried: ['Reinício completo', 'Atualizações do Centro de Software'],
    },
    major: null,
    techMsg: 'Oi, Rafael! Vi pelo diagnóstico remoto que o disco está quase cheio por causa de um cache corrompido. Já limpei por aqui — pode reiniciar e me dizer se melhorou?',
    userReply: 'Reiniciei e ficou bem mais rápido. Obrigado!',
    closeNotes: 'Cache do perfil corrompido ocupando 94% do disco. Limpeza remota realizada; desempenho normalizado e confirmado pelo usuário via Teams.',
  },
  rede: {
    key: 'rede',
    label: 'Rede e conexão', icon: 'network', desc: 'Wi-Fi, cabo de rede e VPN',
    match: /vpn|wi-?fi|rede|red\b|network|internet|conex|connect/i,
    prompt: 'A VPN não conecta, fica em "Conectando..." e depois dá erro.',
    followup: 'Ainda não resolveu, a VPN continua sem conectar.',
    search: 'vpn não conecta erro',
    title: 'Vamos colocar a VPN no ar.',
    intro: 'Esse erro geralmente é **certificado expirado** ou **cliente desatualizado**. Confira:',
    steps: [
      { t: 'Verifique sua internet', d: 'Abra qualquer site. Sem internet, a VPN não consegue autenticar.', cite: 1 },
      { t: 'Renove o certificado', d: 'No **Portal da Empresa**, abra **Dispositivos › Sincronizar**.', cite: 2 },
      { t: 'Reinicie o cliente VPN', d: 'Clique com o botão direito no ícone e escolha **Sair**. Abra de novo.', cite: 1 },
    ],
    kbs: [
      { id: 'KB0010981', title: 'VPN: erro ao conectar', helpful: 89, views: '1.776' },
      { id: 'KB0011120', title: 'Renovar certificado pelo Portal da Empresa', helpful: 91, views: '702' },
    ],
    ticket: {
      short: 'VPN não conecta (erro após "Conectando...")', category: 'Rede', sub: 'VPN',
      ci: 'GlobalProtect VPN', group: 'Redes & Segurança', impact: 'Só eu', urgency: 'Alta',
      priority: 3, tried: ['Internet verificada', 'Sincronização do certificado'],
    },
    major: null,
    techMsg: 'Oi, Rafael! Seu certificado de dispositivo estava revogado por engano. Já emiti um novo — sincroniza no Portal da Empresa e tenta conectar de novo?',
    userReply: 'Conectou! Tudo certo agora.',
    closeNotes: 'Certificado de dispositivo revogado indevidamente. Novo certificado emitido; conexão VPN confirmada pelo usuário via Teams.',
  },
  acesso: {
    key: 'acesso',
    label: 'Acessos e usuários', icon: 'userPlus', desc: 'Contas, permissões e senhas',
    match: /senha|password|contrase|acesso|access|acceso|bloquead|locked|lock|permiss|login|conta|account|cuenta/i,
    prompt: 'Minha conta foi bloqueada depois que troquei a senha.',
    followup: 'Ainda não resolveu, continua bloqueada.',
    search: 'conta bloqueada após troca de senha',
    title: 'Vamos liberar seu acesso.',
    intro: 'Depois da troca, aparelhos com a **senha antiga salva** bloqueiam a conta. Faça assim:',
    action: {
      title: 'Posso resolver isso agora para você',
      desc: 'Confirmo sua identidade pelo Authenticator e desbloqueio a conta em segundos — sem abrir chamado.',
      label: 'Desbloquear agora',
    },
    steps: [
      { t: 'Desbloqueie pelo autoatendimento', d: 'Acesse **aka.ms/sspr** e confirme sua identidade com o Authenticator.', cite: 1 },
      { t: 'Atualize a senha no celular', d: 'No app de e-mail do celular, troque a senha salva da conta corporativa.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0010102', title: 'Desbloqueio de conta por autoatendimento', helpful: 94, views: '3.410' },
      { id: 'KB0010410', title: 'Senha antiga salva em dispositivos móveis', helpful: 87, views: '1.120' },
    ],
    ticket: {
      short: 'Conta bloqueada após troca de senha', category: 'Acessos', sub: 'Bloqueio de conta',
      ci: 'Microsoft Entra ID', group: 'Identidade & Acessos', impact: 'Só eu', urgency: 'Alta',
      priority: 3, tried: ['Autoatendimento de desbloqueio', 'Senha atualizada no celular'],
    },
    major: null,
    techMsg: 'Oi, Rafael! Encontrei um notebook antigo seu ainda tentando logar com a senha antiga. Removi o dispositivo e desbloqueei a conta — consegue entrar agora?',
    userReply: 'Consegui entrar, obrigado!',
    closeNotes: 'Dispositivo antigo com credencial em cache causando bloqueios. Dispositivo removido do Entra ID e conta desbloqueada; acesso confirmado via Teams.',
  },
};
const TOPIC_ORDER = ['outlook', 'computador', 'rede', 'acesso'];

const PRIORITY = {
  1: { label: 'P1 · Crítica', short: 'P1', cls: 'p1', sla: 30 },
  2: { label: 'P2 · Alta', short: 'P2', cls: 'p2', sla: 120 },
  3: { label: 'P3 · Moderada', short: 'P3', cls: 'p3', sla: 480 },
  4: { label: 'P4 · Baixa', short: 'P4', cls: 'p4', sla: 1440 },
};

// Fila do ServiceNow (equipe de Mensageria)
const QUEUE_SEED = [
  { number: 'INC0010231', short: 'Falha intermitente no envio de e-mails (Exchange Online)', priority: 1, state: 'Em andamento', who: 'Equipe Mensageria', updated: '09:38', major: true, children: 14 },
  { number: 'INC0010229', short: 'Lista de distribuição não recebe mensagens externas', priority: 3, state: 'Em andamento', who: 'Carla Nunes', updated: '09:21' },
  { number: 'INC0010226', short: 'Sala de reunião não aparece no agendamento', priority: 3, state: 'Novo', who: '—', updated: '09:05' },
  { number: 'INC0010224', short: 'Assinatura corporativa não aparece no Outlook mobile', priority: 4, state: 'Em espera', who: 'Lucas Andrade', updated: '08:47' },
  { number: 'INC0010219', short: 'Calendário compartilhado não sincroniza', priority: 3, state: 'Em andamento', who: 'Lucas Andrade', updated: '08:12' },
];

// Histórico do usuário (aba "Meus chamados")
const PAST_TICKETS = [
  { number: 'INC0009874', short: 'Sem acesso ao SharePoint de Projetos', state: 'Resolvido', date: '12/11', via: 'Teams', rating: 5 },
  { number: 'RITM0004512', short: 'Solicitação: mouse sem fio', state: 'Entregue', date: '03/11', via: 'Teams', rating: 4 },
];

// Painel do gestor
const DASH = {
  kpis: {
    deflection: 64, deflectionPrev: 55,
    sessions: 187,
    firstResponse: 3, firstResponsePortal: 47,
    hoursSaved: 312,
    csat: 4.7, csatCount: 1264,
  },
  trend: [38, 39, 41, 40, 43, 44, 44, 46, 47, 46, 48, 50, 51, 50, 52, 54, 53, 55, 56, 57, 56, 58, 59, 60, 61, 60, 62, 63, 63, 64],
  topics: [
    { label: 'E-mail e Outlook', v: 46 }, { label: 'Acessos e senhas', v: 38 }, { label: 'Rede e VPN', v: 29 },
    { label: 'Computador', v: 24 }, { label: 'Impressão', v: 12 }, { label: 'Software', v: 9 },
  ],
  channels: [
    { label: 'Microsoft Teams · Atlas', v: 58 }, { label: 'Portal de serviços', v: 21 },
    { label: 'E-mail', v: 13 }, { label: 'Telefone', v: 8 },
  ],
  feed: [
    { t: '09:39', who: 'Ana S.', what: 'Resolveu sozinha · Redefinição de senha', kind: 'ok' },
    { t: '09:36', who: 'Bruno T.', what: 'Chamado INC0010230 · vinculado ao INC0010231', kind: 'link' },
    { t: '09:33', who: 'Júlia P.', what: 'Resolveu sozinha · Impressora offline', kind: 'ok' },
    { t: '09:30', who: 'Atlas', what: 'Incidente em massa detectado · Exchange Online', kind: 'major' },
  ],
};
