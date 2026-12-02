/* =========================================================
   Arquitetura de referência do Atlas (interativa, PT/EN/ES)
   Tudo com produtos que existem hoje: Microsoft Teams/Azure/Entra + ServiceNow
   ========================================================= */

const FEAS = {
  native: { pt: 'Nativo', en: 'Out of the box', es: 'Nativo' },
  config: { pt: 'Configuração', en: 'Configuration', es: 'Configuración' },
  build: { pt: 'Desenvolvimento', en: 'Custom build', es: 'Desarrollo' },
};

const ARCH = {
  zones: [
    { x: 14, y: 36, w: 204, h: 572, t: { pt: 'Usuários e canais', en: 'Users & channels', es: 'Usuarios y canales' }, cls: 'z-users' },
    { x: 238, y: 36, w: 414, h: 444, t: { pt: 'Atlas · Microsoft Azure', en: 'Atlas · Microsoft Azure', es: 'Atlas · Microsoft Azure' }, cls: 'z-azure' },
    { x: 238, y: 494, w: 414, h: 114, t: { pt: 'Identidade · Microsoft 365', en: 'Identity · Microsoft 365', es: 'Identidad · Microsoft 365' }, cls: 'z-id' },
    { x: 672, y: 36, w: 514, h: 572, t: { pt: 'ServiceNow · instância da empresa', en: 'ServiceNow · company instance', es: 'ServiceNow · instancia de la empresa' }, cls: 'z-snow' },
  ],
  nodes: {
    user: { x: 30, y: 78, w: 172, h: 88, icon: 'user', f: 'native',
      t: { pt: 'Colaborador', en: 'Employee', es: 'Colaborador' }, s: { pt: 'Microsoft Teams · desktop e celular', en: 'Microsoft Teams · desktop & mobile', es: 'Microsoft Teams · escritorio y celular' },
      d: { pt: 'Conversa com o Atlas no chat 1:1 do Teams: texto, voz ou print. Recebe notificações no feed de Atividade.', en: 'Talks to Atlas in a Teams 1:1 chat: text, voice or screenshot. Gets notifications in the Activity feed.', es: 'Conversa con Atlas en el chat 1:1 de Teams: texto, voz o captura. Recibe notificaciones en Actividad.' } },
    tech: { x: 30, y: 262, w: 172, h: 76, icon: 'headset', f: 'native',
      t: { pt: 'Técnico', en: 'Technician', es: 'Técnico' }, s: { pt: 'Service Operations Workspace', en: 'Service Operations Workspace', es: 'Service Operations Workspace' },
      d: { pt: 'Recebe o incidente completo (histórico, print, tentativas, resumo do Now Assist) e fala com o usuário pelo Teams.', en: 'Receives the full incident (history, screenshot, attempts, Now Assist summary) and talks to the user via Teams.', es: 'Recibe el incidente completo (historial, captura, intentos, resumen de Now Assist) y habla con el usuario por Teams.' } },
    mgr: { x: 30, y: 438, w: 172, h: 76, icon: 'chart', f: 'native',
      t: { pt: 'Gestor', en: 'Manager', es: 'Gestor' }, s: { pt: 'Painel + Pergunte ao Atlas', en: 'Dashboard + Ask Atlas', es: 'Panel + Pregúntale a Atlas' },
      d: { pt: 'Acompanha os KPIs e pergunta em linguagem natural; aprova planos de ação sugeridos pela IA.', en: 'Tracks KPIs and asks in plain language; approves AI-suggested action plans.', es: 'Sigue los KPIs y pregunta en lenguaje natural; aprueba planes de acción sugeridos por la IA.' } },

    bot: { x: 254, y: 74, w: 382, h: 56, icon: 'team', f: 'config',
      t: { pt: 'Azure Bot Service + Teams AI Library', en: 'Azure Bot Service + Teams AI Library', es: 'Azure Bot Service + Teams AI Library' }, s: { pt: 'Adaptive Cards · streaming · citações · rótulo de IA', en: 'Adaptive Cards · streaming · citations · AI label', es: 'Adaptive Cards · streaming · citas · etiqueta de IA' },
      d: { pt: 'Canal oficial de bots do Teams. A Teams AI Library já traz streaming de respostas, citações, rótulo "Gerado por IA" e feedback 👍👎.', en: 'The official Teams bot channel. Teams AI Library already provides response streaming, citations, the "AI-generated" label and 👍👎 feedback.', es: 'Canal oficial de bots de Teams. La Teams AI Library ya trae streaming, citas, etiqueta "Generado por IA" y feedback 👍👎.' } },
    orch: { x: 254, y: 150, w: 382, h: 56, icon: 'cpu', f: 'build',
      t: { pt: 'Orquestrador Atlas', en: 'Atlas orchestrator', es: 'Orquestador Atlas' }, s: { pt: 'Azure Container Apps · lógica da conversa e integrações', en: 'Azure Container Apps · conversation logic & integrations', es: 'Azure Container Apps · lógica de la conversación e integraciones' },
      d: { pt: 'A única parte desenvolvida sob medida: decide o próximo passo (orientar, abrir chamado, automatizar) e chama as APIs. Node.js ou .NET.', en: 'The only custom-built part: decides the next step (guide, open a ticket, automate) and calls the APIs. Node.js or .NET.', es: 'La única parte desarrollada a medida: decide el próximo paso (orientar, abrir ticket, automatizar) y llama a las APIs. Node.js o .NET.' } },
    aoai: { x: 254, y: 228, w: 186, h: 72, icon: 'sparkle', f: 'config',
      t: { pt: 'Azure OpenAI', en: 'Azure OpenAI', es: 'Azure OpenAI' }, s: { pt: 'GPT-4o · RAG, visão (print), intenção', en: 'GPT-4o · RAG, vision (screenshot), intent', es: 'GPT-4o · RAG, visión (captura), intención' },
      d: { pt: 'Entende a mensagem, lê o print (visão), gera respostas só com os artigos encontrados e resume dados para o gestor.', en: 'Understands the message, reads the screenshot (vision), answers only from retrieved articles and summarizes data for managers.', es: 'Entiende el mensaje, lee la captura (visión), responde solo con los artículos encontrados y resume datos para el gestor.' } },
    search: { x: 450, y: 228, w: 186, h: 72, icon: 'search', f: 'config',
      t: { pt: 'Azure AI Search', en: 'Azure AI Search', es: 'Azure AI Search' }, s: { pt: 'Índice da base KB + embeddings', en: 'KB index + embeddings', es: 'Índice de la base KB + embeddings' },
      d: { pt: 'Busca semântica nos artigos do ServiceNow e agrupa relatos parecidos para detectar incidentes em massa.', en: 'Semantic search over ServiceNow articles and clustering of similar reports to detect major incidents.', es: 'Búsqueda semántica en los artículos de ServiceNow y agrupación de reportes parecidos para detectar incidentes masivos.' } },
    safety: { x: 254, y: 318, w: 186, h: 62, icon: 'shield', f: 'config',
      t: { pt: 'Content Safety + AI Language', en: 'Content Safety + AI Language', es: 'Content Safety + AI Language' }, s: { pt: 'Guardrails · mascaramento de PII', en: 'Guardrails · PII masking', es: 'Guardrails · enmascarado de PII' },
      d: { pt: 'Filtra conteúdo e mascara dados pessoais (CPF, telefone, senha) antes de qualquer envio ao modelo.', en: 'Filters content and masks personal data (IDs, phone, passwords) before anything reaches the model.', es: 'Filtra contenido y enmascara datos personales (documento, teléfono, contraseña) antes de enviar al modelo.' } },
    state: { x: 450, y: 318, w: 186, h: 62, icon: 'layers', f: 'config',
      t: { pt: 'Cosmos DB · Key Vault', en: 'Cosmos DB · Key Vault', es: 'Cosmos DB · Key Vault' }, s: { pt: 'Estado da conversa · segredos · logs', en: 'Conversation state · secrets · logs', es: 'Estado de la conversación · secretos · logs' },
      d: { pt: 'Guarda o contexto da conversa, credenciais OAuth das integrações e telemetria (Application Insights).', en: 'Stores conversation context, integration OAuth credentials and telemetry (Application Insights).', es: 'Guarda el contexto, las credenciales OAuth de las integraciones y la telemetría (Application Insights).' } },
    speech: { x: 254, y: 398, w: 382, h: 56, icon: 'mic', f: 'native',
      t: { pt: 'Voz: ditado do Teams / Azure AI Speech', en: 'Voice: Teams dictation / Azure AI Speech', es: 'Voz: dictado de Teams / Azure AI Speech' }, s: { pt: 'Fala → texto em PT, EN e ES', en: 'Speech → text in PT, EN and ES', es: 'Voz → texto en PT, EN y ES' },
      d: { pt: 'O Teams já tem ditado nativo; o Azure AI Speech entra se quisermos voz dentro dos cards ou em chamadas.', en: 'Teams already has native dictation; Azure AI Speech comes in for voice inside cards or calls.', es: 'Teams ya tiene dictado nativo; Azure AI Speech entra si queremos voz dentro de las tarjetas o en llamadas.' } },

    entra: { x: 254, y: 526, w: 186, h: 66, icon: 'key', f: 'native',
      t: { pt: 'Microsoft Entra ID', en: 'Microsoft Entra ID', es: 'Microsoft Entra ID' }, s: { pt: 'SSO · MFA com autenticação reforçada', en: 'SSO · step-up MFA', es: 'SSO · MFA reforzada' },
      d: { pt: 'Identifica quem fala com o bot (SSO) e exige MFA antes de ações sensíveis via Acesso Condicional (contexto de autenticação).', en: 'Identifies who talks to the bot (SSO) and requires MFA before sensitive actions via Conditional Access (authentication context).', es: 'Identifica quién habla con el bot (SSO) y exige MFA antes de acciones sensibles vía Acceso Condicional.' } },
    graph: { x: 450, y: 526, w: 186, h: 66, icon: 'bell', f: 'native',
      t: { pt: 'Microsoft Graph', en: 'Microsoft Graph', es: 'Microsoft Graph' }, s: { pt: 'Feed de atividade · revogar sessões', en: 'Activity feed · revoke sessions', es: 'Feed de actividad · revocar sesiones' },
      d: { pt: 'sendActivityNotification entrega avisos no Teams; revokeSignInSessions desconecta dispositivos com senha antiga.', en: 'sendActivityNotification delivers Teams alerts; revokeSignInSessions signs out devices with the old password.', es: 'sendActivityNotification entrega avisos en Teams; revokeSignInSessions desconecta dispositivos con la contraseña antigua.' } },

    api: { x: 688, y: 74, w: 236, h: 56, icon: 'link', f: 'native',
      t: { pt: 'REST APIs', en: 'REST APIs', es: 'REST APIs' }, s: { pt: 'Table · Attachment · Knowledge (OAuth)', en: 'Table · Attachment · Knowledge (OAuth)', es: 'Table · Attachment · Knowledge (OAuth)' },
      d: { pt: 'APIs padrão do ServiceNow: criar e atualizar incidentes, anexar arquivos, buscar e avaliar artigos.', en: 'Standard ServiceNow APIs: create/update incidents, attach files, search and rate articles.', es: 'APIs estándar de ServiceNow: crear y actualizar incidentes, adjuntar archivos, buscar y calificar artículos.' } },
    itsm: { x: 934, y: 74, w: 236, h: 56, icon: 'layers', f: 'native',
      t: { pt: 'ITSM', en: 'ITSM', es: 'ITSM' }, s: { pt: 'Incident · Major Incident · Interaction', en: 'Incident · Major Incident · Interaction', es: 'Incident · Major Incident · Interaction' },
      d: { pt: 'Registro oficial do atendimento, incidentes filhos vinculados ao principal e SLAs.', en: 'System of record for the case, child incidents linked to the parent, and SLAs.', es: 'Registro oficial de la atención, incidentes hijos vinculados al principal y SLAs.' } },
    pi: { x: 688, y: 150, w: 236, h: 56, icon: 'sparkle', f: 'config',
      t: { pt: 'Predictive Intelligence', en: 'Predictive Intelligence', es: 'Predictive Intelligence' }, s: { pt: 'Categoria, prioridade e grupo', en: 'Category, priority and group', es: 'Categoría, prioridad y grupo' },
      d: { pt: 'Modelo treinado com o histórico de chamados da própria empresa para sugerir a classificação.', en: 'Model trained on the company\'s own ticket history to suggest classification.', es: 'Modelo entrenado con el historial de tickets de la empresa para sugerir la clasificación.' } },
    kb: { x: 934, y: 150, w: 236, h: 56, icon: 'book', f: 'native',
      t: { pt: 'Knowledge Management', en: 'Knowledge Management', es: 'Knowledge Management' }, s: { pt: 'Artigos oficiais + feedback', en: 'Official articles + feedback', es: 'Artículos oficiales + feedback' },
      d: { pt: 'Fonte única das respostas do Atlas. O feedback 👍👎 volta para cá e alimenta a revisão dos artigos.', en: 'Single source for Atlas answers. 👍👎 feedback flows back here to drive article reviews.', es: 'Fuente única de las respuestas de Atlas. El feedback 👍👎 vuelve aquí y alimenta la revisión.' } },
    br: { x: 688, y: 226, w: 236, h: 62, icon: 'zap', f: 'config',
      t: { pt: 'Business Rules → Outbound REST', en: 'Business Rules → Outbound REST', es: 'Business Rules → Outbound REST' }, s: { pt: 'Webhooks de volta para o Atlas', en: 'Webhooks back to Atlas', es: 'Webhooks de vuelta hacia Atlas' },
      d: { pt: 'Quando o técnico assume, comenta ou resolve, o ServiceNow avisa o Atlas, que avisa o usuário no Teams.', en: 'When the technician picks up, comments or resolves, ServiceNow notifies Atlas, which notifies the user in Teams.', es: 'Cuando el técnico toma, comenta o resuelve, ServiceNow avisa a Atlas, que avisa al usuario en Teams.' } },
    nowassist: { x: 934, y: 226, w: 236, h: 62, icon: 'sparkle', f: 'config',
      t: { pt: 'Now Assist', en: 'Now Assist', es: 'Now Assist' }, s: { pt: 'Resumo · resposta sugerida · rascunho de KB', en: 'Summary · suggested reply · KB draft', es: 'Resumen · respuesta sugerida · borrador de KB' },
      d: { pt: 'IA generativa nativa do ServiceNow para o técnico (resumo do caso, resposta, notas de resolução).', en: 'ServiceNow\'s native generative AI for technicians (case summary, reply, resolution notes).', es: 'IA generativa nativa de ServiceNow para el técnico (resumen, respuesta, notas de resolución).' },
      n: { pt: 'Exige licença Now Assist (Pro Plus).', en: 'Requires a Now Assist license (Pro Plus).', es: 'Requiere licencia Now Assist (Pro Plus).' } },
    flow: { x: 688, y: 306, w: 236, h: 70, icon: 'activity', f: 'config',
      t: { pt: 'Flow Designer + Integration Hub', en: 'Flow Designer + Integration Hub', es: 'Flow Designer + Integration Hub' }, s: { pt: 'Automações aprovadas · spokes Entra ID / AD', en: 'Approved automations · Entra ID / AD spokes', es: 'Automatizaciones aprobadas · spokes Entra ID / AD' },
      d: { pt: 'O bot nunca age direto: ele dispara fluxos aprovados no ServiceNow, que executam e ficam auditados.', en: 'The bot never acts directly: it triggers approved ServiceNow flows that execute and are audited.', es: 'El bot nunca actúa directo: dispara flujos aprobados en ServiceNow, que ejecutan y quedan auditados.' } },
    pa: { x: 934, y: 306, w: 236, h: 70, icon: 'chart', f: 'native',
      t: { pt: 'Performance Analytics', en: 'Performance Analytics', es: 'Performance Analytics' }, s: { pt: 'KPIs, tendências + Assessments (CSAT)', en: 'KPIs, trends + Assessments (CSAT)', es: 'KPIs, tendencias + Assessments (CSAT)' },
      d: { pt: 'Indicadores históricos usados no painel e nas respostas da IA ao gestor.', en: 'Historical metrics used in the dashboard and in AI answers to managers.', es: 'Indicadores históricos usados en el panel y en las respuestas de la IA al gestor.' } },
    sow: { x: 688, y: 394, w: 482, h: 56, icon: 'headset', f: 'native',
      t: { pt: 'Service Operations Workspace', en: 'Service Operations Workspace', es: 'Service Operations Workspace' }, s: { pt: 'Fila do técnico · chat com o usuário pelo Microsoft Teams', en: 'Technician queue · chat with the user via Microsoft Teams', es: 'Cola del técnico · chat con el usuario por Microsoft Teams' },
      d: { pt: 'Workspace do agente com a integração oficial ServiceNow ↔ Microsoft Teams para iniciar chats a partir do registro.', en: 'Agent workspace with the official ServiceNow ↔ Microsoft Teams integration to start chats from the record.', es: 'Workspace del agente con la integración oficial ServiceNow ↔ Microsoft Teams para iniciar chats desde el registro.' } },
    mid: { x: 688, y: 470, w: 236, h: 62, icon: 'network', f: 'config',
      t: { pt: 'MID Server → Active Directory', en: 'MID Server → Active Directory', es: 'MID Server → Active Directory' }, s: { pt: 'Ações na rede interna', en: 'Actions on the internal network', es: 'Acciones en la red interna' },
      d: { pt: 'Ponte segura do ServiceNow para sistemas internos, como desbloquear contas no AD local.', en: 'Secure bridge from ServiceNow to internal systems, e.g. unlocking accounts in on-prem AD.', es: 'Puente seguro de ServiceNow a sistemas internos, como desbloquear cuentas en el AD local.' } },
    tasks: { x: 934, y: 470, w: 236, h: 62, icon: 'list', f: 'native',
      t: { pt: 'Change · Problem · Tasks', en: 'Change · Problem · Tasks', es: 'Change · Problem · Tasks' }, s: { pt: 'Planos de ação aprovados pelo gestor', en: 'Action plans approved by managers', es: 'Planes de acción aprobados por el gestor' },
      d: { pt: 'Quando o gestor aprova o plano sugerido, o Atlas cria mudanças, problemas e tarefas com dono e prazo.', en: 'When the manager approves the suggested plan, Atlas creates changes, problems and tasks with owner and due date.', es: 'Cuando el gestor aprueba el plan sugerido, Atlas crea cambios, problemas y tareas con responsable y plazo.' } },
  },
  edges: [
    ['user', 'bot'], ['speech', 'bot'], ['bot', 'orch'], ['orch', 'aoai'], ['orch', 'search'], ['orch', 'safety'], ['orch', 'state'],
    ['search', 'kb'], ['orch', 'api'], ['api', 'itsm'], ['pi', 'itsm'], ['br', 'orch'], ['orch', 'graph'], ['graph', 'user'],
    ['orch', 'entra'], ['entra', 'user'], ['orch', 'flow'], ['flow', 'mid'], ['flow', 'graph'], ['mgr', 'orch'], ['orch', 'pa'],
    ['tech', 'sow'], ['sow', 'user'], ['orch', 'tasks'], ['nowassist', 'sow'],
  ],
  flows: [
    { id: 'f1', t: { pt: 'Autoatendimento com IA', en: 'AI self-service', es: 'Autoservicio con IA' },
      edges: ['user-bot', 'speech-bot', 'bot-orch', 'orch-safety', 'orch-aoai', 'orch-search', 'search-kb'],
      steps: {
        pt: ['Colaborador escreve, fala ou cola o print no Teams.', 'O bot recebe a mensagem com a identidade do Entra ID (SSO).', 'Dados pessoais são mascarados; o GPT-4o entende o pedido e lê o print.', 'O AI Search traz os artigos oficiais da base do ServiceNow.', 'A resposta volta como Adaptive Card com citações, em streaming.'],
        en: ['The employee types, speaks or pastes a screenshot in Teams.', 'The bot receives the message with the Entra ID identity (SSO).', 'Personal data is masked; GPT-4o understands the request and reads the screenshot.', 'AI Search brings the official articles from the ServiceNow knowledge base.', 'The answer comes back as an Adaptive Card with citations, streamed.'],
        es: ['El colaborador escribe, habla o pega la captura en Teams.', 'El bot recibe el mensaje con la identidad de Entra ID (SSO).', 'Se enmascaran datos personales; GPT-4o entiende el pedido y lee la captura.', 'AI Search trae los artículos oficiales de la base de ServiceNow.', 'La respuesta vuelve como Adaptive Card con citas, en streaming.'],
      } },
    { id: 'f2', t: { pt: 'Chamado + incidente em massa', en: 'Ticket + major incident', es: 'Ticket + incidente masivo' },
      edges: ['user-bot', 'bot-orch', 'orch-search', 'orch-api', 'api-itsm', 'pi-itsm', 'br-orch', 'orch-graph', 'graph-user', 'tech-sow', 'sow-user', 'nowassist-sow'],
      steps: {
        pt: ['O Atlas compara o relato com incidentes ativos e agrupa relatos parecidos (embeddings).', 'O Predictive Intelligence sugere categoria, prioridade e grupo.', 'A Table API cria o incidente, anexa histórico e print e vincula ao incidente principal.', 'Uma Business Rule avisa o Atlas por webhook a cada mudança no chamado.', 'O Graph entrega a notificação no Teams; o técnico, com o resumo do Now Assist, fala com o usuário pelo chat do Teams.'],
        en: ['Atlas compares the report with active incidents and clusters similar reports (embeddings).', 'Predictive Intelligence suggests category, priority and group.', 'The Table API creates the incident, attaches history and screenshot and links it to the major incident.', 'A Business Rule notifies Atlas via webhook on every ticket change.', 'Graph delivers the Teams notification; the technician, with the Now Assist summary, chats with the user in Teams.'],
        es: ['Atlas compara el reporte con incidentes activos y agrupa reportes parecidos (embeddings).', 'Predictive Intelligence sugiere categoría, prioridad y grupo.', 'La Table API crea el incidente, adjunta historial y captura y lo vincula al incidente principal.', 'Una Business Rule avisa a Atlas por webhook en cada cambio del ticket.', 'Graph entrega la notificación en Teams; el técnico, con el resumen de Now Assist, habla con el usuario por el chat de Teams.'],
      } },
    { id: 'f3', t: { pt: 'Desbloqueio automático', en: 'Automatic unlock', es: 'Desbloqueo automático' },
      edges: ['user-bot', 'bot-orch', 'orch-entra', 'entra-user', 'orch-flow', 'flow-mid', 'flow-graph', 'orch-api'],
      steps: {
        pt: ['O usuário pede o desbloqueio no chat.', 'O Atlas exige MFA reforçado pelo Entra ID (Acesso Condicional).', 'Com a identidade confirmada, dispara um fluxo aprovado no ServiceNow.', 'O Integration Hub desbloqueia a conta no AD via MID Server e revoga sessões antigas pelo Graph.', 'O atendimento fica registrado como incidente resolvido automaticamente (auditoria).'],
        en: ['The user asks for an unlock in chat.', 'Atlas requires step-up MFA through Entra ID (Conditional Access).', 'With identity confirmed, it triggers an approved ServiceNow flow.', 'Integration Hub unlocks the account in AD via the MID Server and revokes old sessions via Graph.', 'The case is logged as an auto-resolved incident (audit trail).'],
        es: ['El usuario pide el desbloqueo en el chat.', 'Atlas exige MFA reforzada por Entra ID (Acceso Condicional).', 'Con la identidad confirmada, dispara un flujo aprobado en ServiceNow.', 'Integration Hub desbloquea la cuenta en el AD vía MID Server y revoca sesiones antiguas por Graph.', 'La atención queda registrada como incidente resuelto automáticamente (auditoría).'],
      } },
    { id: 'f4', t: { pt: 'Gestor pergunta à IA', en: 'Manager asks the AI', es: 'El gestor pregunta a la IA' },
      edges: ['mgr-orch', 'orch-pa', 'orch-aoai', 'orch-tasks', 'orch-graph'],
      steps: {
        pt: ['O gestor pergunta em linguagem natural no painel.', 'O Atlas consulta os indicadores no Performance Analytics e nos registros.', 'O GPT-4o interpreta os dados, escreve a resposta e escolhe o gráfico.', 'Com a aprovação do gestor, o plano de ação vira Change, Problem e tarefas.', 'Os responsáveis são avisados nos canais do Teams.'],
        en: ['The manager asks in plain language on the dashboard.', 'Atlas queries metrics in Performance Analytics and the records.', 'GPT-4o interprets the data, writes the answer and picks the chart.', 'Once the manager approves, the action plan becomes a Change, Problem and tasks.', 'Owners are notified in their Teams channels.'],
        es: ['El gestor pregunta en lenguaje natural en el panel.', 'Atlas consulta los indicadores en Performance Analytics y en los registros.', 'GPT-4o interpreta los datos, escribe la respuesta y elige el gráfico.', 'Con la aprobación del gestor, el plan de acción se convierte en Change, Problem y tareas.', 'Los responsables son avisados en sus canales de Teams.'],
      } },
  ],
  verdict: {
    t: { pt: 'Sim, é factível', en: 'Yes, it\'s feasible', es: 'Sí, es factible' },
    d: { pt: 'Tudo o que a demo mostra usa produtos de mercado que a empresa já tem ou pode licenciar. A maior parte é configuração; o desenvolvimento sob medida se resume ao orquestrador do Atlas.', en: 'Everything the demo shows uses off-the-shelf products the company already has or can license. Most of it is configuration; custom development is just the Atlas orchestrator.', es: 'Todo lo que muestra la demo usa productos de mercado que la empresa ya tiene o puede licenciar. La mayor parte es configuración; el desarrollo a medida se limita al orquestador de Atlas.' },
    bars: [['native', 52], ['config', 38], ['build', 10]],
  },
  caveats: [
    { pt: '**Desbloqueio:** no Entra ID só na nuvem, o "bloqueio inteligente" expira sozinho e não tem API de desbloqueio — o caminho real é reset de senha com MFA (SSPR) ou desbloqueio no AD local via MID Server.', en: '**Unlock:** in cloud-only Entra ID, smart lockout expires on its own and has no unlock API — the real path is MFA password reset (SSPR) or unlocking on-prem AD via the MID Server.', es: '**Desbloqueo:** en Entra ID solo nube, el "bloqueo inteligente" expira solo y no tiene API de desbloqueo — el camino real es reset de contraseña con MFA (SSPR) o desbloqueo en el AD local vía MID Server.' },
    { pt: '**MFA no chat:** o bot não "dispara" o número do Authenticator por API; o equivalente real é pedir login reforçado (Acesso Condicional com contexto de autenticação), que mostra o mesmo número no celular.', en: '**MFA in chat:** the bot can\'t "push" the Authenticator number via API; the real equivalent is a step-up sign-in (Conditional Access authentication context), which shows the same number on the phone.', es: '**MFA en el chat:** el bot no "dispara" el número de Authenticator por API; lo equivalente es pedir inicio de sesión reforzado (Acceso Condicional con contexto de autenticación), que muestra el mismo número en el celular.' },
    { pt: '**Licenças:** Now Assist e Predictive Intelligence dependem do plano ServiceNow (ITSM Pro / Pro Plus); Azure OpenAI é cobrado por uso.', en: '**Licensing:** Now Assist and Predictive Intelligence depend on the ServiceNow plan (ITSM Pro / Pro Plus); Azure OpenAI is pay-per-use.', es: '**Licencias:** Now Assist y Predictive Intelligence dependen del plan de ServiceNow (ITSM Pro / Pro Plus); Azure OpenAI se cobra por uso.' },
    { pt: '**Dados e LGPD:** usar Azure OpenAI na região Brasil, mascarar PII e não usar conversas para treinar modelos.', en: '**Data & privacy:** run Azure OpenAI in-region, mask PII and never use chats to train models.', es: '**Datos y privacidad:** usar Azure OpenAI en la región, enmascarar PII y no usar conversaciones para entrenar modelos.' },
    { pt: '**Mensagens proativas:** o app do Atlas precisa estar instalado para o usuário — dá para instalar para todos via política do Teams.', en: '**Proactive messages:** the Atlas app must be installed for the user — it can be pushed to everyone via Teams policy.', es: '**Mensajes proactivos:** la app de Atlas debe estar instalada para el usuario — se puede instalar para todos vía política de Teams.' },
  ],
  phases: [
    { t: { pt: 'Fase 1 · MVP', en: 'Phase 1 · MVP', es: 'Fase 1 · MVP' }, w: { pt: '6 semanas', en: '6 weeks', es: '6 semanas' },
      i: { pt: ['Bot no Teams + SSO', 'Respostas com a base KB (RAG)', 'Abrir chamado completo via API', 'Painel básico'], en: ['Teams bot + SSO', 'Answers from the KB (RAG)', 'Open complete tickets via API', 'Basic dashboard'], es: ['Bot en Teams + SSO', 'Respuestas con la base KB (RAG)', 'Abrir ticket completo vía API', 'Panel básico'] } },
    { t: { pt: 'Fase 2 · Integração completa', en: 'Phase 2 · Full integration', es: 'Fase 2 · Integración completa' }, w: { pt: '+6 semanas', en: '+6 weeks', es: '+6 semanas' },
      i: { pt: ['Webhooks e notificações proativas', 'Incidente em massa (agrupamento)', 'Predictive Intelligence + Now Assist', 'Leitura de print e CSAT no chat'], en: ['Webhooks and proactive notifications', 'Major incident clustering', 'Predictive Intelligence + Now Assist', 'Screenshot reading and in-chat CSAT'], es: ['Webhooks y notificaciones proactivas', 'Incidente masivo (agrupación)', 'Predictive Intelligence + Now Assist', 'Lectura de captura y CSAT en el chat'] } },
    { t: { pt: 'Fase 3 · Automação e gestão', en: 'Phase 3 · Automation & insights', es: 'Fase 3 · Automatización y gestión' }, w: { pt: '+8 semanas', en: '+8 weeks', es: '+8 semanas' },
      i: { pt: ['Reset/desbloqueio com MFA', 'Voz e multilíngue', 'Pergunte ao Atlas + planos de ação', 'Revisão automática de artigos'], en: ['MFA reset/unlock', 'Voice and multilingual', 'Ask Atlas + action plans', 'Automatic article reviews'], es: ['Reset/desbloqueo con MFA', 'Voz y multilingüe', 'Pregúntale a Atlas + planes de acción', 'Revisión automática de artículos'] } },
  ],
};

