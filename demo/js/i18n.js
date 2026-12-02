/* =========================================================
   Traduções PT → [EN, ES]
   • D: frases exatas (texto que aparece na tela)
   • P: padrões com partes variáveis ($1, $2… também são traduzidos)
   Um observador traduz automaticamente o que entra na tela.
   ========================================================= */

const D = o => Object.assign(I18N.dict, o);
const P = (re, en, es) => I18N.patterns.push([re, en, es]);

// ---------------------------------------------------------------- geral / Teams
D({
  'Hoje': ['Today', 'Hoy'], 'Ontem': ['Yesterday', 'Ayer'], 'hoje': ['today', 'hoy'],
  'Pesquisar (Ctrl + E)': ['Search (Ctrl + E)', 'Buscar (Ctrl + E)'],
  'Atividade': ['Activity', 'Actividad'], 'Equipes': ['Teams', 'Equipos'], 'Calendário': ['Calendar', 'Calendario'],
  'Chamadas': ['Calls', 'Llamadas'], 'Não lidas': ['Unread', 'No leídos'], 'Canais': ['Channels', 'Canales'],
  'Tudo': ['All', 'Todo'], 'Menções': ['Mentions', 'Menciones'], 'Favoritos': ['Favorites', 'Favoritos'],
  'Recentes': ['Recent', 'Recientes'], 'Arquivos': ['Files', 'Archivos'], 'Fotos': ['Photos', 'Fotos'],
  'Seu assistente de suporte': ['Your support assistant', 'Tu asistente de soporte'],
  'Escreva sua dúvida para o Atlas…': ['Ask Atlas anything…', 'Escribe tu duda para Atlas…'],
  'Anexar print': ['Attach screenshot', 'Adjuntar captura'], 'Mais': ['More', 'Más'],
  'Enviar (Enter)': ['Send (Enter)', 'Enviar (Enter)'], 'Falar com voz (V)': ['Speak (V)', 'Hablar con voz (V)'],
  'Print do erro (exemplo)': ['Error screenshot (sample)', 'Captura del error (ejemplo)'],
  'Carregar do computador…': ['Upload from computer…', 'Subir desde la computadora…'],
  'ou cole com Ctrl+V': ['or paste with Ctrl+V', 'o pega con Ctrl+V'],
  'Remover': ['Remove', 'Quitar'], 'Imagem · pronta para enviar': ['Image · ready to send', 'Imagen · lista para enviar'],
  'Conteúdo gerado por IA pode conter erros · Nunca compartilhe senhas no chat': ['AI-generated content may be incorrect · Never share passwords in chat', 'El contenido generado por IA puede contener errores · Nunca compartas contraseñas en el chat'],
  'Conversa': ['Chat', 'Conversación'], 'Meus chamados': ['My tickets', 'Mis tickets'], 'Sobre': ['About', 'Acerca de'],
  'Visto': ['Seen', 'Visto'], 'Gerado por IA': ['AI-generated', 'Generado por IA'], 'Útil': ['Helpful', 'Útil'], 'Não útil': ['Not helpful', 'No útil'],
  'Analista N2': ['L2 Analyst', 'Analista N2'], 'Suporte de TI': ['IT Support', 'Soporte de TI'],
  'Em aberto': ['Open', 'Abiertos'], 'Histórico': ['History', 'Historial'],
  'Aberto': ['Opened', 'Abierto'], 'Atribuído': ['Assigned', 'Asignado'], 'Em andamento': ['In progress', 'En curso'],
  'Resolvido': ['Resolved', 'Resuelto'], 'Encerrado': ['Closed', 'Cerrado'], 'Novo': ['New', 'Nuevo'], 'Em espera': ['On hold', 'En espera'], 'Entregue': ['Delivered', 'Entregado'],
  'Prioridade': ['Priority', 'Prioridad'], 'Equipe': ['Team', 'Equipo'], 'Responsável': ['Assignee', 'Responsable'],
  'Resolvido às': ['Resolved at', 'Resuelto a las'], 'SLA de resposta': ['Response SLA', 'SLA de respuesta'],
  'Aguardando atribuição': ['Awaiting assignment', 'Esperando asignación'], 'Aguardando atribuição…': ['Awaiting assignment…', 'Esperando asignación…'],
  'Vinculado ao incidente principal': ['Linked to major incident', 'Vinculado al incidente principal'],
  'Atualizações': ['Updates', 'Actualizaciones'], 'Abrir no ServiceNow': ['Open in ServiceNow', 'Abrir en ServiceNow'],
  'Nenhum chamado em aberto': ['No open tickets', 'No hay tickets abiertos'],
  'Quando o Atlas abrir um chamado para você, ele aparece aqui com status e SLA em tempo real.': ['When Atlas opens a ticket for you, it shows up here with live status and SLA.', 'Cuando Atlas abra un ticket para ti, aparecerá aquí con estado y SLA en tiempo real.'],
  'Sem acesso ao SharePoint de Projetos': ['No access to Projects SharePoint', 'Sin acceso al SharePoint de Proyectos'],
  'Solicitação: mouse sem fio': ['Request: wireless mouse', 'Solicitud: mouse inalámbrico'],
  'Responde com a base oficial': ['Answers from the official knowledge base', 'Responde con la base oficial'],
  'Usa os artigos da base de conhecimento do ServiceNow e mostra a fonte de cada orientação.': ['Uses ServiceNow knowledge articles and shows the source of every step.', 'Usa los artículos de la base de conocimiento de ServiceNow y muestra la fuente de cada indicación.'],
  'Abre chamados completos': ['Opens complete tickets', 'Abre tickets completos'],
  'Quando não resolve, cria o incidente já com categoria, prioridade sugerida, tentativas e o histórico da conversa.': ['When it can\'t solve it, it creates the incident with category, suggested priority, attempts and the chat history.', 'Si no lo resuelve, crea el incidente con categoría, prioridad sugerida, intentos y el historial de la conversación.'],
  'Detecta incidentes em massa': ['Detects major incidents', 'Detecta incidentes masivos'],
  'Agrupa relatos parecidos e vincula ao incidente principal, para o suporte agir uma única vez.': ['Groups similar reports and links them to the major incident, so support acts only once.', 'Agrupa reportes parecidos y los vincula al incidente principal, para que soporte actúe una sola vez.'],
  'Avisa você no Teams': ['Keeps you posted in Teams', 'Te avisa en Teams'],
  'Atualizações do chamado, mensagens do técnico e pesquisa de satisfação chegam aqui.': ['Ticket updates, technician messages and the satisfaction survey arrive here.', 'Actualizaciones del ticket, mensajes del técnico y la encuesta de satisfacción llegan aquí.'],
  'Conexões': ['Connections', 'Conexiones'], 'Conectado': ['Connected', 'Conectado'],
  'Login único · identidade do solicitante': ['Single sign-on · caller identity', 'Inicio de sesión único · identidad del solicitante'],
  'Privacidade': ['Privacy', 'Privacidad'],
  'O Atlas não pede nem armazena senhas. Dados pessoais detectados nas mensagens são mascarados antes de qualquer envio à IA.': ['Atlas never asks for or stores passwords. Personal data found in messages is masked before anything is sent to the AI.', 'Atlas no pide ni guarda contraseñas. Los datos personales detectados en los mensajes se enmascaran antes de enviarse a la IA.'],
  'Cumprido ✓': ['Met ✓', 'Cumplido ✓'], 'Cumprido': ['Met', 'Cumplido'],
  'Comercial · São Paulo': ['Sales · São Paulo', 'Comercial · São Paulo'],
  'Seu chamado foi resolvido': ['Your ticket was resolved', 'Tu ticket fue resuelto'],
  'Conte como foi o atendimento': ['Tell us how it went', 'Cuéntanos cómo fue la atención'],
  'Reunir agora': ['Meet now', 'Reunirse ahora'],
  'Escreva uma mensagem para o grupo…': ['Write a message to the group…', 'Escribe un mensaje al grupo…'],
  'Disponível': ['Available', 'Disponible'], 'Ocupado(a)': ['Busy', 'Ocupado/a'], 'Ausente': ['Away', 'Ausente'],
});

