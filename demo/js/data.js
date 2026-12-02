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
// Print de um erro que o Atlas ainda não conhece (sistema interno fictício)
const UNKNOWN_PRINT = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="560" height="300" viewBox="0 0 560 300" font-family="Segoe UI, Arial, sans-serif">
  <rect width="560" height="300" fill="#e8ebe4"/>
  <rect x="18" y="14" width="524" height="272" rx="6" fill="#fff" stroke="#c3cad3"/>
  <path d="M18 20a6 6 0 0 1 6-6h512a6 6 0 0 1 6 6v24H18z" fill="#3a5a40"/>
  <text x="34" y="34" font-size="12" fill="#fff">FaturaWeb 3.2 — ${L3({ pt: 'Emissão de notas', en: 'Invoice issuing', es: 'Emisión de facturas' })}</text>
  <g fill="#eef1ea"><rect x="34" y="60" width="200" height="22" rx="3"/><rect x="34" y="92" width="300" height="22" rx="3"/><rect x="34" y="124" width="260" height="22" rx="3"/></g>
  <rect x="150" y="96" width="290" height="140" rx="6" fill="#fff" stroke="#8a9a8c"/>
  <path d="M150 102a6 6 0 0 1 6-6h278a6 6 0 0 1 6 6v18H150z" fill="#f3f5f1"/>
  <text x="162" y="113" font-size="11" fill="#333">FaturaWeb</text>
  <path d="M182 142l14 24h-28z" fill="#e8a317"/><text x="182" y="162" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">!</text>
  <text x="210" y="148" font-size="12.5" fill="#1f1f1f" font-weight="700">${L3({ pt: 'Falha FW-5021', en: 'Failure FW-5021', es: 'Falla FW-5021' })}</text>
  <text x="210" y="166" font-size="11.5" fill="#444">${L3({ pt: 'Lote de notas rejeitado pelo', en: 'Invoice batch rejected by the', es: 'Lote de facturas rechazado por el' })}</text>
  <text x="210" y="181" font-size="11.5" fill="#444">${L3({ pt: 'validador fiscal (código 77).', en: 'tax validator (code 77).', es: 'validador fiscal (código 77).' })}</text>
  <rect x="368" y="200" width="60" height="24" rx="4" fill="#3a5a40"/><text x="398" y="216" font-size="12" text-anchor="middle" fill="#fff">OK</text>