const ARCH_UI = {
  kicker: { pt: 'Arquitetura de referência', en: 'Reference architecture', es: 'Arquitectura de referencia' },
  title: { pt: 'Como o Atlas funciona de verdade', en: 'How Atlas really works', es: 'Cómo funciona Atlas de verdad' },
  sub: { pt: 'Microsoft Teams + Azure + Entra ID + ServiceNow · escolha um fluxo ou clique em um componente', en: 'Microsoft Teams + Azure + Entra ID + ServiceNow · pick a flow or click a component', es: 'Microsoft Teams + Azure + Entra ID + ServiceNow · elige un flujo o haz clic en un componente' },
  all: { pt: 'Visão geral', en: 'Overview', es: 'Vista general' },
  legend: { pt: 'Legenda', en: 'Legend', es: 'Leyenda' },
  flowSteps: { pt: 'Passo a passo do fluxo', en: 'Flow step by step', es: 'Paso a paso del flujo' },
  pick: { pt: 'Escolha um fluxo acima para ver o caminho dos dados, ou clique em qualquer componente para ver o que ele faz.', en: 'Pick a flow above to see the data path, or click any component to see what it does.', es: 'Elige un flujo arriba para ver el camino de los datos, o haz clic en cualquier componente para ver qué hace.' },
  caveats: { pt: 'Pontos de atenção (onde a demo simplifica)', en: 'Watch-outs (where the demo simplifies)', es: 'Puntos de atención (donde la demo simplifica)' },
  roadmap: { pt: 'Roteiro de implementação', en: 'Implementation roadmap', es: 'Hoja de ruta de implementación' },
  note: { pt: 'Observação', en: 'Note', es: 'Observación' },
};