// ---------------------------------------------------------------- conversa com o Atlas
D({
  'Sou o Atlas, seu assistente de TI. Resolvo com você usando a base oficial e, se precisar, abro o chamado com tudo o que conversamos.': ['I\'m Atlas, your IT assistant. I solve things with you using the official knowledge base and, if needed, open a ticket with everything we discussed.', 'Soy Atlas, tu asistente de TI. Lo resuelvo contigo usando la base oficial y, si hace falta, abro el ticket con todo lo que hablamos.'],
  'Base de conhecimento ServiceNow · 1.240 artigos': ['ServiceNow knowledge base · 1,240 articles', 'Base de conocimiento ServiceNow · 1.240 artículos'],
  'Escolha um assunto ou conte com suas palavras o que aconteceu.': ['Pick a topic or tell me in your own words what happened.', 'Elige un tema o cuéntame con tus palabras qué pasó.'],
  'Certo! Conte com suas palavras o que está acontecendo com': ['Sure! Tell me in your own words what\'s going on with', '¡Claro! Cuéntame con tus palabras qué está pasando con'],
  '. Quanto mais detalhes, melhor.': ['. The more detail, the better.', '. Cuantos más detalles, mejor.'],
  'Ainda estou aprendendo esse assunto. Por enquanto, consigo ajudar com': ['I\'m still learning that topic. For now, I can help with', 'Todavía estoy aprendiendo ese tema. Por ahora puedo ayudar con'],
  'e': ['and', 'y'], 'e-mail': ['email', 'correo'], 'computador': ['computer', 'computadora'], 'rede/VPN': ['network/VPN', 'red/VPN'], 'acessos': ['access', 'accesos'],
  '. Sobre qual deles é sua dúvida?': ['. Which one is your question about?', '. ¿Sobre cuál es tu duda?'],
  'e-mail e outlook': ['email and outlook', 'correo y outlook'], 'rede e conexão': ['network and connection', 'red y conexión'], 'acessos e usuários': ['access and users', 'accesos y usuarios'],
  'Lendo o print que você enviou…': ['Reading the screenshot you sent…', 'Leyendo la captura que enviaste…'],
  'Entendendo sua mensagem…': ['Understanding your message…', 'Entendiendo tu mensaje…'],
  'Buscando na base de conhecimento do **ServiceNow**…': ['Searching the **ServiceNow** knowledge base…', 'Buscando en la base de conocimiento de **ServiceNow**…'],
  'Montando as orientações com as fontes…': ['Putting together the steps with sources…', 'Armando las indicaciones con las fuentes…'],
  'Orientações prontas': ['Steps ready', 'Indicaciones listas'],
  'Marcar como feito': ['Mark as done', 'Marcar como hecho'],
  'Fontes · Base de conhecimento ServiceNow': ['Sources · ServiceNow knowledge base', 'Fuentes · Base de conocimiento ServiceNow'],
  'Conseguiu resolver?': ['Did that fix it?', '¿Se resolvió?'], 'Resolveu!': ['Fixed!', '¡Resuelto!'], 'Ainda não resolveu': ['Still not fixed', 'Todavía no se resolvió'],
  'Li no seu print': ['Read from your screenshot', 'Leído en tu captura'], 'Ampliar': ['Zoom', 'Ampliar'],
  'Resolveu! 🎉': ['Fixed! 🎉', '¡Resuelto! 🎉'],
  'Que bom que funcionou. Registrei que a orientação resolveu — isso ajuda o Atlas a sugerir o mesmo para outras pessoas.': ['Glad it worked. I logged that the steps solved it — that helps Atlas suggest the same to others.', 'Qué bueno que funcionó. Registré que la indicación lo resolvió — eso ayuda a Atlas a sugerir lo mismo a otras personas.'],
  'Nenhum chamado foi aberto.': ['No ticket was opened.', 'No se abrió ningún ticket.'],
  'Como foi seu atendimento?': ['How was your support experience?', '¿Cómo fue tu atención?'],
  'Muito ruim': ['Very bad', 'Muy mala'], 'Ruim': ['Bad', 'Mala'], 'Ok': ['OK', 'Regular'], 'Bom': ['Good', 'Buena'], 'Excelente': ['Excellent', 'Excelente'],
  'Toque para avaliar': ['Tap to rate', 'Toca para calificar'],
  'Tenho outra dúvida': ['I have another question', 'Tengo otra duda'], 'Claro! Sobre o que é?': ['Sure! What is it about?', '¡Claro! ¿Sobre qué es?'],
  'Desbloquear agora': ['Unlock now', 'Desbloquear ahora'],
  'Confirme que é você': ['Confirm it\'s you', 'Confirma que eres tú'],
  'Enviei uma notificação para o': ['I sent a notification to', 'Envié una notificación a'],
  'no seu celular. Toque no número abaixo para aprovar:': ['on your phone. Tap the number below to approve:', 'en tu celular. Toca el número de abajo para aprobar:'],
  'Aguardando aprovação no celular…': ['Waiting for approval on your phone…', 'Esperando aprobación en el celular…'],
  'Authenticator · agora': ['Authenticator · now', 'Authenticator · ahora'], 'Aprovar entrada?': ['Approve sign-in?', '¿Aprobar inicio de sesión?'],
  'Identidade confirmada': ['Identity confirmed', 'Identidad confirmada'],
  'Executando “Desbloqueio de conta” no ServiceNow': ['Running “Account unlock” in ServiceNow', 'Ejecutando “Desbloqueo de cuenta” en ServiceNow'],
  'Iniciando o fluxo automatizado': ['Starting the automated flow', 'Iniciando el flujo automatizado'],
  'Desbloqueando a conta no Entra ID': ['Unlocking the account in Entra ID', 'Desbloqueando la cuenta en Entra ID'],
  'Encerrando sessões com a senha antiga': ['Ending sessions using the old password', 'Cerrando sesiones con la contraseña antigua'],
  'Registrando o atendimento': ['Logging the case', 'Registrando la atención'],
  'Encontrei': ['I found', 'Encontré'], '2 dispositivos': ['2 devices', '2 dispositivos'],
  'que ainda tentavam entrar com a senha antiga — era isso que bloqueava sua conta. Já desconectei os dois.': ['still trying to sign in with the old password — that\'s what kept locking your account. I signed both out.', 'que seguían intentando entrar con la contraseña antigua — eso bloqueaba tu cuenta. Ya los desconecté.'],
  'Para não bloquear de novo: atualize a senha no app de e-mail do celular.': ['To avoid another lockout: update the password in your phone\'s email app.', 'Para que no se bloquee de nuevo: actualiza la contraseña en la app de correo del celular.'],
  'Resolvido automaticamente': ['Solved automatically', 'Resuelto automáticamente'],
  'Registrando o que você já tentou…': ['Logging what you already tried…', 'Registrando lo que ya intentaste…'],
  'Verificando incidentes ativos no **ServiceNow**…': ['Checking active incidents in **ServiceNow**…', 'Verificando incidentes activos en **ServiceNow**…'],
  'Sugerindo prioridade e equipe…': ['Suggesting priority and team…', 'Sugiriendo prioridad y equipo…'],
  'Encontrei um **incidente em andamento** relacionado': ['Found a related **ongoing incident**', 'Encontré un **incidente en curso** relacionado'],
  'Nenhum incidente em massa ativo': ['No active major incident', 'Ningún incidente masivo activo'],
  'Prioridade e equipe sugeridas': ['Priority and team suggested', 'Prioridad y equipo sugeridos'],
  'Verificou o ServiceNow · chamado preparado': ['Checked ServiceNow · ticket prepared', 'Revisó ServiceNow · ticket preparado'],
  'Você não está sozinho.': ['You\'re not alone.', 'No estás solo.'],
  'Vamos abrir seu chamado.': ['Let\'s open your ticket.', 'Vamos a abrir tu ticket.'],
  'Já preenchi tudo com base na conversa. Confira e ajuste se precisar:': ['I filled everything in from our chat. Review and adjust if needed:', 'Ya completé todo según la conversación. Revisa y ajusta si hace falta:'],
  'Assunto': ['Subject', 'Asunto'], 'Categoria': ['Category', 'Categoría'], 'Item afetado': ['Affected item', 'Elemento afectado'],
  'Software': ['Software', 'Software'], 'Hardware': ['Hardware', 'Hardware'], 'Rede': ['Network', 'Red'], 'Acessos': ['Access', 'Accesos'],
  'Quem está sendo afetado?': ['Who is affected?', '¿Quién está afectado?'],
  'Só eu': ['Just me', 'Solo yo'], 'Minha equipe': ['My team', 'Mi equipo'], 'Toda a empresa': ['Entire company', 'Toda la empresa'],
  'Sugerido pela IA · Predictive Intelligence': ['Suggested by AI · Predictive Intelligence', 'Sugerido por IA · Predictive Intelligence'],
  'Tentativas já registradas': ['Attempts already logged', 'Intentos ya registrados'],
  'Vincular ao incidente principal': ['Link to major incident', 'Vincular al incidente principal'],
  'Anexar o histórico desta conversa': ['Attach this chat history', 'Adjuntar el historial de esta conversación'],
  'Voltar': ['Back', 'Volver'], 'Confirmar e abrir chamado': ['Confirm and open ticket', 'Confirmar y abrir ticket'],
  'Sem problema! Se quiser tentar outra coisa antes, me diga o que aconteceu ao seguir os passos.': ['No problem! If you want to try something else first, tell me what happened when you followed the steps.', '¡Sin problema! Si quieres intentar otra cosa antes, cuéntame qué pasó al seguir los pasos.'],
  'Pode abrir o chamado.': ['Go ahead and open the ticket.', 'Puedes abrir el ticket.'],
  'Criando seu chamado no ServiceNow': ['Creating your ticket in ServiceNow', 'Creando tu ticket en ServiceNow'],
  'Criando o incidente': ['Creating the incident', 'Creando el incidente'],
  'Anexando o histórico da conversa': ['Attaching the chat history', 'Adjuntando el historial de la conversación'],
  'Anexando o print do erro': ['Attaching the error screenshot', 'Adjuntando la captura del error'],
  'O suporte já recebeu todo o contexto. Você não vai precisar explicar de novo.': ['Support already has the full context. You won\'t need to explain it again.', 'Soporte ya recibió todo el contexto. No vas a tener que explicarlo de nuevo.'],
  'Incidente': ['Incident', 'Incidente'], 'SLA de 1ª resposta': ['First-response SLA', 'SLA de 1.ª respuesta'],
  'Vinculado ao': ['Linked to', 'Vinculado al'], 'pessoas afetadas': ['people affected', 'personas afectadas'],
  'Vou te avisar aqui a cada atualização.': ['I\'ll let you know here on every update.', 'Te aviso aquí en cada actualización.'],
  'Ver em Meus chamados': ['See in My tickets', 'Ver en Mis tickets'],
  'assumiu seu chamado': ['picked up your ticket', 'tomó tu ticket'],
  'Responda aqui mesmo — sua resposta vai direto para o chamado.': ['Reply right here — your answer goes straight to the ticket.', 'Responde aquí mismo — tu respuesta va directo al ticket.'],
  'Funcionou!': ['It worked!', '¡Funcionó!'], 'Ainda não funciona': ['Still not working', 'Todavía no funciona'],
  'Testei de novo e ainda não funciona.': ['I tested again and it still doesn\'t work.', 'Probé de nuevo y todavía no funciona.'],
  'Chat iniciado a partir do chamado': ['Chat started from ticket', 'Chat iniciado desde el ticket'],
  '· as mensagens ficam registradas no chamado': ['· messages are logged in the ticket', '· los mensajes quedan registrados en el ticket'],
  'Perfeito! Vou encerrar o chamado então. Qualquer coisa, é só chamar 👍': ['Perfect! I\'ll close the ticket then. Anything else, just ping me 👍', '¡Perfecto! Entonces cierro el ticket. Cualquier cosa, me avisas 👍'],
  'Chamado resolvido': ['Ticket resolved', 'Ticket resuelto'], 'O que foi feito': ['What was done', 'Qué se hizo'], 'SLA cumprido': ['SLA met', 'SLA cumplido'],
  'Reabri o': ['I reopened', 'Reabrí el'],
  'Anotado! Se puder, avalie o atendimento no card acima — leva 2 segundos 🙂': ['Noted! If you can, rate the support in the card above — it takes 2 seconds 🙂', '¡Anotado! Si puedes, califica la atención en la tarjeta de arriba — toma 2 segundos 🙂'],
  'Base de conhecimento · TI · Autoatendimento': ['Knowledge base · IT · Self-service', 'Base de conocimiento · TI · Autoservicio'],
  'Sintomas': ['Symptoms', 'Síntomas'], 'Resolução': ['Resolution', 'Resolución'], 'Ainda com problema?': ['Still having trouble?', '¿Sigues con el problema?'],
  'Fale com o Atlas no Microsoft Teams — ele abre o chamado com estas tentativas já registradas.': ['Talk to Atlas in Microsoft Teams — it opens the ticket with these attempts already logged.', 'Habla con Atlas en Microsoft Teams — abre el ticket con estos intentos ya registrados.'],
  'Ouvindo…': ['Listening…', 'Escuchando…'],
  'Fale naturalmente · clique no microfone para enviar': ['Speak naturally · click the mic to send', 'Habla con naturalidad · haz clic en el micrófono para enviar'],
  'Microfone indisponível neste navegador · modo demonstração': ['Mic not available in this browser · demo mode', 'Micrófono no disponible en este navegador · modo demostración'],
  'Sem internet para reconhecer a voz · modo demonstração': ['No internet for speech recognition · demo mode', 'Sin internet para reconocer la voz · modo demostración'],
  'Microfone sem permissão · modo demonstração': ['Mic permission denied · demo mode', 'Micrófono sin permiso · modo demostración'],
  'Não foi possível iniciar o microfone · modo demonstração': ['Couldn\'t start the mic · demo mode', 'No se pudo iniciar el micrófono · modo demostración'],
  'Bora, time! Amanhã a gente arrasa 🚀': ['Let\'s go, team! We\'re crushing it tomorrow 🚀', '¡Vamos, equipo! Mañana la rompemos 🚀'],
  'Ainda não resolveu, continua igual.': ['Still not fixed, same thing.', 'Todavía no se resolvió, sigue igual.'],
  'Meu Outlook não envia e-mails desde hoje cedo, as mensagens ficam na caixa de saída.': ['My Outlook hasn\'t sent emails since this morning, messages stay in the outbox.', 'Mi Outlook no envía correos desde temprano, los mensajes se quedan en la bandeja de salida.'],
  '+ imagem anexada': ['+ image attached', '+ imagen adjunta'], 'útil': ['helpful', 'útil'], 'não útil': ['not helpful', 'no útil'],
});