</svg>`);
const PRINT_BOX ={ left: 28, top: 41, width: 54, height: 18 }; // área destacada (em %) onde está o código de erro

const TOPICS = {
  outlook: {
    key: 'outlook',
    label: 'E-mail e Outlook', icon: 'mail', desc: 'Envio, acesso e configuração',
    match: /outlook|e-?mails?\b|correos?\b|caixa de (sa[ií]da|entrada)|bandeja de (salida|entrada)|outbox|inbox/i,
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
    match: /lent[oa]s?\b|lentid|slow|devagar|travand|trav(a|ou|ado|ada)\b|congel|freez|n[aã]o (liga|ligou|inicia|iniciou|desliga)|tela azul|blue screen|reinicia sozinho|esquentando|superaquec|demora (pra|para) (abrir|ligar|iniciar)|se cuelga|no enciende|won'?t (start|turn on)/i,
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
    match: /\bvpn\b|wi-?fi|\brede\b|\bred\b|network|internet|sem conex|conex[aã]o|connect/i,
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
    match: /bloquead|bloque[oó]|locked|lock(ed)? out|conta (travada|suspensa|bloqueada)|cuenta bloqueada|n[aã]o consigo (entrar|logar|fazer login|acessar (o )?(computador|windows|notebook))|can'?t (log ?in|sign ?in)|no puedo (entrar|iniciar sesi[oó]n)/i,
    prompt: 'Minha conta foi bloqueada depois que troquei a senha.',
    followup: 'Ainda não resolveu, continua bloqueada.',
    search: 'conta bloqueada após troca de senha',
    title: 'Vamos liberar seu acesso.',
    intro: 'Depois da troca, aparelhos com a **senha antiga salva** bloqueiam a conta. Faça assim:',
    action: {
      kind: 'unlock',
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
  senha: {
    key: 'senha',
    label: 'Troca de senha', icon: 'key', desc: 'Trocar, esqueci ou expirou',
    match: /(troc|mud|alter|redefin|reset|esqueci|recuper|cri|nova|expir|vence).{0,25}senha|senha.{0,25}(expir|venc|esqueci|troc|mud|nova|n[aã]o (lembro|sei))|change.{0,15}password|forgot.{0,15}password|reset.{0,15}password|new password|password.{0,15}(expired|reset)|cambi.{0,15}contrase|olvid.{0,20}contrase|restablec.{0,15}contrase|nueva contrase/i,
    prompt: 'Quero trocar a minha senha.',
    followup: 'Ainda não consegui trocar a senha.',
    search: 'trocar senha autoatendimento',
    title: 'Vamos trocar sua senha.',
    intro: 'Você troca a senha sozinho em menos de **1 minuto**, sem abrir chamado. Escolha o jeito mais fácil:',
    action: {
      kind: 'reset',
      title: 'Posso fazer isso agora com você',
      desc: 'Confirmo sua identidade pelo Authenticator e abro a página segura de troca de senha. A senha nunca passa pelo chat.',
      label: 'Trocar senha agora',
    },
    steps: [
      { t: 'Pelo computador', d: 'Pressione **Ctrl + Alt + Del** e escolha **Alterar uma senha**.', cite: 1 },
      { t: 'Pelo navegador ou celular', d: 'Acesse **aka.ms/sspr**, confirme com o Authenticator e defina a nova senha.', cite: 1 },
      { t: 'Atualize no celular', d: 'Depois da troca, atualize a senha salva no app de e-mail do celular para a conta não bloquear.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0010095', title: 'Como trocar sua senha corporativa', helpful: 95, views: '4.872' },
      { id: 'KB0010410', title: 'Senha antiga salva em dispositivos móveis', helpful: 87, views: '1.120' },
    ],
    ticket: {
      short: 'Não consigo trocar a senha corporativa', category: 'Acessos', sub: 'Senha',
      ci: 'Microsoft Entra ID', group: 'Identidade & Acessos', impact: 'Só eu', urgency: 'Média',
      priority: 3, tried: ['Troca pelo Ctrl + Alt + Del', 'Autoatendimento em aka.ms/sspr'],
    },
    major: null,
    techMsg: 'Oi, Rafael! Seu cadastro de MFA estava desatualizado, por isso a troca falhava. Já corrigi — pode tentar trocar a senha de novo?',
    userReply: 'Consegui trocar a senha, obrigado!',
    closeNotes: 'Método de MFA desatualizado impedia o autoatendimento. Cadastro corrigido; troca de senha concluída pelo usuário.',
  },
  pin: {
    key: 'pin',
    label: 'PIN e Windows Hello', icon: 'lock', desc: 'PIN, digital e reconhecimento facial',
    match: /\bpin\b|windows hello|biometria|impress[aã]o digital|leitor (de )?digital|minha digital|digital n[aã]o|reconhecimento facial|fingerprint|face recognition|huella|reconocimiento facial/i,
    prompt: 'Estou com problema para resetar o PIN do meu computador.',
    followup: 'Ainda não consegui redefinir o PIN.',
    search: 'redefinir pin windows hello',
    title: 'Vamos criar um PIN novo.',
    intro: 'O PIN do **Windows Hello** é só deste computador e você mesmo redefine, sem chamado. Faça assim:',
    steps: [
      { t: 'Na tela de login', d: 'Clique em **Esqueci meu PIN**, confirme com sua senha e com o **Authenticator** e crie o PIN novo.', cite: 1 },
      { t: 'Se já estiver logado', d: 'Abra **Configurações › Contas › Opções de entrada › PIN (Windows Hello)** e escolha **Esqueci meu PIN**.', cite: 1 },
      { t: 'Bloqueou por tentativas?', d: 'Entre com a **senha** em **Opções de entrada** e depois redefina o PIN. A digital e o rosto voltam a funcionar em seguida.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0011744', title: 'Como redefinir o PIN do Windows Hello', helpful: 93, views: '2.618' },
      { id: 'KB0011750', title: 'PIN bloqueado após várias tentativas', helpful: 88, views: '904' },
    ],
    ticket: {
      short: 'Não consigo redefinir o PIN do Windows Hello', category: 'Acessos', sub: 'Windows Hello / PIN',
      ci: 'NB-SP-0482 (Dell Latitude 5440)', group: 'Identidade & Acessos', impact: 'Só eu', urgency: 'Alta',
      priority: 3, tried: ['“Esqueci meu PIN” na tela de login', 'Redefinição em Opções de entrada'],
    },
    major: null,
    techMsg: 'Oi, Rafael! O chip de segurança (TPM) do seu notebook estava com o Windows Hello travado. Limpei o cadastro remotamente — reinicia e cria o PIN de novo na tela de login?',
    userReply: 'Criei o PIN novo e funcionou, obrigado!',
    closeNotes: 'Cadastro do Windows Hello corrompido no TPM. Contêiner limpo remotamente; usuário criou novo PIN.',
  },
  permissao: {
    key: 'permissao',
    label: 'Acesso a pastas e sistemas', icon: 'lock', desc: 'SharePoint, pastas e sistemas',
    match: /permiss|sem acesso|liberar (o )?acesso|pedir acesso|acesso (a|ao|à|na|no|para) |acessar (a |o )?(pasta|sharepoint|sistema|site|planilha)|sharepoint|pasta (compartilhada|da rede|de rede)|access to|request access|acceso a|no tengo acceso|don'?t have access|carpeta/i,
    prompt: 'Preciso de acesso à pasta do SharePoint de Projetos.',
    followup: 'Pedi o acesso, mas ainda não consigo abrir a pasta.',
    search: 'solicitar acesso sharepoint pasta',
    title: 'Vamos liberar esse acesso.',
    intro: 'Acesso a pastas e sistemas é liberado pelo **dono do conteúdo**. Dá para pedir em poucos cliques:',
    steps: [
      { t: 'Peça pelo próprio link', d: 'Abra o link da pasta e clique em **Solicitar acesso**. O dono recebe o pedido na hora.', cite: 1 },
      { t: 'Não sabe quem é o dono?', d: 'Peça pelo **Portal de Serviços › Solicitar acesso**, com aprovação do seu gestor.', cite: 2 },
      { t: 'Depois da aprovação', d: 'O acesso aparece em até **15 minutos**. Saia e entre de novo no site.', cite: 1 },
    ],
    kbs: [
      { id: 'KB0010640', title: 'Como solicitar acesso a sites e pastas do SharePoint', helpful: 92, views: '1.954' },
      { id: 'KB0010655', title: 'Solicitação de acesso com aprovação do gestor', helpful: 86, views: '611' },
    ],
    ticket: {
      short: 'Solicitação de acesso ao SharePoint de Projetos', category: 'Acessos', sub: 'Permissões',
      ci: 'SharePoint Online', group: 'Identidade & Acessos', impact: 'Só eu', urgency: 'Média',
      priority: 4, tried: ['Pedido de acesso pelo link do SharePoint'],
    },
    major: null,
    techMsg: 'Oi, Rafael! O Mauricio aprovou e eu já incluí você no grupo de Projetos. Pode sair e entrar de novo no SharePoint?',
    userReply: 'Consegui acessar, obrigado!',
    closeNotes: 'Acesso concedido pelo grupo de segurança Projetos-Leitura após aprovação do gestor.',
  },
  impressora: {
    key: 'impressora',
    label: 'Impressora', icon: 'printer', desc: 'Fila travada, não imprime',
    match: /impressora|imprimir|imprime|impress[aã]o|printer|printing|impresora|imprimo/i,
    prompt: 'A impressora não imprime, o documento fica parado na fila.',
    followup: 'Ainda não imprime.',
    search: 'impressora documento preso na fila',
    title: 'Vamos fazer a impressora voltar.',
    intro: 'Documento parado na fila quase sempre é **fila travada** ou **driver antigo**. Tente nesta ordem:',
    steps: [
      { t: 'Confira o básico', d: 'Veja se a impressora está ligada, com papel e sem luz de erro no painel.', cite: 1 },
      { t: 'Limpe a fila', d: 'Em **Configurações › Impressoras**, abra a fila e escolha **Cancelar todos os documentos**.', cite: 1 },
      { t: 'Reinstale a impressora', d: 'No **Portal da Empresa › Impressoras**, remova e adicione de novo a impressora do seu andar.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0010760', title: 'Impressora: documento preso na fila', helpful: 90, views: '1.388' },
      { id: 'KB0010762', title: 'Adicionar impressora pelo Portal da Empresa', helpful: 88, views: '804' },
    ],
    ticket: {
      short: 'Impressora não imprime (documentos presos na fila)', category: 'Hardware', sub: 'Impressão',
      ci: 'IMP-SP-3A (3º andar)', group: 'Suporte de Campo SP', impact: 'Minha equipe', urgency: 'Baixa',
      priority: 4, tried: ['Fila de impressão limpa', 'Impressora reinstalada pelo Portal'],
    },
    major: null,
    techMsg: 'Oi, Rafael! O serviço de impressão do 3º andar estava travado no servidor. Já reiniciei — pode mandar imprimir de novo?',
    userReply: 'Imprimiu! Valeu.',
    closeNotes: 'Spooler travado no servidor de impressão. Serviço reiniciado; impressão confirmada pelo usuário.',
  },
  reuniao: {
    key: 'reuniao',
    label: 'Reuniões, áudio e câmera', icon: 'video', desc: 'Microfone, câmera e som',
    match: /micro(fone)?\b|c[aâ]mera|webcam|[aá]udio|\bsom\b|headset|fone de ouvido|n[aã]o (me )?(ouve|escuta|ouvem|escutam)|n[aã]o (ou[cç]o|escuto)|(entrar|cai|caindo|trava|travando).{0,15}(reuni[aã]o|chamada|meeting|reuni[oó]n)|camera|auricular|micr[oó]fono|no me (oyen|escuchan)/i,
    prompt: 'Nas reuniões do Teams ninguém me escuta, o microfone não funciona.',
    followup: 'Ainda não funciona, continuam sem me ouvir.',
    search: 'teams microfone câmera não funciona',
    title: 'Vamos fazer todo mundo te ouvir.',
    intro: 'Na maioria das vezes o Teams está usando o **dispositivo errado** ou o Windows **bloqueou o microfone**. Confira:',
    steps: [
      { t: 'Escolha o dispositivo certo', d: 'No Teams, abra **Configurações › Dispositivos** e selecione seu headset em microfone e alto-falante.', cite: 1 },
      { t: 'Libere o microfone no Windows', d: 'Em **Configurações › Privacidade › Microfone**, ative o acesso para os aplicativos.', cite: 1 },
      { t: 'Faça uma chamada de teste', d: 'Em **Dispositivos**, clique em **Fazer uma chamada de teste** para ouvir sua própria voz.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0011502', title: 'Teams: microfone ou câmera não funcionam', helpful: 91, views: '2.240' },
      { id: 'KB0011510', title: 'Como fazer uma chamada de teste no Teams', helpful: 89, views: '760' },
    ],
    ticket: {
      short: 'Microfone não funciona nas reuniões do Teams', category: 'Software', sub: 'Colaboração',
      ci: 'Microsoft Teams', group: 'Mensageria & Colaboração', impact: 'Só eu', urgency: 'Média',
      priority: 3, tried: ['Dispositivo conferido no Teams', 'Permissão de microfone no Windows'],
    },
    major: null,
    techMsg: 'Oi, Rafael! O driver de áudio do seu notebook estava desatualizado. Mandei a atualização pelo Centro de Software — reinicia e faz uma chamada de teste?',
    userReply: 'Agora me ouvem, funcionou!',
    closeNotes: 'Driver de áudio desatualizado. Atualização distribuída; chamada de teste confirmada pelo usuário.',
  },
  software: {
    key: 'software',
    label: 'Programas e instalação', icon: 'apps', desc: 'Instalar, atualizar e licenças',
    match: /instal|baix(ar|o) (um |o |uns )?(programa|app|aplicativo|software)|preciso d[eo] (um )?(programa|software)|software|licen[cç]a|licencia|install|atualizar (o )?(programa|app|aplicativo)/i,
    prompt: 'Preciso instalar um programa no meu notebook.',
    followup: 'O programa não aparece no Centro de Software.',
    search: 'instalar programa centro de software',
    title: 'Vamos instalar isso.',
    intro: 'A maioria dos programas aprovados você instala **sozinho**, sem precisar de administrador:',
    steps: [
      { t: 'Abra o Centro de Software', d: 'Clique em **Iniciar** e procure por **Centro de Software**.', cite: 1 },
      { t: 'Instale com um clique', d: 'Procure o programa na lista e clique em **Instalar**. Leva poucos minutos.', cite: 1 },
      { t: 'Não está na lista?', d: 'Eu peço a liberação para você: a licença passa pela aprovação do seu gestor.', cite: 2 },
    ],
    kbs: [
      { id: 'KB0010533', title: 'Usando o Centro de Software', helpful: 90, views: '915' },
      { id: 'KB0011390', title: 'Como pedir um programa que não está no catálogo', helpful: 84, views: '433' },
    ],
    ticket: {
      short: 'Solicitação de instalação de programa', category: 'Software', sub: 'Instalação',
      ci: 'Centro de Software', group: 'Engenharia de Endpoint', impact: 'Só eu', urgency: 'Baixa',
      priority: 4, tried: ['Programa procurado no Centro de Software'],
    },
    major: null,
    techMsg: 'Oi, Rafael! Liberei a licença e publiquei o programa no seu Centro de Software. Pode instalar por lá agora?',
    userReply: 'Instalei, deu certo!',
    closeNotes: 'Licença atribuída e pacote publicado para o usuário no Centro de Software; instalação concluída.',
  },
};
const TOPIC_ORDER = ['outlook', 'computador', 'rede', 'acesso'];
// assuntos extras (aparecem como atalhos e são reconhecidos no texto)
const MORE_TOPICS = ['senha', 'pin', 'permissao', 'impressora', 'reuniao', 'software'];
// ordem de reconhecimento: do mais específico para o mais genérico
const INTENT_ORDER = ['pin', 'reuniao', 'acesso', 'senha', 'permissao', 'impressora', 'outlook', 'rede', 'computador', 'software'];
// pedidos vagos: o Atlas pergunta antes de responder
const CLARIFY = [
  { re: /senha|password|contrase/i, q: 'Claro! Sobre a senha, o que você precisa?',
    opts: [['Quero trocar a senha', 'senha'], ['Esqueci minha senha', 'senha'], ['Minha conta está bloqueada', 'acesso']] },
  { re: /\bacesso\b|\baccess\b|\bacceso\b|\blogin\b|\bconta\b|\baccount\b|\bcuenta\b/i, q: 'Posso ajudar com acesso. Qual é a situação?',
    opts: [['Minha conta está bloqueada', 'acesso'], ['Preciso de acesso a uma pasta ou sistema', 'permissao'], ['Quero trocar a senha', 'senha']] },
  { re: /computador|\bpc\b|notebook|laptop|m[aá]quina|computer|port[aá]til|desktop|windows/i, q: 'O que está acontecendo com o computador?',
    opts: [['Está lento ou travando', 'computador'], ['Problema com o PIN ou a digital', 'pin'], ['Não consigo entrar na minha conta', 'acesso'], ['Preciso instalar um programa', 'software']] },
  { re: /\bteams\b/i, q: 'O que está acontecendo com o Teams?',
    opts: [['Microfone ou câmera não funcionam', 'reuniao'], ['Não recebo e-mails ou convites', 'outlook'], ['O Teams está muito lento', 'computador']] },
];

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