const Arch = {
  flow: null, sel: null,

  mount() {
    const pane = $('#pane-arch');
    pane.innerHTML = `
    <div class="ar">
      <header class="ar-head">
        <div><small class="ar-kicker">${ic('layers', 13)} ${L3(ARCH_UI.kicker)}</small><h1>${L3(ARCH_UI.title)}</h1><p>${L3(ARCH_UI.sub)}</p></div>
        <div class="ar-flows">
          <button class="chip-sug on" data-f="">${L3(ARCH_UI.all)}</button>
          ${ARCH.flows.map((f, i) => `<button class="chip-sug" data-f="${f.id}"><b>${i + 1}</b> ${esc(L3(f.t))}</button>`).join('')}
        </div>
      </header>
      <div class="ar-main">
        <div class="ar-canvas">${this.svg()}</div>
        <aside class="ar-side">
          <div class="ar-legend"><small>${L3(ARCH_UI.legend)}</small>${Object.keys(FEAS).map(k => `<span class="lg f-${k}"><i></i>${L3(FEAS[k])}</span>`).join('')}</div>
          <div class="ar-panel"><p class="muted">${L3(ARCH_UI.pick)}</p></div>
        </aside>
      </div>
      <div class="ar-cards">
        <section class="ar-card verdict">
          <h3>${ic('check', 18)} ${L3(ARCH.verdict.t)}</h3>
          <p>${L3(ARCH.verdict.d)}</p>
          <div class="ar-bar">${ARCH.verdict.bars.map(([k, v]) => `<i class="f-${k}" style="width:${v}%" title="${L3(FEAS[k])}: ${v}%"></i>`).join('')}</div>
          <div class="ar-bar-l">${ARCH.verdict.bars.map(([k, v]) => `<span class="f-${k}"><i></i>${L3(FEAS[k])} · ${v}%</span>`).join('')}</div>
        </section>
        <section class="ar-card">
          <h3>${ic('alert', 18)} ${L3(ARCH_UI.caveats)}</h3>
          <ul class="ar-cav">${ARCH.caveats.map(c => `<li>${md(L3(c))}</li>`).join('')}</ul>
        </section>
        <section class="ar-card">
          <h3>${ic('calendar', 18)} ${L3(ARCH_UI.roadmap)}</h3>
          <ol class="ar-road">${ARCH.phases.map(p => `<li><div><b>${L3(p.t)}</b><small>${L3(p.w)}</small></div><ul>${L3(p.i).map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol>
        </section>
      </div>
    </div>`;
    $$('.ar-flows [data-f]', pane).forEach(b => b.onclick = () => this.setFlow(b.dataset.f || null));
    $$('.ar-node', pane).forEach(g => g.onclick = () => this.select(g.dataset.id));
  },

  anchor(a, b) {
    const A = ARCH.nodes[a], B = ARCH.nodes[b];
    const ac = [A.x + A.w / 2, A.y + A.h / 2], bc = [B.x + B.w / 2, B.y + B.h / 2];
    const dx = bc[0] - ac[0], dy = bc[1] - ac[1];
    const horiz = (A.x + A.w < B.x - 8) || (B.x + B.w < A.x - 8);
    if (horiz) {
      const p1 = [dx > 0 ? A.x + A.w : A.x, ac[1]], p2 = [dx > 0 ? B.x : B.x + B.w, bc[1]];
      const m = (p2[0] - p1[0]) / 2;
      return `M${p1[0]} ${p1[1]} C${p1[0] + m} ${p1[1]} ${p2[0] - m} ${p2[1]} ${p2[0]} ${p2[1]}`;
    }
    const p1 = [ac[0] + Math.max(-A.w / 3, Math.min(A.w / 3, dx / 3)), dy > 0 ? A.y + A.h : A.y];
    const p2 = [bc[0] - Math.max(-B.w / 3, Math.min(B.w / 3, dx / 3)), dy > 0 ? B.y : B.y + B.h];
    const m = (p2[1] - p1[1]) / 2;
    return `M${p1[0]} ${p1[1]} C${p1[0]} ${p1[1] + m} ${p2[0]} ${p2[1] - m} ${p2[0]} ${p2[1]}`;
  },

  svg() {
    const zones = ARCH.zones.map(z => `<g class="ar-zone ${z.cls}"><rect x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="14"/><text x="${z.x + 14}" y="${z.y + 22}">${esc(L3(z.t))}</text></g>`).join('');
    const edges = ARCH.edges.map(([a, b]) => `<path class="ar-edge" data-e="${a}-${b}" d="${this.anchor(a, b)}" marker-end="url(#ar-arrow)"/>`).join('');
    const nodes = Object.entries(ARCH.nodes).map(([id, n]) => `
      <g class="ar-node f-${n.f}" data-id="${id}" tabindex="0" role="button" aria-label="${esc(L3(n.t))}">
        <rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="9"/>
        <rect class="ar-strip" x="${n.x}" y="${n.y}" width="4" height="${n.h}" rx="2"/>
        <foreignObject x="${n.x + 10}" y="${n.y + 4}" width="${n.w - 16}" height="${n.h - 8}">
          <div xmlns="http://www.w3.org/1999/xhtml" class="ar-n">
            <b>${ic(n.icon, 14)} ${esc(L3(n.t))}</b>
            <small>${esc(L3(n.s))}</small>
          </div>
        </foreignObject>
        <circle class="ar-step" cx="${n.x + n.w - 4}" cy="${n.y + 4}" r="0"/>
      </g>`).join('');
    return `<svg viewBox="0 0 1200 620" class="ar-svg" role="img" aria-label="${esc(L3(ARCH_UI.title))}">
      <defs><marker id="ar-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" class="ar-arrowhead"/></marker></defs>
      ${zones}<g class="ar-edges">${edges}</g>${nodes}</svg>`;
  },

  setFlow(id) {
    this.flow = id; this.sel = null;
    const pane = $('#pane-arch');
    $$('.ar-flows [data-f]', pane).forEach(b => b.classList.toggle('on', (b.dataset.f || null) === id));
    const f = ARCH.flows.find(x => x.id === id);
    pane.querySelector('.ar-svg').classList.toggle('is-flow', !!f);
    $$('.ar-edge', pane).forEach(e => e.classList.toggle('on', !!f && f.edges.includes(e.dataset.e)));
    const involved = new Set(f ? f.edges.flatMap(e => e.split('-')) : []);
    $$('.ar-node', pane).forEach(n => { n.classList.toggle('on', involved.has(n.dataset.id)); n.classList.remove('sel'); });
    const panel = $('.ar-panel', pane);
    if (!f) { panel.innerHTML = `<p class="muted">${L3(ARCH_UI.pick)}</p>`; return; }
    panel.innerHTML = `<h4>${L3(ARCH_UI.flowSteps)}</h4><b class="ar-ft">${esc(L3(f.t))}</b>
      <ol class="ar-steps">${L3(f.steps).map((s, i) => `<li style="--d:${i * 120}ms"><span>${i + 1}</span><p>${esc(s)}</p></li>`).join('')}</ol>`;
    Sound.play('tap');
  },

  select(id) {
    const n = ARCH.nodes[id];
    const pane = $('#pane-arch');
    $$('.ar-node', pane).forEach(g => g.classList.toggle('sel', g.dataset.id === id));
    $('.ar-panel', pane).innerHTML = `
      <span class="ar-badge f-${n.f}"><i></i>${L3(FEAS[n.f])}</span>
      <h4 class="ar-nt">${ic(n.icon, 16)} ${esc(L3(n.t))}</h4>
      <small class="ar-ns">${esc(L3(n.s))}</small>
      <p>${esc(L3(n.d))}</p>
      ${n.n ? `<div class="ar-note"><b>${L3(ARCH_UI.note)}:</b> ${esc(L3(n.n))}</div>` : ''}`;
  },
};