P(/^Olá, (.+)\. Como posso ajudar\?$/, 'Hi, $1. How can I help?', 'Hola, $1. ¿En qué puedo ayudarte?');
P(/^Assistente de TI da (.+)$/, 'IT assistant at $1', 'Asistente de TI de $1');
P(/^Assistente de suporte de TI da (.+) · versão (.+)$/, 'IT support assistant at $1 · version $2', 'Asistente de soporte de TI de $1 · versión $2');
P(/^Demonstração com dados fictícios · Hackathon (.+)$/, 'Demo with fictitious data · Hackathon $1', 'Demostración con datos ficticios · Hackathon $1');
P(/^(\d+) referências$/, '$1 references', '$1 referencias');
P(/^(.+) está digitando…$/, '$1 is typing…', '$1 está escribiendo…');
P(/^Sincronizado com ServiceNow · (.+)$/, 'Synced with ServiceNow · $1', 'Sincronizado con ServiceNow · $1');
P(/^· (\d+) pessoas afetadas$/, '· $1 people affected', '· $1 personas afectadas');
P(/^(\d+)h (\d+)min restantes$/, '$1h $2min left', 'quedan $1h $2min');
P(/^(\d+) min restantes$/, '$1 min left', 'quedan $1 min');
P(/^Conversar com (.+)$/, 'Chat with $1', 'Chatear con $1');
P(/^Escreva uma mensagem para (.+)…$/, 'Write a message to $1…', 'Escribe un mensaje a $1…');
P(/^(.+) assumiu seu chamado$/, '$1 picked up your ticket', '$1 tomó tu ticket');
P(/^(.+) comentou no (INC\d+)$/, '$1 commented on $2', '$1 comentó en $2');
P(/^(.+) comentou: “([\s\S]+)$/, '$1 commented: “$2', '$1 comentó: “$2');
P(/^(INC\d+) · (.+)$/, '$1 · $2', '$1 · $2');
P(/^Sobre o (INC\d+)$/, 'About $1', 'Sobre el $1');
P(/^Atualização · (INC\d+)$/, 'Update · $1', 'Actualización · $1');
P(/^Chamado aberto, (.+)!$/, 'Ticket opened, $1!', '¡Ticket abierto, $1!');
P(/^Boa, (.+)! Problema resolvido\.$/, 'Nice, $1! Problem solved.', '¡Bien, $1! Problema resuelto.');
P(/^Conta desbloqueada, (.+)!$/, 'Account unlocked, $1!', '¡Cuenta desbloqueada, $1!');
P(/^Resolvido em (\d+)min (\d+)s$/, 'Solved in $1min $2s', 'Resuelto en $1min $2s');
P(/^Resolvido em (\d+) segundos$/, 'Solved in $1 seconds', 'Resuelto en $1 segundos');
P(/^Resolvido em (\d+) min$/, 'Solved in $1 min', 'Resuelto en $1 min');
P(/^(KB\d+) marcado como útil$/, '$1 marked as helpful', '$1 marcado como útil');
P(/^(INC\d+) registrado$/, '$1 logged', '$1 registrado');
P(/^(.+) · obrigado!$/, '$1 · thank you!', '$1 · ¡gracias!');
P(/^(KB\d+) · (\d+)% acharam útil$/, '$1 · $2% found it helpful', '$1 · $2% lo encontró útil');
P(/^(\d+) colegas$/, '$1 colleagues', '$1 colegas');
P(/^relataram o mesmo problema nos últimos (\d+) minutos\. A equipe já está trabalhando no incidente$/, 'reported the same issue in the last $1 minutes. The team is already working on incident', 'reportaron el mismo problema en los últimos $1 minutos. El equipo ya está trabajando en el incidente');
P(/^Print do erro \((.+)\)$/, 'Error screenshot ($1)', 'Captura del error ($1)');
P(/^Vinculando ao (.+)$/, 'Linking to $1', 'Vinculando al $1');
P(/^Encaminhando para (.+)$/, 'Routing to $1', 'Derivando a $1');
P(/^Enviado para o chamado (INC\d+) · (.+) vê no ServiceNow$/, 'Sent to ticket $1 · $2 sees it in ServiceNow', 'Enviado al ticket $1 · $2 lo ve en ServiceNow');
P(/^Oi, (.+)! Estou por aqui\. Conseguiu testar\?$/, 'Hi $1! I\'m here. Were you able to test?', '¡Hola, $1! Estoy por aquí. ¿Pudiste probar?');
P(/^Os outros (\d+) colegas afetados também foram avisados automaticamente\.$/, 'The other $1 affected colleagues were notified automatically too.', 'Los otros $1 colegas afectados también fueron avisados automáticamente.');
P(/^e avisei o (.+)\. Ele volta a falar com você por aqui\.$/, 'and let $1 know. He\'ll get back to you here.', 'y avisé a $1. Te va a responder por aquí.');
P(/^Obrigado pela avaliação, (.+)! Estou por aqui se precisar de mais alguma coisa\. 💜$/, 'Thanks for the rating, $1! I\'m here if you need anything else. 💜', '¡Gracias por la calificación, $1! Aquí estoy si necesitas algo más. 💜');
P(/^(.+) · Atualizado há 12 dias · (.+) visualizações$/, '$1 · Updated 12 days ago · $2 views', '$1 · Actualizado hace 12 días · $2 visitas');
P(/^(\d+)% das pessoas acharam útil$/, '$1% of people found it helpful', 'El $1% de las personas lo encontró útil');
P(/^Situação descrita em chamados recorrentes de (.+)\. Siga os passos abaixo antes de abrir um chamado\.$/, 'Issue reported in recurring $1 tickets. Follow the steps below before opening a ticket.', 'Situación descrita en tickets recurrentes de $1. Sigue los pasos de abajo antes de abrir un ticket.');

// pensamentos / resumos (texto com **negrito**)
P(/^Li o print: \*\*erro (.+)\*\*$/, 'Read the screenshot: **error $1**', 'Leí la captura: **error $1**');
P(/^Assunto identificado: \*\*(.+)\*\*$/, 'Topic identified: **$1**', 'Tema identificado: **$1**');
P(/^Encontrei \*\*(\d+) artigos\*\* na base do ServiceNow$/, 'Found **$1 articles** in the ServiceNow knowledge base', 'Encontré **$1 artículos** en la base de ServiceNow');
P(/^Leu o print e pesquisou na base ServiceNow · (\d+) fontes$/, 'Read the screenshot and searched ServiceNow · $1 sources', 'Leyó la captura y buscó en ServiceNow · $1 fuentes');
P(/^Pesquisou na base ServiceNow · (\d+) fontes$/, 'Searched the ServiceNow knowledge base · $1 sources', 'Buscó en la base de ServiceNow · $1 fuentes');
P(/^\*\*(\d+) tentativas\*\* registradas$/, '**$1 attempts** logged', '**$1 intentos** registrados');
P(/^Verificou o ServiceNow · incidente (.+) encontrado$/, 'Checked ServiceNow · incident $1 found', 'Revisó ServiceNow · incidente $1 encontrado');

// ---------------------------------------------------------------- console de integração (notas)
D({
  'Integração ao vivo': ['Live integration', 'Integración en vivo'], 'ao vivo': ['live', 'en vivo'],
  'chamadas': ['calls', 'llamadas'], 'sucesso': ['success', 'éxito'], 'latência média': ['avg latency', 'latencia media'],
  'Minimizar (I)': ['Minimize (I)', 'Minimizar (I)'], 'IA generativa': ['Generative AI', 'IA generativa'],
  'RAG · visão · guardrails': ['RAG · vision · guardrails', 'RAG · visión · guardrails'],
  'RAG · visão': ['RAG · vision', 'RAG · visión'],
  'Fixar na lateral (não cobre a tela)': ['Dock to the side (doesn\'t cover the screen)', 'Fijar al costado (no tapa la pantalla)'],
  'Modo compacto (flutuante)': ['Compact mode (floating)', 'Modo compacto (flotante)'],
  'Posição do painel': ['Panel position', 'Posición del panel'],
  'Arquitetura: Teams, Atlas, ServiceNow e IA': ['Architecture: Teams, Atlas, ServiceNow and AI', 'Arquitectura: Teams, Atlas, ServiceNow e IA'],
  'Interação **IMS0004821** registrada · canal Microsoft Teams': ['Interaction **IMS0004821** logged · Microsoft Teams channel', 'Interacción **IMS0004821** registrada · canal Microsoft Teams'],
  'Resposta gerada **apenas** com os artigos encontrados (RAG) · guardrails ok': ['Answer generated **only** from the articles found (RAG) · guardrails ok', 'Respuesta generada **solo** con los artículos encontrados (RAG) · guardrails ok'],
  'Adaptive Card 1.5 enviado com **streaming**': ['Adaptive Card 1.5 sent with **streaming**', 'Adaptive Card 1.5 enviada con **streaming**'],
  'Interação encerrada · **resolvida por autoatendimento**': ['Interaction closed · **solved by self-service**', 'Interacción cerrada · **resuelta por autoservicio**'],
  'Nenhum incidente ativo para este item': ['No active incident for this item', 'Ningún incidente activo para este elemento'],
  'Card do chamado enviado (atualizável)': ['Ticket card sent (updatable)', 'Tarjeta del ticket enviada (actualizable)'],
  'Business Rule → Outbound REST para o Atlas': ['Business Rule → Outbound REST to Atlas', 'Business Rule → Outbound REST hacia Atlas'],
  'Mensagem **proativa** + notificação no feed de Atividade': ['**Proactive** message + Activity feed notification', 'Mensaje **proactivo** + notificación en Actividad'],
  'Comentário adicional (visível ao cliente)': ['Additional comment (visible to caller)', 'Comentario adicional (visible para el cliente)'],
  'Comentário entregue no chat do Atlas': ['Comment delivered in the Atlas chat', 'Comentario entregado en el chat de Atlas'],
  'Transcrição do chat será sincronizada no registro': ['Chat transcript will sync to the record', 'La transcripción del chat se sincronizará en el registro'],
  'Mensagem do chat Teams sincronizada no chamado': ['Teams chat message synced to the ticket', 'Mensaje del chat de Teams sincronizado en el ticket'],
  'Pesquisa de satisfação **ASMT0019324** gerada': ['Satisfaction survey **ASMT0019324** created', 'Encuesta de satisfacción **ASMT0019324** generada'],
  'Resolução + pesquisa de satisfação no chat': ['Resolution + satisfaction survey in chat', 'Resolución + encuesta de satisfacción en el chat'],
  'Notificação de MFA enviada ao **Microsoft Authenticator**': ['MFA notification sent to **Microsoft Authenticator**', 'Notificación de MFA enviada a **Microsoft Authenticator**'],
  'Identidade confirmada com **2º fator**': ['Identity confirmed with **2nd factor**', 'Identidad confirmada con **2.º factor**'],
  'Flow Designer · execução **FLW0019427** iniciada': ['Flow Designer · run **FLW0019427** started', 'Flow Designer · ejecución **FLW0019427** iniciada'],
  'Spoke do Entra ID: **conta desbloqueada**': ['Entra ID spoke: **account unlocked**', 'Spoke de Entra ID: **cuenta desbloqueada**'],
  '**2 dispositivos** com a senha antiga desconectados': ['**2 devices** with the old password signed out', '**2 dispositivos** con la contraseña antigua desconectados'],
  'Now Assist redigiu a resposta com base no incidente pai': ['Now Assist drafted the reply based on the parent incident', 'Now Assist redactó la respuesta según el incidente padre'],
  'Nota interna (não enviada ao Teams)': ['Internal note (not sent to Teams)', 'Nota interna (no enviada a Teams)'],
  'MFA aprovado · number matching': ['MFA approved · number matching', 'MFA aprobado · number matching'],
});
P(/^Eventos reais da demonstração · (.+)$/, 'Real demo events · $1', 'Eventos reales de la demo · $1');
P(/^Mensagem de \*\*(.+?)\*\*( \+ imagem anexada)? · identidade verificada pelo Entra ID$/, 'Message from **$1**$2 · identity verified by Entra ID', 'Mensaje de **$1**$2 · identidad verificada por Entra ID');
P(/^Texto lido na imagem: \*\*(.+?)\*\* · “Não foi possível conectar ao servidor de envio \(SMTP\)”$/, 'Text read from image: **$1** · “Couldn\'t connect to the outgoing (SMTP) server”', 'Texto leído en la imagen: **$1** · “No se pudo conectar al servidor de envío (SMTP)”');
P(/^Intenção: \*\*(.+?)\*\* · confiança 0,94 · dados pessoais mascarados$/, 'Intent: **$1** · confidence 0.94 · personal data masked', 'Intención: **$1** · confianza 0,94 · datos personales enmascarados');
P(/^\*\*(\d+) artigos\*\* relevantes · melhor resultado (.+)$/, '**$1 relevant articles** · top result $2', '**$1 artículos** relevantes · mejor resultado $2');
P(/^Feedback \*\*(.+?)\*\* registrado para a resposta$/, 'Feedback **$1** recorded for the answer', 'Feedback **$1** registrado para la respuesta');
P(/^Artigo (KB\d+) avaliado como \*\*útil\*\*$/, 'Article $1 rated **helpful**', 'Artículo $1 calificado como **útil**');
P(/^Artigo (KB\d+) aberto pelo usuário$/, 'Article $1 opened by the user', 'Artículo $1 abierto por el usuario');
P(/^Incidente em massa encontrado: \*\*(.+?)\*\* · (\d+) relatos$/, 'Major incident found: **$1** · $2 reports', 'Incidente masivo encontrado: **$1** · $2 reportes');
P(/^Predictive Intelligence: \*\*(.+?)\*\* · (.+) · 91%$/, 'Predictive Intelligence: **$1** · $2 · 91%', 'Predictive Intelligence: **$1** · $2 · 91%');
P(/^Incidente \*\*(.+?)\*\* criado · (.+)$/, 'Incident **$1** created · $2', 'Incidente **$1** creado · $2');
P(/^Histórico anexado · (\d+) mensagens$/, 'History attached · $1 messages', 'Historial adjunto · $1 mensajes');
P(/^Print anexado · código \*\*(.+?)\*\* registrado no chamado$/, 'Screenshot attached · code **$1** logged in the ticket', 'Captura adjunta · código **$1** registrado en el ticket');
P(/^Vinculado ao incidente principal \*\*(.+?)\*\*$/, 'Linked to major incident **$1**', 'Vinculado al incidente principal **$1**');
P(/^Regra de atribuição: \*\*(.+?)\*\* · SLA (.+) iniciado$/, 'Assignment rule: **$1** · $2 SLA started', 'Regla de asignación: **$1** · SLA de $2 iniciado');
P(/^Resposta de (.+) adicionada ao (INC\d+)$/, 'Reply from $1 added to $2', 'Respuesta de $1 agregada al $2');
P(/^chat Teams vinculado ao (INC\d+)$/, 'Teams chat linked to $1', 'chat de Teams vinculado al $1');
P(/^(INC\d+) reaberto$/, '$1 reopened', '$1 reabierto');
P(/^Pesquisa respondida: \*\*(\d)\/5\*\*(.*)$/, 'Survey answered: **$1/5**$2', 'Encuesta respondida: **$1/5**$2');
P(/^\*\*(INC\d+)\*\* registrado e resolvido automaticamente \(para métricas\)$/, '**$1** logged and auto-resolved (for metrics)', '**$1** registrado y resuelto automáticamente (para métricas)');
P(/^Áudio transcrito: “([\s\S]+)”$/, 'Audio transcribed: “$1”', 'Audio transcrito: “$1”');

// ---------------------------------------------------------------- ServiceNow
D({
  'Pesquisar': ['Search', 'Buscar'], 'Incidentes · Minha equipe': ['Incidents · My team', 'Incidentes · Mi equipo'],
  'Mensageria & Colaboração': ['Messaging & Collaboration', 'Mensajería y Colaboración'],
  'Ativos': ['Active', 'Activos'], 'Não atribuídos': ['Unassigned', 'Sin asignar'], 'Meus': ['Mine', 'Míos'], 'Lista': ['List', 'Lista'],
  'Incidente em massa': ['Major incident', 'Incidente masivo'], 'Atribuir a mim': ['Assign to me', 'Asignarme'], 'Resolver': ['Resolve', 'Resolver'],
  'Comunicar afetados': ['Notify affected', 'Comunicar a afectados'], 'Detectado pelo Atlas': ['Detected by Atlas', 'Detectado por Atlas'],
  'Código de resolução': ['Resolution code', 'Código de resolución'], 'Solução aplicada': ['Fix applied', 'Solución aplicada'],
  'Resolvido pelo incidente pai': ['Resolved by parent incident', 'Resuelto por el incidente padre'], 'Solução de contorno': ['Workaround', 'Solución alternativa'],
  'Notas de resolução': ['Resolution notes', 'Notas de resolución'], 'Usuário confirmou a solução no Teams': ['User confirmed the fix in Teams', 'El usuario confirmó la solución en Teams'],
  'Cancelar': ['Cancel', 'Cancelar'], 'Confirmar resolução': ['Confirm resolution', 'Confirmar resolución'],
  'Detalhes': ['Details', 'Detalles'], 'Atividades': ['Activity', 'Actividades'],
  'Comentários adicionais': ['Additional comments', 'Comentarios adicionales'], '(cliente vê no Teams)': ['(caller sees it in Teams)', '(el cliente lo ve en Teams)'],
  'Notas de trabalho': ['Work notes', 'Notas de trabajo'],
  'Escreva uma mensagem para o solicitante…': ['Write a message to the caller…', 'Escribe un mensaje para el solicitante…'],
  'Sugerir resposta': ['Suggest reply', 'Sugerir respuesta'], 'Publicar': ['Post', 'Publicar'],
  'Número': ['Number', 'Número'], 'Solicitante': ['Caller', 'Solicitante'], 'Canal': ['Channel', 'Canal'], 'Estado': ['State', 'Estado'],
  'Subcategoria': ['Subcategory', 'Subcategoría'], 'Item de configuração': ['Configuration item', 'Elemento de configuración'],
  'Impacto': ['Impact', 'Impacto'], 'Urgência': ['Urgency', 'Urgencia'], 'Grupo de atribuição': ['Assignment group', 'Grupo de asignación'],
  'Atribuído a': ['Assigned to', 'Asignado a'], 'Incidente pai': ['Parent incident', 'Incidente padre'], 'Base usada': ['Knowledge used', 'Base utilizada'],
  'Incidentes filhos': ['Child incidents', 'Incidentes hijos'], 'Gestor do incidente': ['Incident manager', 'Gestor del incidente'],
  'Atlas (detecção automática)': ['Atlas (automatic detection)', 'Atlas (detección automática)'],
  'Detecção automática · Atlas': ['Automatic detection · Atlas', 'Detección automática · Atlas'],
  'Alta': ['High', 'Alta'], 'Média': ['Medium', 'Media'], 'Equipe Mensageria': ['Messaging team', 'Equipo de Mensajería'],
  'Resumo do Now Assist': ['Now Assist summary', 'Resumen de Now Assist'], 'Próximo passo sugerido': ['Suggested next step', 'Próximo paso sugerido'],
  'Confirmar a correção do incidente principal e pedir novo teste pelo Teams.': ['Confirm the major incident fix and ask for a new test via Teams.', 'Confirmar la corrección del incidente principal y pedir una nueva prueba por Teams.'],
  'Validar a causa com diagnóstico remoto e pedir novo teste pelo Teams.': ['Validate the cause with remote diagnostics and ask for a new test via Teams.', 'Validar la causa con diagnóstico remoto y pedir una nueva prueba por Teams.'],
  '● Disponível no Teams': ['● Available in Teams', '● Disponible en Teams'], 'Iniciar chat no Teams': ['Start Teams chat', 'Iniciar chat en Teams'],
  'Artigo usado pelo Atlas': ['Article used by Atlas', 'Artículo usado por Atlas'], 'Não resolveu neste caso': ['Didn\'t solve this case', 'No resolvió este caso'],
  'Incidente principal': ['Major incident', 'Incidente principal'], 'Detecção do Atlas': ['Atlas detection', 'Detección de Atlas'],
  'Agrupamento automático de conversas no Teams com o mesmo sintoma (“e-mails presos na Caixa de Saída”), todas ligadas ao CI': ['Automatic grouping of Teams chats with the same symptom (“emails stuck in the Outbox”), all tied to CI', 'Agrupación automática de conversaciones en Teams con el mismo síntoma (“correos atascados en la Bandeja de salida”), todas ligadas al CI'],
  'Comunicação': ['Communication', 'Comunicación'], 'Novo incidente via Teams:': ['New incident via Teams:', 'Nuevo incidente vía Teams:'],
  'Enviado pelo Teams · texto lido pela IA:': ['Sent from Teams · text read by AI:', 'Enviado desde Teams · texto leído por IA:'],
  'Sem atividades.': ['No activity.', 'Sin actividad.'], 'Sistema': ['System', 'Sistema'],
  'Comentário adicional': ['Additional comment', 'Comentario adicional'], 'Nota de trabalho': ['Work note', 'Nota de trabajo'],
  'Chat no Teams': ['Teams chat', 'Chat en Teams'], 'Anexo': ['Attachment', 'Adjunto'], 'Anexo · imagem': ['Attachment · image', 'Adjunto · imagen'],
  'Atlas (integração)': ['Atlas (integration)', 'Atlas (integración)'],
  'Usuário confirmou que o problema foi resolvido. Sugestão: **resolver o chamado**.': ['User confirmed the issue is fixed. Suggestion: **resolve the ticket**.', 'El usuario confirmó que el problema se resolvió. Sugerencia: **resolver el ticket**.'],
  'Usuário confirmou a solução no chat. Sugestão: **resolver o chamado**.': ['User confirmed the fix in chat. Suggestion: **resolve the ticket**.', 'El usuario confirmó la solución en el chat. Sugerencia: **resolver el ticket**.'],
  'Estado alterado para **Resolvido** · Código: Solução aplicada': ['State changed to **Resolved** · Code: Fix applied', 'Estado cambiado a **Resuelto** · Código: Solución aplicada'],
  'Chamado **reaberto** pelo usuário via Teams': ['Ticket **reopened** by the user via Teams', 'Ticket **reabierto** por el usuario vía Teams'],
  'Filho vinculado: **INC0010230** (via Atlas · Teams)': ['Child linked: **INC0010230** (via Atlas · Teams)', 'Hijo vinculado: **INC0010230** (vía Atlas · Teams)'],
  'Conector de saída do Exchange Online com fila acumulada. Aplicando correção com a Microsoft.': ['Exchange Online outbound connector has a growing queue. Applying a fix with Microsoft.', 'El conector de salida de Exchange Online tiene cola acumulada. Aplicando corrección con Microsoft.'],
  'Incidente em massa **aceito** · Gestor de incidentes: Carla Nunes': ['Major incident **accepted** · Incident manager: Carla Nunes', 'Incidente masivo **aceptado** · Gestora del incidente: Carla Nunes'],
  '**Atlas** detectou 9 conversas semelhantes em 15 min sobre envio de e-mails. Proposta de incidente em massa criada.': ['**Atlas** detected 9 similar chats in 15 min about sending email. Major incident proposal created.', '**Atlas** detectó 9 conversaciones similares en 15 min sobre envío de correos. Propuesta de incidente masivo creada.'],
  'Chamado aberto pelo Atlas no Teams': ['Ticket opened by Atlas in Teams', 'Ticket abierto por Atlas en Teams'],
  'Reaberto pelo usuário': ['Reopened by the user', 'Reabierto por el usuario'],
  'Lista de distribuição não recebe mensagens externas': ['Distribution list not receiving external email', 'La lista de distribución no recibe mensajes externos'],
  'Sala de reunião não aparece no agendamento': ['Meeting room missing from scheduling', 'La sala de reuniones no aparece al agendar'],
  'Assinatura corporativa não aparece no Outlook mobile': ['Company signature missing in Outlook mobile', 'La firma corporativa no aparece en Outlook móvil'],
  'Calendário compartilhado não sincroniza': ['Shared calendar not syncing', 'El calendario compartido no sincroniza'],
});
P(/^Incidente · (.+)$/, 'Incident · $1', 'Incidente · $1');
P(/^(.*) · (\d+) filhos$/, '$1 · $2 children', '$1 · $2 hijos');
P(/^Incidente em massa · (\d+) filhos$/, 'Major incident · $1 children', 'Incidente masivo · $1 hijos');
P(/^Aberto às (.+)$/, 'Opened at $1', 'Abierto a las $1');
P(/^SLA de resposta · (P\d)$/, 'Response SLA · $1', 'SLA de respuesta · $1');
P(/^Comunicado enviado no Teams para (\d+) afetados · próxima atualização 10:00$/, 'Notice sent in Teams to $1 affected · next update 10:00', 'Aviso enviado en Teams a $1 afectados · próxima actualización 10:00');
P(/^(INC\d+) · P1 · Em andamento$/, '$1 · P1 · In progress', '$1 · P1 · En curso');
P(/^(\d+) incidentes vinculados$/, '$1 linked incidents', '$1 incidentes vinculados');
P(/^Relatos a cada 5 min · último às (.+)$/, 'Reports every 5 min · last at $1', 'Reportes cada 5 min · último a las $1');
P(/^Mensagem proativa enviada pelo Atlas para os (\d+) afetados no Teams\.$/, 'Proactive message sent by Atlas to the $1 affected in Teams.', 'Mensaje proactivo enviado por Atlas a los $1 afectados en Teams.');
P(/^conversa-teams\.txt · (\d+) mensagens com o Atlas$/, 'teams-chat.txt · $1 messages with Atlas', 'chat-teams.txt · $1 mensajes con Atlas');
P(/^Atribuído a \*\*(.+?)\*\* · Estado: Em andamento$/, 'Assigned to **$1** · State: In progress', 'Asignado a **$1** · Estado: En curso');
P(/^(.+) iniciou um chat no \*\*Microsoft Teams\*\* com (.+)$/, '$1 started a **Microsoft Teams** chat with $2', '$1 inició un chat en **Microsoft Teams** con $2');
P(/^Pesquisa de satisfação respondida: \*\*(\d)\/5\*\* · Estado: Encerrado$/, 'Satisfaction survey answered: **$1/5** · State: Closed', 'Encuesta de satisfacción respondida: **$1/5** · Estado: Cerrado');
P(/^Criado em nome de \*\*(.+?)\*\* a partir de uma conversa no \*\*Microsoft Teams\*\*$/, 'Created on behalf of **$1** from a **Microsoft Teams** chat', 'Creado en nombre de **$1** a partir de una conversación en **Microsoft Teams**');
P(/^Atribuído ao grupo \*\*(.+?)\*\* \(regra: CI (.+)\)$/, 'Assigned to group **$1** (rule: CI $2)', 'Asignado al grupo **$1** (regla: CI $2)');
P(/^\*\*(.+?)\*\* assumiu o chamado$/, '**$1** picked up the ticket', '**$1** tomó el ticket');
P(/^Resolvido por \*\*(.+?)\*\*$/, 'Resolved by **$1**', 'Resuelto por **$1**');
P(/^Avaliado com (\d)\/5 e encerrado$/, 'Rated $1/5 and closed', 'Calificado con $1/5 y cerrado');

// ---------------------------------------------------------------- painel do gestor
D({
  'Performance Analytics · Suporte de TI': ['Performance Analytics · IT Support', 'Performance Analytics · Soporte de TI'],
  'Atlas no Teams · visão do gestor': ['Atlas in Teams · manager view', 'Atlas en Teams · vista del gestor'],
  '30 dias': ['30 days', '30 días'], 'Trimestre': ['Quarter', 'Trimestre'], 'Atualizando ao vivo': ['Live updating', 'Actualizando en vivo'],
  'Resolvidos sem abrir chamado': ['Solved without a ticket', 'Resueltos sin abrir ticket'],
  '% de atendimentos no Teams resolvidos pelo Atlas · últimos 30 dias': ['% of Teams cases solved by Atlas · last 30 days', '% de atenciones en Teams resueltas por Atlas · últimos 30 días'],
  'Incidente em massa ativo': ['Active major incident', 'Incidente masivo activo'],
  'Detectado automaticamente pelo Atlas': ['Automatically detected by Atlas', 'Detectado automáticamente por Atlas'],
  'Principais assuntos hoje': ['Top topics today', 'Principales temas hoy'], 'Atendimentos por tema': ['Cases by topic', 'Atenciones por tema'],
  'Canal de entrada dos chamados': ['Ticket intake channel', 'Canal de entrada de los tickets'], '% dos atendimentos · 30 dias': ['% of cases · 30 days', '% de las atenciones · 30 días'],
  'Agora no Teams': ['Now in Teams', 'Ahora en Teams'], 'Últimos atendimentos': ['Latest cases', 'Últimas atenciones'],
  'Resolvidos sem chamado': ['Solved without a ticket', 'Resueltos sin ticket'], 'Atendimentos no Teams hoje': ['Teams cases today', 'Atenciones en Teams hoy'],
  'Tempo até 1ª resposta': ['Time to first response', 'Tiempo hasta la 1.ª respuesta'], 'Horas do suporte economizadas': ['Support hours saved', 'Horas de soporte ahorradas'],
  'Satisfação (CSAT)': ['Satisfaction (CSAT)', 'Satisfacción (CSAT)'], '▲ 23% vs. média diária': ['▲ 23% vs. daily average', '▲ 23% vs. promedio diario'],
  'no mês · ≈ 2 analistas': ['this month · ≈ 2 analysts', 'en el mes · ≈ 2 analistas'],
  'resolvidos sem chamado': ['solved without a ticket', 'resueltos sin ticket'],
  'Taxa de resolução sem chamado subiu de 38% para 64% em 30 dias': ['Self-resolution rate rose from 38% to 64% in 30 days', 'La tasa de resolución sin ticket subió del 38% al 64% en 30 días'],
  'E-mail e Outlook': ['Email & Outlook', 'Correo y Outlook'], 'Acessos e senhas': ['Access & passwords', 'Accesos y contraseñas'], 'Rede e VPN': ['Network & VPN', 'Red y VPN'],
  'Computador': ['Computer', 'Computadora'], 'Impressão': ['Printing', 'Impresión'],
  'Portal de serviços': ['Service portal', 'Portal de servicios'], 'E-mail': ['Email', 'Correo'], 'Telefone': ['Phone', 'Teléfono'],
  'colaboradores afetados': ['employees affected', 'colaboradores afectados'], 'vinculados automaticamente pelo Atlas': ['auto-linked by Atlas', 'vinculados automáticamente por Atlas'],
  'Detectado às 09:30 a partir de 9 conversas parecidas': ['Detected at 09:30 from 9 similar chats', 'Detectado a las 09:30 a partir de 9 conversaciones parecidas'],
  'Incidente em massa detectado · Exchange Online': ['Major incident detected · Exchange Online', 'Incidente masivo detectado · Exchange Online'],
  'Redefinição de senha': ['Password reset', 'Restablecer contraseña'], 'Impressora offline': ['Printer offline', 'Impresora sin conexión'],
});
P(/^▲ (.+) p\.p\. vs\. mês anterior$/, '▲ $1 pts vs. last month', '▲ $1 p.p. vs. mes anterior');
P(/^antes: (\d+) min pelo portal$/, 'before: $1 min via portal', 'antes: $1 min por el portal');
P(/^(.+) avaliações$/, '$1 ratings', '$1 calificaciones');
P(/^-(\d+)d$/, '-$1d', '-$1d');
P(/^Há (\d+) dias$/, '$1 days ago', 'Hace $1 días');
P(/^Comunicado proativo enviado no Teams para (\d+) pessoas$/, 'Proactive notice sent in Teams to $1 people', 'Aviso proactivo enviado en Teams a $1 personas');
P(/^≈ (\d+) min de triagem evitados$/, '≈ $1 min of triage avoided', '≈ $1 min de triaje evitados');
P(/^Iniciou atendimento · (.+)$/, 'Started a case · $1', 'Inició atención · $1');
P(/^Resolveu sozinh[oa] · (.+)$/, 'Self-solved · $1', 'Lo resolvió solo/a · $1');
P(/^Chamado (INC\d+) aberto pelo Atlas$/, 'Ticket $1 opened by Atlas', 'Ticket $1 abierto por Atlas');
P(/^Chamado (INC\d+) · vinculado ao (INC\d+)$/, 'Ticket $1 · linked to $2', 'Ticket $1 · vinculado al $2');
P(/^(INC\d+) vinculado ao (INC\d+)$/, '$1 linked to $2', '$1 vinculado al $2');
P(/^Resolveu (INC\d+) em (\d+) min$/, 'Resolved $1 in $2 min', 'Resolvió $1 en $2 min');
P(/^Avaliou o atendimento: (\d)\/5$/, 'Rated the support: $1/5', 'Calificó la atención: $1/5');
P(/^Resolveu automaticamente · desbloqueio de conta em (\d+) s$/, 'Auto-solved · account unlock in $1 s', 'Resolvió automáticamente · desbloqueo de cuenta en $1 s');

// ---------------------------------------------------------------- antes × depois
D({
  'Do formulário': ['From forms', 'Del formulario'], 'à conversa.': ['to conversation.', 'a la conversación.'],
  'O mesmo problema —': ['The same problem —', 'El mismo problema —'], '“meu Outlook não envia e-mails”': ['“my Outlook won\'t send emails”', '“mi Outlook no envía correos”'],
  '— antes e depois do Atlas.': ['— before and after Atlas.', '— antes y después de Atlas.'],
  'Hoje · Portal de serviços': ['Today · Service portal', 'Hoy · Portal de servicios'], 'Relatar um problema': ['Report an issue', 'Reportar un problema'],
  'Todos os campos com * são obrigatórios': ['All fields marked * are required', 'Todos los campos con * son obligatorios'],
  'Telefone de contato': ['Contact phone', 'Teléfono de contacto'], 'Localização': ['Location', 'Ubicación'], 'Andar / sala': ['Floor / room', 'Piso / sala'],
  'Descrição curta': ['Short description', 'Descripción corta'], 'Descrição detalhada': ['Detailed description', 'Descripción detallada'],
  'Já tentou algo?': ['Tried anything?', '¿Ya intentaste algo?'], 'Anexos': ['Attachments', 'Adjuntos'],
  'Selecione…': ['Select…', 'Selecciona…'], '🔍 Pesquisar CMDB…': ['🔍 Search CMDB…', '🔍 Buscar CMDB…'],
  'Preencha os campos obrigatórios': ['Fill in the required fields', 'Completa los campos obligatorios'], 'Enviar': ['Submit', 'Enviar'],
  'Sai do Teams e procura o portal': ['Leaves Teams to find the portal', 'Sale de Teams y busca el portal'],
  'Não sabe a categoria nem o “item de configuração”': ['Doesn\'t know the category or the “configuration item”', 'No sabe la categoría ni el “elemento de configuración”'],
  'O técnico liga de volta para perguntar tudo de novo': ['The technician calls back to ask everything again', 'El técnico llama para preguntar todo de nuevo'],
  'campos obrigatórios': ['required fields', 'campos obligatorios'], 'para abrir o chamado': ['to open the ticket', 'para abrir el ticket'],
  'até a 1ª resposta': ['to first response', 'hasta la 1.ª respuesta'], 'resolvidos sem chamado ': ['solved without a ticket', 'resueltos sin ticket'], 'formulários': ['forms', 'formularios'],
  'Com o Atlas · Microsoft Teams': ['With Atlas · Microsoft Teams', 'Con Atlas · Microsoft Teams'],
  'Meu Outlook não envia e-mails. Aparece esse erro 👆': ['My Outlook won\'t send emails. I get this error 👆', 'Mi Outlook no envía correos. Me aparece este error 👆'],
  'Li o print: erro 0x800CCC0E.': ['Read the screenshot: error 0x800CCC0E.', 'Leí la captura: error 0x800CCC0E.'],
  '1. Confira o modo offline': ['1. Check offline mode', '1. Revisa el modo sin conexión'], '· 2. Teste no navegador': ['· 2. Test in the browser', '· 2. Prueba en el navegador'],
  'KB0012389 · Base ServiceNow': ['KB0012389 · ServiceNow KB', 'KB0012389 · Base ServiceNow'], 'INC0010248 aberto': ['INC0010248 opened', 'INC0010248 abierto'],
  '14 colegas com o mesmo problema · já vinculado': ['14 colleagues with the same issue · already linked', '14 colegas con el mismo problema · ya vinculado'],
  'Mensageria já recebeu todo o contexto': ['Messaging already has the full context', 'Mensajería ya recibió todo el contexto'],
  'Pede ajuda onde já trabalha': ['Asks for help where they already work', 'Pide ayuda donde ya trabaja'],
  'A IA lê o print e preenche tudo sozinha': ['AI reads the screenshot and fills everything in', 'La IA lee la captura y completa todo sola'],
  'O técnico começa sabendo o que fazer': ['The technician starts knowing what to do', 'El técnico empieza sabiendo qué hacer'],
  'Ver ao vivo': ['See it live', 'Ver en vivo'], 'ou aperte': ['or press', 'o presiona'], 'para a apresentação automática': ['for the automatic presentation', 'para la presentación automática'],
});

// ---------------------------------------------------------------- barra do apresentador
D({
  'Apresentar': ['Present', 'Presentar'], 'Pausar': ['Pause', 'Pausar'], 'Continuar': ['Resume', 'Continuar'],
  'Apresentação automática (A)': ['Automatic presentation (A)', 'Presentación automática (A)'],
  'Pausar / continuar (Espaço)': ['Pause / resume (Space)', 'Pausar / continuar (Espacio)'],
  'Parar apresentação (Esc)': ['Stop presentation (Esc)', 'Detener presentación (Esc)'], 'Escolher cena': ['Choose scene', 'Elegir escena'],
  'Cena principal': ['Main scene', 'Escena principal'], 'Print do erro → chamado → ServiceNow → gestor': ['Error screenshot → ticket → ServiceNow → manager', 'Captura del error → ticket → ServiceNow → gestor'],
  'Cena extra: desbloqueio automático': ['Extra scene: automatic unlock', 'Escena extra: desbloqueo automático'],
  'O Atlas resolve sozinho com MFA, sem técnico': ['Atlas solves it alone with MFA, no technician', 'Atlas lo resuelve solo con MFA, sin técnico'],
  'Antes/Depois': ['Before/After', 'Antes/Después'], 'Lado a lado': ['Side by side', 'Lado a lado'], 'Gestor': ['Manager', 'Gestor'],
  'Som e música (M)': ['Sound & music (M)', 'Sonido y música (M)'], 'Música ambiente': ['Background music', 'Música ambiente'],
  'Desligada': ['Off', 'Apagada'], 'Ambiente calmo': ['Calm ambient', 'Ambiente tranquilo'], 'pad suave, ideal para falar por cima': ['soft pad, great to talk over', 'pad suave, ideal para hablar encima'],
  'Tech suave': ['Soft tech', 'Tech suave'], 'batida leve e arpejo': ['light beat and arpeggio', 'ritmo suave y arpegio'],
  'Efeitos sonoros (notificações)': ['Sound effects (notifications)', 'Efectos de sonido (notificaciones)'],
  'Integração ao vivo (I)': ['Live integration (I)', 'Integración en vivo (I)'], 'Tema claro/escuro (D)': ['Light/dark theme (D)', 'Tema claro/oscuro (D)'],
  'Reiniciar demo (R)': ['Restart demo (R)', 'Reiniciar demo (R)'], 'Atalhos (?)': ['Shortcuts (?)', 'Atajos (?)'],
  'Ocultar barra (H)': ['Hide bar (H)', 'Ocultar barra (H)'], 'Mostrar controles (H)': ['Show controls (H)', 'Mostrar controles (H)'], 'Controles': ['Controls', 'Controles'],
  'Atalhos da apresentação': ['Presentation shortcuts', 'Atajos de la presentación'],
  'Apresentação automática · cena principal': ['Automatic presentation · main scene', 'Presentación automática · escena principal'],
  'Cena extra · desbloqueio automático de conta': ['Extra scene · automatic account unlock', 'Escena extra · desbloqueo automático de cuenta'],
  'Pausar / continuar a apresentação': ['Pause / resume the presentation', 'Pausar / continuar la presentación'],
  'Parar a apresentação automática': ['Stop the automatic presentation', 'Detener la presentación automática'],
  'Antes/Depois · Teams · Lado a lado · ServiceNow · Gestor': ['Before/After · Teams · Side by side · ServiceNow · Manager', 'Antes/Después · Teams · Lado a lado · ServiceNow · Gestor'],
  'Música ambiente: desligada → calma → tech': ['Background music: off → calm → tech', 'Música ambiente: apagada → tranquila → tech'],
  'Falar com o Atlas por voz (microfone)': ['Talk to Atlas by voice (mic)', 'Hablar con Atlas por voz (micrófono)'],
  'Idioma da demo (na barra de controles)': ['Demo language (in the control bar)', 'Idioma de la demo (en la barra de controles)'],
  'Mostrar/ocultar a integração ao vivo': ['Show/hide live integration', 'Mostrar/ocultar la integración en vivo'],
  'Tema claro/escuro': ['Light/dark theme', 'Tema claro/oscuro'], 'Reiniciar a demo': ['Restart the demo', 'Reiniciar la demo'],
  'Ocultar a barra de controles': ['Hide the control bar', 'Ocultar la barra de controles'], 'Espaço': ['Space', 'Espacio'],
  'Modo manual: clique em tudo normalmente. Dá para anexar print pelo clipe, colar com Ctrl+V ou arrastar uma imagem para o chat.': ['Manual mode: click around normally. You can attach a screenshot with the clip, paste with Ctrl+V or drag an image into the chat.', 'Modo manual: haz clic normalmente. Puedes adjuntar una captura con el clip, pegar con Ctrl+V o arrastrar una imagen al chat.'],
  'Começar apresentação': ['Start presentation', 'Comenzar presentación'],
  '❚❚  Pausado · Espaço para continuar': ['❚❚  Paused · Space to resume', '❚❚  En pausa · Espacio para continuar'],
});
P(/^(.+) · clique ou Enter$/, '$1 · click or Enter', '$1 · clic o Enter');
P(/^(.+) \(([0-9A-Z?])\)$/, '$1 ($2)', '$1 ($2)');

// ---------------------------------------------------------------- dados (assuntos, chamados) — dados no data.js ficam em PT
D({
  'Envio, acesso e configuração': ['Sending, access and setup', 'Envío, acceso y configuración'],
  'Lentidão, erros e equipamentos': ['Slowness, errors and devices', 'Lentitud, errores y equipos'],
  'Rede e conexão': ['Network & connection', 'Red y conexión'], 'Wi-Fi, cabo de rede e VPN': ['Wi-Fi, network cable and VPN', 'Wi-Fi, cable de red y VPN'],
  'Acessos e usuários': ['Access & users', 'Accesos y usuarios'], 'Contas, permissões e senhas': ['Accounts, permissions and passwords', 'Cuentas, permisos y contraseñas'],
  'Outlook não envia e-mails': ['Outlook won\'t send emails', 'Outlook no envía correos'], 'Notebook muito lento': ['Laptop very slow', 'Laptop muy lenta'],
  'VPN não conecta': ['VPN won\'t connect', 'La VPN no conecta'], 'Conta bloqueada': ['Account locked', 'Cuenta bloqueada'],
  // outlook
  'Meu Outlook não envia e-mails desde hoje cedo. As mensagens ficam na Caixa de Saída.': ['My Outlook hasn\'t sent emails since this morning. Messages stay in the Outbox.', 'Mi Outlook no envía correos desde temprano. Los mensajes se quedan en la Bandeja de salida.'],
  'Ainda não resolveu. No Outlook na Web também não consigo enviar.': ['Still not fixed. I can\'t send from Outlook on the web either.', 'Todavía no se resolvió. Tampoco puedo enviar desde Outlook en la web.'],
  'Vamos verificar juntos.': ['Let\'s check it together.', 'Vamos a revisarlo juntos.'],
  'Mensagens presas na Caixa de Saída costumam ser **modo offline** ou **falha de sincronização**. Separei o que resolve a maioria dos casos:': ['Messages stuck in the Outbox are usually **offline mode** or a **sync failure**. Here\'s what fixes most cases:', 'Los mensajes atascados en la Bandeja de salida suelen ser **modo sin conexión** o **falla de sincronización**. Separé lo que resuelve la mayoría de los casos:'],
  'Meu Outlook não envia e-mails desde cedo. Aparece esse erro:': ['My Outlook hasn\'t sent emails since this morning. I get this error:', 'Mi Outlook no envía correos desde temprano. Me aparece este error:'],
  'Erro 0x800CCC0E no Outlook': ['Outlook error 0x800CCC0E', 'Error 0x800CCC0E en Outlook'],
  'O Outlook não consegue falar com o servidor de envio (SMTP). Isso confirma que o problema é no envio, não na sua caixa.': ['Outlook can\'t reach the outgoing (SMTP) server. That confirms the problem is with sending, not your mailbox.', 'Outlook no logra comunicarse con el servidor de envío (SMTP). Eso confirma que el problema está en el envío, no en tu buzón.'],
  'Código: 0x800CCC0E': ['Code: 0x800CCC0E', 'Código: 0x800CCC0E'], 'Pasta: Caixa de Saída (3)': ['Folder: Outbox (3)', 'Carpeta: Bandeja de salida (3)'],
  'O código **0x800CCC0E** indica falha de conexão com o servidor de envio. Separei o que resolve a maioria dos casos:': ['Code **0x800CCC0E** means a connection failure with the outgoing server. Here\'s what fixes most cases:', 'El código **0x800CCC0E** indica una falla de conexión con el servidor de envío. Separé lo que resuelve la mayoría de los casos:'],
  'Confira o modo de conexão': ['Check the connection mode', 'Revisa el modo de conexión'],
  'Na guia **Enviar/Receber**, veja se **Trabalhar Offline** está desativado.': ['In the **Send/Receive** tab, make sure **Work Offline** is turned off.', 'En la pestaña **Enviar/Recibir**, revisa que **Trabajar sin conexión** esté desactivado.'],
  'Teste no navegador': ['Test in the browser', 'Prueba en el navegador'],
  'Abra o **Outlook na Web** e envie um e-mail de teste para você mesmo.': ['Open **Outlook on the web** and send yourself a test email.', 'Abre **Outlook en la web** y envíate un correo de prueba.'],
  'Reinicie o Outlook': ['Restart Outlook', 'Reinicia Outlook'],
  'Feche por completo e abra de novo. A Caixa de Saída será reenviada.': ['Close it completely and reopen it. The Outbox will be resent.', 'Ciérralo por completo y ábrelo de nuevo. La Bandeja de salida se reenviará.'],
  'Outlook: mensagens presas na Caixa de Saída': ['Outlook: messages stuck in the Outbox', 'Outlook: mensajes atascados en la Bandeja de salida'],
  'Como testar o envio pelo Outlook na Web': ['How to test sending from Outlook on the web', 'Cómo probar el envío desde Outlook en la web'],
  'Outlook não envia e-mails (mensagens presas na Caixa de Saída)': ['Outlook won\'t send emails (messages stuck in the Outbox)', 'Outlook no envía correos (mensajes atascados en la Bandeja de salida)'],
  'E-mail e colaboração': ['Email & collaboration', 'Correo y colaboración'], 'Envio de mensagens': ['Sending messages', 'Envío de mensajes'],
  'Modo offline conferido (desativado)': ['Offline mode checked (off)', 'Modo sin conexión revisado (desactivado)'],
  'Teste no Outlook na Web sem sucesso': ['Outlook on the web test failed', 'Prueba en Outlook web sin éxito'],
  'Falha intermitente no envio de e-mails (Exchange Online)': ['Intermittent email sending failure (Exchange Online)', 'Falla intermitente en el envío de correos (Exchange Online)'],
  'Oi, Rafael! Identificamos uma falha no conector de envio do Exchange Online que afetou parte da empresa. A correção já foi aplicada — pode tentar enviar de novo?': ['Hi Rafael! We found a failure in the Exchange Online outbound connector that hit part of the company. The fix is already in — can you try sending again?', '¡Hola, Rafael! Identificamos una falla en el conector de envío de Exchange Online que afectó a parte de la empresa. La corrección ya se aplicó — ¿puedes intentar enviar de nuevo?'],
  'Testei agora e funcionou! Os e-mails saíram da Caixa de Saída. Valeu!': ['Just tested and it worked! The emails left the Outbox. Thanks!', '¡Probé ahora y funcionó! Los correos salieron de la Bandeja de salida. ¡Gracias!'],
  'Causa: falha no conector de saída do Exchange Online (INC0010231). Correção aplicada pela equipe de Mensageria; envio normalizado e confirmado pelo usuário via Teams.': ['Cause: Exchange Online outbound connector failure (INC0010231). Fix applied by the Messaging team; sending back to normal and confirmed by the user via Teams.', 'Causa: falla en el conector de salida de Exchange Online (INC0010231). Corrección aplicada por el equipo de Mensajería; envío normalizado y confirmado por el usuario vía Teams.'],
  // computador
  'Meu notebook está muito lento desde ontem, demora para abrir qualquer programa.': ['My laptop has been very slow since yesterday, any app takes forever to open.', 'Mi laptop está muy lenta desde ayer, tarda en abrir cualquier programa.'],
  'Ainda não resolveu, continua bem lento.': ['Still not fixed, it\'s still really slow.', 'Todavía no se resolvió, sigue muy lenta.'],
  'Vamos deixar ele rápido de novo.': ['Let\'s make it fast again.', 'Vamos a dejarla rápida de nuevo.'],
  'Lentidão repentina costuma vir de **atualização pendente** ou **processo travado**. Tente nesta ordem:': ['Sudden slowness usually comes from a **pending update** or a **stuck process**. Try in this order:', 'La lentitud repentina suele venir de una **actualización pendiente** o un **proceso trabado**. Prueba en este orden:'],
  'Reinicie (de verdade)': ['Restart (for real)', 'Reinicia (de verdad)'],
  'Use **Iniciar › Energia › Reiniciar** — desligar pelo botão não limpa a memória.': ['Use **Start › Power › Restart** — shutting down with the button doesn\'t clear memory.', 'Usa **Inicio › Energía › Reiniciar** — apagar con el botón no limpia la memoria.'],
  'Instale atualizações pendentes': ['Install pending updates', 'Instala actualizaciones pendientes'],
  'Abra o **Centro de Software** e conclua as atualizações marcadas como obrigatórias.': ['Open **Software Center** and finish the updates marked as required.', 'Abre el **Centro de software** y completa las actualizaciones marcadas como obligatorias.'],
  'Veja o Gerenciador de Tarefas': ['Check Task Manager', 'Revisa el Administrador de tareas'],
  'Pressione **Ctrl + Shift + Esc** e encerre apps acima de 80% de CPU.': ['Press **Ctrl + Shift + Esc** and end apps above 80% CPU.', 'Presiona **Ctrl + Shift + Esc** y cierra las apps que usen más del 80% de CPU.'],
  'Computador lento: verificações rápidas': ['Slow computer: quick checks', 'Computadora lenta: verificaciones rápidas'],
  'Usando o Centro de Software': ['Using Software Center', 'Usando el Centro de software'],
  'Notebook com lentidão generalizada': ['Laptop with general slowness', 'Laptop con lentitud generalizada'], 'Desempenho': ['Performance', 'Rendimiento'],
  'Suporte de Campo SP': ['Field Support SP', 'Soporte de Campo SP'], 'Reinício completo': ['Full restart', 'Reinicio completo'],
  'Atualizações do Centro de Software': ['Software Center updates', 'Actualizaciones del Centro de software'],
  'Oi, Rafael! Vi pelo diagnóstico remoto que o disco está quase cheio por causa de um cache corrompido. Já limpei por aqui — pode reiniciar e me dizer se melhorou?': ['Hi Rafael! Remote diagnostics show the disk is almost full because of a corrupted cache. I cleaned it up — can you restart and tell me if it\'s better?', '¡Hola, Rafael! Vi en el diagnóstico remoto que el disco está casi lleno por una caché dañada. Ya la limpié — ¿puedes reiniciar y decirme si mejoró?'],
  'Reiniciei e ficou bem mais rápido. Obrigado!': ['Restarted and it\'s much faster. Thanks!', 'Reinicié y quedó mucho más rápida. ¡Gracias!'],
  'Cache do perfil corrompido ocupando 94% do disco. Limpeza remota realizada; desempenho normalizado e confirmado pelo usuário via Teams.': ['Corrupted profile cache using 94% of the disk. Remote cleanup done; performance back to normal and confirmed by the user via Teams.', 'Caché de perfil dañada ocupando el 94% del disco. Limpieza remota realizada; rendimiento normalizado y confirmado por el usuario vía Teams.'],
  // rede
  'A VPN não conecta, fica em "Conectando..." e depois dá erro.': ['The VPN won\'t connect, it hangs on "Connecting..." and then errors out.', 'La VPN no conecta, se queda en "Conectando..." y luego da error.'],
  'Ainda não resolveu, a VPN continua sem conectar.': ['Still not fixed, the VPN still won\'t connect.', 'Todavía no se resolvió, la VPN sigue sin conectar.'],
  'Vamos colocar a VPN no ar.': ['Let\'s get the VPN back up.', 'Vamos a poner la VPN en línea.'],
  'Esse erro geralmente é **certificado expirado** ou **cliente desatualizado**. Confira:': ['This error is usually an **expired certificate** or an **outdated client**. Check:', 'Ese error suele ser **certificado vencido** o **cliente desactualizado**. Revisa:'],
  'Verifique sua internet': ['Check your internet', 'Verifica tu internet'],
  'Abra qualquer site. Sem internet, a VPN não consegue autenticar.': ['Open any website. Without internet, the VPN can\'t authenticate.', 'Abre cualquier sitio. Sin internet, la VPN no puede autenticarse.'],
  'Renove o certificado': ['Renew the certificate', 'Renueva el certificado'],
  'No **Portal da Empresa**, abra **Dispositivos › Sincronizar**.': ['In **Company Portal**, open **Devices › Sync**.', 'En el **Portal de empresa**, abre **Dispositivos › Sincronizar**.'],
  'Reinicie o cliente VPN': ['Restart the VPN client', 'Reinicia el cliente VPN'],
  'Clique com o botão direito no ícone e escolha **Sair**. Abra de novo.': ['Right-click the icon and choose **Exit**. Open it again.', 'Haz clic derecho en el ícono y elige **Salir**. Ábrelo de nuevo.'],
  'VPN: erro ao conectar': ['VPN: connection error', 'VPN: error al conectar'],
  'Renovar certificado pelo Portal da Empresa': ['Renew certificate via Company Portal', 'Renovar certificado en el Portal de empresa'],
  'VPN não conecta (erro após "Conectando...")': ['VPN won\'t connect (error after "Connecting...")', 'La VPN no conecta (error tras "Conectando...")'],
  'Redes & Segurança': ['Network & Security', 'Redes y Seguridad'], 'Internet verificada': ['Internet checked', 'Internet verificada'],
  'Sincronização do certificado': ['Certificate sync', 'Sincronización del certificado'],
  'Oi, Rafael! Seu certificado de dispositivo estava revogado por engano. Já emiti um novo — sincroniza no Portal da Empresa e tenta conectar de novo?': ['Hi Rafael! Your device certificate was revoked by mistake. I issued a new one — sync in Company Portal and try connecting again?', '¡Hola, Rafael! Tu certificado de dispositivo fue revocado por error. Ya emití uno nuevo — ¿sincronizas en el Portal de empresa e intentas conectar de nuevo?'],
  'Conectou! Tudo certo agora.': ['Connected! All good now.', '¡Conectó! Todo bien ahora.'],
  'Certificado de dispositivo revogado indevidamente. Novo certificado emitido; conexão VPN confirmada pelo usuário via Teams.': ['Device certificate revoked by mistake. New certificate issued; VPN connection confirmed by the user via Teams.', 'Certificado de dispositivo revocado por error. Nuevo certificado emitido; conexión VPN confirmada por el usuario vía Teams.'],
  // acesso
  'Minha conta foi bloqueada depois que troquei a senha.': ['My account got locked after I changed my password.', 'Mi cuenta se bloqueó después de cambiar la contraseña.'],
  'Ainda não resolveu, continua bloqueada.': ['Still not fixed, it\'s still locked.', 'Todavía no se resolvió, sigue bloqueada.'],
  'Vamos liberar seu acesso.': ['Let\'s get you back in.', 'Vamos a liberar tu acceso.'],
  'Depois da troca, aparelhos com a **senha antiga salva** bloqueiam a conta. Faça assim:': ['After a change, devices with the **old saved password** lock the account. Do this:', 'Después del cambio, los dispositivos con la **contraseña antigua guardada** bloquean la cuenta. Haz esto:'],
  'Posso resolver isso agora para você': ['I can fix this for you right now', 'Puedo resolver esto ahora por ti'],
  'Confirmo sua identidade pelo Authenticator e desbloqueio a conta em segundos — sem abrir chamado.': ['I confirm your identity with Authenticator and unlock the account in seconds — no ticket needed.', 'Confirmo tu identidad con Authenticator y desbloqueo la cuenta en segundos — sin abrir ticket.'],
  'Desbloqueie pelo autoatendimento': ['Unlock via self-service', 'Desbloquea por autoservicio'],
  'Acesse **aka.ms/sspr** e confirme sua identidade com o Authenticator.': ['Go to **aka.ms/sspr** and confirm your identity with Authenticator.', 'Entra a **aka.ms/sspr** y confirma tu identidad con Authenticator.'],
  'Atualize a senha no celular': ['Update the password on your phone', 'Actualiza la contraseña en el celular'],
  'No app de e-mail do celular, troque a senha salva da conta corporativa.': ['In your phone\'s email app, change the saved password for your work account.', 'En la app de correo del celular, cambia la contraseña guardada de la cuenta corporativa.'],
  'Desbloqueio de conta por autoatendimento': ['Self-service account unlock', 'Desbloqueo de cuenta por autoservicio'],
  'Senha antiga salva em dispositivos móveis': ['Old password saved on mobile devices', 'Contraseña antigua guardada en dispositivos móviles'],
  'Conta bloqueada após troca de senha': ['Account locked after password change', 'Cuenta bloqueada tras cambio de contraseña'],
  'Bloqueio de conta': ['Account lockout', 'Bloqueo de cuenta'], 'Identidade & Acessos': ['Identity & Access', 'Identidad y Accesos'],
  'Autoatendimento de desbloqueio': ['Self-service unlock', 'Desbloqueo por autoservicio'], 'Senha atualizada no celular': ['Password updated on phone', 'Contraseña actualizada en el celular'],
  'Oi, Rafael! Encontrei um notebook antigo seu ainda tentando logar com a senha antiga. Removi o dispositivo e desbloqueei a conta — consegue entrar agora?': ['Hi Rafael! I found an old laptop of yours still trying to sign in with the old password. I removed the device and unlocked the account — can you sign in now?', '¡Hola, Rafael! Encontré una laptop vieja tuya que seguía intentando entrar con la contraseña antigua. Quité el dispositivo y desbloqueé la cuenta — ¿puedes entrar ahora?'],
  'Consegui entrar, obrigado!': ['I\'m in, thanks!', '¡Pude entrar, gracias!'],
  'Dispositivo antigo com credencial em cache causando bloqueios. Dispositivo removido do Entra ID e conta desbloqueada; acesso confirmado via Teams.': ['Old device with cached credentials causing lockouts. Device removed from Entra ID and account unlocked; access confirmed via Teams.', 'Dispositivo antiguo con credencial en caché causando bloqueos. Dispositivo quitado de Entra ID y cuenta desbloqueada; acceso confirmado vía Teams.'],
  // prioridades
  'P1 · Crítica': ['P1 · Critical', 'P1 · Crítica'], 'P1 · Em andamento': ['P1 · In progress', 'P1 · En curso'], 'P2 · Alta': ['P2 · High', 'P2 · Alta'], 'P3 · Moderada': ['P3 · Moderate', 'P3 · Moderada'], 'P4 · Baixa': ['P4 · Low', 'P4 · Baja'],
  // print
  'Caixa de Entrada': ['Inbox', 'Bandeja de entrada'], 'Caixa de Saída (3)': ['Outbox (3)', 'Bandeja de salida (3)'], 'Itens Enviados': ['Sent Items', 'Elementos enviados'],
});

// ---------------------------------------------------------------- chats com pessoas
D({
  'Gestor · seu líder': ['Manager · your lead', 'Gestor · tu líder'], 'Equipe Hackathon IS IT': ['IS IT Hackathon team', 'Equipo Hackathon IS IT'],
  'Sponsor do projeto': ['Project sponsor', 'Sponsor del proyecto'], 'memes do time': ['team memes', 'memes del equipo'],
  'Expectativa': ['Expectation', 'Expectativa'], 'Realidade': ['Reality', 'Realidad'],
  'Gente, nome do bot definido? Votação aberta 🗳️': ['Folks, is the bot name settled? Voting is open 🗳️', 'Gente, ¿nombre del bot definido? Votación abierta 🗳️'],
  'ATLAS. Segura o suporte inteiro nas costas 💪🌍': ['ATLAS. Carries the whole support desk on its back 💪🌍', 'ATLAS. Carga todo el soporte en la espalda 💪🌍'],
  'Ninguém:': ['Nobody:', 'Nadie:'], 'Absolutamente ninguém:': ['Absolutely nobody:', 'Absolutamente nadie:'], 'O time às 23h:': ['The team at 11 pm:', 'El equipo a las 23 h:'],
  '“só mais um ajustezinho no CSS”': ['“just one more tiny CSS tweak”', '“solo un ajustecito más en el CSS”'],
  'kkkkkkk real demais 😂': ['hahaha way too real 😂', 'jajajaja demasiado real 😂'],
  'Bom dia, time! Quem trouxe café? ☕': ['Morning, team! Who brought coffee? ☕', '¡Buen día, equipo! ¿Quién trajo café? ☕'],
  'combustível oficial do hackathon': ['official hackathon fuel', 'combustible oficial del hackathon'],
  'Demo rodando liso na frente dos sponsors': ['Demo running smooth in front of the sponsors', 'Demo funcionando perfecto frente a los sponsors'],
  '“Na minha máquina funcionava…”': ['“It worked on my machine…”', '“En mi máquina funcionaba…”'],
  'Relaxa, agora tem até apresentação automática 😎 é só apertar A': ['Relax, there\'s even an automatic presentation now 😎 just press A', 'Tranqui, ahora hasta tiene presentación automática 😎 solo aprieta A'],
  'Bug': ['Bug', 'Bug'], 'Feature não documentada': ['Undocumented feature', 'Feature no documentada'],
  'Ensaio às 14h? O Mauricio vai assistir 👀': ['Rehearsal at 2 pm? Mauricio is going to watch 👀', '¿Ensayo a las 14 h? Mauricio lo va a ver 👀'],
  'Testei o desbloqueio automático agora. Ficou ABSURDO 🤯': ['Just tested the auto-unlock. It\'s INSANE 🤯', 'Probé el desbloqueo automático recién. Quedó INCREÍBLE 🤯'],
  '😂😂😂': ['😂😂😂', '😂😂😂'], 'Bora! 🚀': ['Let\'s go! 🚀', '¡Vamos! 🚀'], 'Concordo 100%': ['100% agree', 'De acuerdo 100%'], 'kkkkkkk': ['hahaha', 'jajaja'],
  'Atlas presidente 🗳️': ['Atlas for president 🗳️', 'Atlas presidente 🗳️'], 'Isso aí, time! 💜': ['That\'s it, team! 💜', '¡Eso, equipo! 💜'], 'Já é! 🔥': ['Done deal! 🔥', '¡Ya está! 🔥'], 'Anotado ✍️': ['Noted ✍️', 'Anotado ✍️'],
  'Quase pronto! O Atlas já resolve dentro do Teams e abre o chamado no ServiceNow com tudo preenchido.': ['Almost done! Atlas already solves things inside Teams and opens the ServiceNow ticket fully filled in.', '¡Casi listo! Atlas ya resuelve dentro de Teams y abre el ticket en ServiceNow con todo completo.'],
  'Excelente. Os sponsors vão gostar de ver a parte dos incidentes em massa.': ['Excellent. The sponsors will love the major incident part.', 'Excelente. A los sponsors les va a gustar la parte de incidentes masivos.'],
  'Boa sorte hoje, time! Estou na torcida 🍀': ['Good luck today, team! Rooting for you 🍀', '¡Suerte hoy, equipo! Estoy alentando 🍀'],
  'Perfeito, obrigado pela atualização! 👏': ['Perfect, thanks for the update! 👏', '¡Perfecto, gracias por la actualización! 👏'],
  'Show! Me mostra no ensaio das 14h.': ['Great! Show me at the 2 pm rehearsal.', '¡Genial! Muéstramelo en el ensayo de las 14 h.'],
  'Ótimo trabalho, segue assim.': ['Great work, keep it up.', 'Excelente trabajo, sigan así.'],
  'E metade sem informação nenhuma. O analista precisa ligar pra cada um.': ['And half of them with no info at all. The analyst has to call each person.', 'Y la mitad sin ninguna información. El analista tiene que llamar a cada uno.'],
  'É exatamente isso que o Atlas resolve: o chamado já chega com print, tentativas e histórico da conversa.': ['That\'s exactly what Atlas fixes: the ticket arrives with the screenshot, attempts and chat history.', 'Eso es justo lo que Atlas resuelve: el ticket llega con la captura, los intentos y el historial.'],
  'Se reduzir a triagem pela metade já é vitória. Quero ver amanhã! 👀': ['Cutting triage in half is already a win. Can\'t wait to see it tomorrow! 👀', 'Si reduce el triaje a la mitad ya es una victoria. ¡Quiero verlo mañana! 👀'],
  'Ótimo, conto com vocês!': ['Great, counting on you!', '¡Genial, cuento con ustedes!'], 'Isso resolve uma dor enorme do time.': ['That solves a huge pain for the team.', 'Eso resuelve un dolor enorme del equipo.'],
  'Me manda o resumo depois da apresentação 🙏': ['Send me the summary after the presentation 🙏', 'Mándame el resumen después de la presentación 🙏'],
  'Minha maior dor: o usuário não sabe que já existe um incidente em massa e abre mais um chamado.': ['My biggest pain: users don\'t know there\'s already a major incident and open yet another ticket.', 'Mi mayor dolor: el usuario no sabe que ya existe un incidente masivo y abre otro ticket más.'],
  'A gente passa o dia vinculando duplicados na mão 🫠': ['We spend the whole day linking duplicates by hand 🫠', 'Pasamos el día vinculando duplicados a mano 🫠'],
  'O Atlas detecta sozinho, vincula ao incidente principal e avisa o usuário que já estamos trabalhando nisso.': ['Atlas detects it on its own, links it to the major incident and tells the user we\'re already on it.', 'Atlas lo detecta solo, lo vincula al incidente principal y avisa al usuario que ya estamos trabajando en eso.'],
  'Isso muda o jogo. 🚀': ['That\'s a game changer. 🚀', 'Eso cambia el juego. 🚀'], 'Perfeito!': ['Perfect!', '¡Perfecto!'],
  'Quero ver isso funcionando ao vivo.': ['I want to see that working live.', 'Quiero ver eso funcionando en vivo.'], 'Excelente, parabéns ao time.': ['Excellent, congrats to the team.', 'Excelente, felicitaciones al equipo.'],
  'Montei os slides do pitch, dá uma olhada? 📊': ['I put together the pitch slides, can you take a look? 📊', 'Armé las diapositivas del pitch, ¿les echas un vistazo? 📊'],
  'Vou ver agora!': ['Checking now!', '¡Ya las veo!'], 'Coloquei o Antes/Depois logo no começo 😉': ['I put the Before/After right at the start 😉', 'Puse el Antes/Después al principio 😉'],
  'Fechou! 💜': ['Deal! 💜', '¡Listo! 💜'], 'Combinado 😉': ['Agreed 😉', 'Trato hecho 😉'],
  'Revisei todos os textos do Atlas, tá tudo certinho ✅': ['I reviewed all of Atlas\'s copy, it\'s all good ✅', 'Revisé todos los textos de Atlas, está todo perfecto ✅'],
  'revisão aprovada': ['review approved', 'revisión aprobada'], 'Disponha! ✨': ['Anytime! ✨', '¡A la orden! ✨'], 'Qualquer coisa me chama': ['Ping me if you need anything', 'Cualquier cosa me avisas'],
  'Testa o modo escuro no projetor, fica lindo 🌙': ['Try dark mode on the projector, it looks great 🌙', 'Prueba el modo oscuro en el proyector, queda hermoso 🌙'],
  'Tecla D 😎': ['Key D 😎', 'Tecla D 😎'], 'Boa! 🔥': ['Nice! 🔥', '¡Bien! 🔥'], 'Tamo junto 🤝': ['We got this 🤝', 'Estamos juntos 🤝'],
  'Achei um bug grave no Atlas': ['Found a serious bug in Atlas', 'Encontré un bug grave en Atlas'], 'ele é bom demais 😂': ['it\'s way too good 😂', 'es demasiado bueno 😂'],
  'Bora pra cima! 🚀': ['Let\'s go for it! 🚀', '¡Vamos con todo! 🚀'],
  'Trouxe brigadeiro pro ensaio 🍫🍫': ['Brought brigadeiros for the rehearsal 🍫🍫', 'Traje brigadeiros para el ensayo 🍫🍫'],
  'Tem pra todo mundo 😄': ['There\'s enough for everyone 😄', 'Hay para todos 😄'],
  'Gravei o vídeo de backup da demo, tá no OneDrive 🎬': ['Recorded the demo backup video, it\'s on OneDrive 🎬', 'Grabé el video de respaldo de la demo, está en OneDrive 🎬'],
  'Se o projetor travar, a gente tá coberto 😅': ['If the projector freezes, we\'re covered 😅', 'Si el proyector se traba, estamos cubiertos 😅'],
  'Fechado! 👍': ['Deal! 👍', '¡Hecho! 👍'], 'Tamo coberto 😎': ['We\'re covered 😎', 'Estamos cubiertos 😎'],
  'reagiu com 😂 à sua mensagem em Melhor Grupo Hackathon IS IT': ['reacted 😂 to your message in Melhor Grupo Hackathon IS IT', 'reaccionó con 😂 a tu mensaje en Melhor Grupo Hackathon IS IT'],
  '“Quero ver amanhã! 👀”': ['“Can\'t wait to see it tomorrow! 👀”', '“¡Quiero verlo mañana! 👀”'],
});
P(/^(.+), como está o projeto do hackathon\?$/, '$1, how is the hackathon project going?', '$1, ¿cómo va el proyecto del hackathon?');
P(/^(.+), só pra contextualizar a dor: semana passada foram 40 chamados de Outlook em uma manhã 😩$/, '$1, just to frame the pain: last week we got 40 Outlook tickets in one morning 😩', '$1, para contextualizar el dolor: la semana pasada hubo 40 tickets de Outlook en una mañana 😩');
P(/^(\d+) participantes$/, '$1 participants', '$1 participantes');

// ---------------------------------------------------------------- observador: traduz o que entra na tela
(function i18nObserver() {
  if (LANG === 'pt') return;
  const SKIP = 'script,style,textarea,.con-body,code';
  const done = new WeakMap();
  const trText = n => {
    const v = n.nodeValue;
    if (!v || !v.trim() || done.get(n) === v) return;
    const p = n.parentElement;
    if (p && p.closest(SKIP)) return;
    const t = tr(v);
    done.set(n, t);
    if (t !== v) n.nodeValue = t;
  };
  const ATTRS = ['placeholder', 'title', 'aria-label'];
  const trAttrs = el => ATTRS.forEach(a => { const v = el.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) el.setAttribute(a, t); } });
  const walk = root => {
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1 || root.matches(SKIP)) return;
    trAttrs(root);
    root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(trAttrs);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = w.nextNode())) trText(n);
  };
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') trText(m.target);
      else if (m.type === 'attributes') trAttrs(m.target);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  setTimeout(() => walk(document.body), 0);
  document.title = 'Atlas · Demo';
})();
P(/^Conectado a (.+)$/, 'Connected to $1', 'Conectado a $1');
D({
  'Controles da demonstração': ['Demo controls', 'Controles de la demo'], 'Antes e depois': ['Before and after', 'Antes y después'],
  'Painel do gestor': ['Manager dashboard', 'Panel del gestor'], 'Idioma': ['Language', 'Idioma'], 'Mensagem': ['Message', 'Mensaje'],
  '/now-assist/generate · resposta ao cliente': ['/now-assist/generate · customer reply', '/now-assist/generate · respuesta al cliente'],
  'Imagem enviada': ['Image sent', 'Imagen enviada'], 'Print enviado': ['Screenshot sent', 'Captura enviada'],
});
D({
  'Arquitetura': ['Architecture', 'Arquitectura'],
  'Antes/Depois · Teams · Lado a lado · ServiceNow · Gestor · Arquitetura': ['Before/After · Teams · Side by side · ServiceNow · Manager · Architecture', 'Antes/Después · Teams · Lado a lado · ServiceNow · Gestor · Arquitectura'],
});
D({
  'Computador': ['Computer', 'Computadora'], 'App · Assistente de TI': ['App · IT assistant', 'App · Asistente de TI'],
  'Chat em grupo': ['Group chat', 'Chat grupal'], 'Pessoa': ['Person', 'Persona'], 'Nenhum resultado': ['No results', 'Sin resultados'],
  'Velocidade': ['Speed', 'Velocidad'],
  'Referências técnicas e licenças': ['Technical references and licenses', 'Referencias técnicas y licencias'],
  'Velocidade (− / +)':['Speed (− / +)', 'Velocidad (− / +)'],
  'Velocidade: 0,5× · 1× · 2× · 3× (também na barra)': ['Speed: 0.5× · 1× · 2× · 3× (also on the bar)', 'Velocidad: 0,5× · 1× · 2× · 3× (también en la barra)'],
});
