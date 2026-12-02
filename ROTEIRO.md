# Atlas: roteiro da demo

## Como abrir

**Opção 1 (mais simples):** dê dois cliques em `demo/index.html`. Abre no Edge ou no Chrome, sem precisar de internet nem de instalar nada.

**Opção 2 (servidor local):**

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory demo
```

Depois acesse http://127.0.0.1:8765

- Coloque o navegador em **tela cheia (F11)**. Funciona melhor em 1440×900 ou maior.
- Para trocar os nomes (usuário, técnico, empresa), edite o bloco `CONFIG` no início de `demo/js/core.js`.
- Parâmetros de URL:
  - `?speed=1` muda a velocidade (o padrão é **0,5×**, calmo). Também dá para trocar na barra de controles, ao lado do botão **Apresentar** (0,5× · 1× · 2× · 3×), ou com as teclas **−** e **+**, inclusive no meio da apresentação;
  - `?theme=dark` abre no tema escuro;
  - `?view=split` abre direto na visão lado a lado;
  - `?lang=en` ou `?lang=es` abre direto em inglês ou espanhol.

## Referências técnicas e licenças

A página `referencias/` (ícone de livro na barra de controles) lista cada componente do Atlas com o que é configurável, parametrizável e o que precisa ser desenvolvido, além das licenças, dos planos, dos pré-requisitos e dos links da documentação oficial. Tem filtros, checklist do que já temos e botão de imprimir/PDF.

## Idiomas: PT · EN · ES

- Na barra de controles, os botões **PT / EN / ES** trocam o idioma da demo inteira: Teams, ServiceNow, painel do gestor, chats com o time, console de integração, voz e respostas da IA.
- Ao trocar, a demo **recomeça do início**. Escolha o idioma antes de apresentar.
- Dá para escrever ou falar com o Atlas em qualquer um dos três idiomas: ele entende português, inglês e espanhol.
- O microfone reconhece a fala no idioma escolhido.
- Ficam no idioma original:
  - os nomes das pessoas e do grupo "Melhor Grupo Hackathon IS IT";
  - os dados técnicos (JSON) dentro do console de integração.

## Atalhos de teclado

| Tecla | O que faz |
|---|---|
| **A** | Apresentação automática, cena principal (do Antes/Depois até o painel do gestor) |
| **S** | Cena extra: desbloqueio automático de conta com MFA |
| **Espaço** | Pausa e continua a apresentação para falar com calma. O botão **Apresentar** vira **Pausar/Continuar**, e o **X** ao lado para tudo |
| **Esc** | Para a apresentação automática |
| **0 – 5** | Antes/Depois · Teams · Lado a lado · ServiceNow · Gestor · **Arquitetura** |
| **6** | Computador do Rafael: o Outlook com o erro (prólogo) |
| **− / +** | Velocidade: 0,5× · 1× · 2× · 3× (vale na hora, inclusive no meio da apresentação) |
| **M** | Música ambiente: desligada → calma → tech |
| **V** | Fala com o Atlas pelo microfone (o mesmo que clicar no ícone de microfone do chat) |
| **I** | Abre ou fecha o painel "Integração ao vivo" (chamadas de API em tempo real) |
| **D** | Tema claro ou escuro |
| **R** | Reinicia a demo |
| **H** | Esconde ou mostra a barra de controles. Ela também some sozinha; para trazer de volta, passe o mouse no rodapé, clique na alça **"Controles"** no meio da parte de baixo da tela ou aperte **H** de novo |

### Som

- O botão de **som** na barra de controles abre o menu de áudio:
  - **música ambiente**: Desligada, Ambiente calmo ou Tech suave;
  - **volume** da música;
  - **efeitos sonoros**: notificações do Teams, envio de mensagem e sucesso.
- A música é gerada pelo próprio navegador: não precisa de internet e não tem direitos autorais. Ela começa desligada.
- Teste o volume no som da sala antes. **Ambiente calmo** é o melhor para falar por cima.
- Se você reiniciar uma cena (A ou S no meio da demo), aparece o botão **"Começar apresentação"**. É regra do navegador: o som só é liberado depois de um clique.

### Print do erro

No chat do Atlas, o clipe tem dois prints de exemplo:
- **erro do Outlook**: o Atlas lê o código 0x800CCC0E e segue o roteiro principal;
- **erro que o Atlas não conhece** (sistema fictício FaturaWeb): ele admite que ainda não sabe, oferece **abrir um chamado para o Help Desk** e explica que a solução vira artigo e ele aprende.

Também dá para carregar uma imagem do computador, **colar com Ctrl+V**, **arrastar para o chat** ou escolher do **OneDrive**. Com uma imagem própria, o Atlas diz que não reconheceu o erro: se o texto indicar o assunto, ele orienta por ele; senão, oferece o chamado para aprender.

### Conversa livre (deixe a banca digitar)

O Atlas entende mais do que os 4 assuntos do card:
- **Assuntos:** e-mail, computador lento, VPN, conta bloqueada, **troca de senha** (com troca guiada e página segura), **acesso a pastas**, **impressora**, **microfone/câmera** e **instalar programas**.
- **Pedidos vagos** ("minha senha", "acesso", "teams"): ele pergunta o que a pessoa precisa.
- **Conversa social:** oi, tudo bem, quem é você, ajuda, obrigado, tchau, "quero falar com um atendente".
- **Troca de assunto a qualquer momento:** ele pergunta se é para mudar ou muda direto quando a pessoa diz "também" ou "outra coisa". O chamado aberto continua sendo acompanhado.
- **O que ele não conhece:** vira o card "ainda não sei, mas quero aprender" e um chamado para o Help Desk. Quando resolvido, aparece "O Atlas aprendeu algo novo".
- Mensagens enviadas enquanto ele pensa ficam na fila; nada se perde.

### Teams "de verdade" (tudo clicável)

Na barra lateral do Teams, tudo abre: **Atividade**, **Equipes** (canais, postagens, curtir, responder, postar), **Calendário** (semana, detalhes, nova reunião, entrar na reunião), **Chamadas** (discador, histórico; ligar para o Service Desk mostra a fila de 12 min e sugere o Atlas), **OneDrive** (abrir, carregar e arrastar arquivos; mandar imagem para o Atlas) e **Apps**. Os botões de vídeo e telefone nos chats abrem chamadas e reuniões simuladas, e o avatar no topo muda o status de presença.

### Voz (microfone de verdade)

- Clique no **microfone** do chat ou aperte **V** e fale normalmente. O texto aparece enquanto você fala; clique de novo para enviar, ou pare de falar e ele envia sozinho.
- Usa o reconhecimento de voz do próprio **Edge ou Chrome**. Precisa de permissão de microfone e de **internet**.
- Se não houver microfone, permissão ou internet, entra o **modo demonstração**: a frase "falada" aparece sozinha. A demo nunca trava.
- **Teste antes na sala**: permita o microfone uma vez no navegador da apresentação.

### Pergunte ao Atlas (painel do gestor)

- No painel do gestor, o gestor pergunta em linguagem natural e a IA responde com texto, gráfico e uma ação.
- Há quatro perguntas prontas, que também funcionam digitadas com outras palavras:
  - **VPN**: a ação é avisar os 214 afetados;
  - **economia do mês**;
  - **artigos que precisam de atualização**;
  - **equipe sobrecarregada**.
- Depois do gráfico, o Atlas sugere um **plano de ação**: passos reais de ITSM, cada um com responsável, prazo e impacto estimado. Ao clicar em **"Aprovar plano e criar tarefas"**, ele cria os registros no ServiceNow (Change, Problem, KB, tarefas) e avisa os responsáveis no Teams.
- A apresentação automática termina com a pergunta sobre VPN e a aprovação do plano.

### Chats com o time

- **Favoritos:**
  - **Melhor Grupo Hackathon IS IT**: Kessila, Juliana, Erik, Felipe, Rocio e Ruben, com memes;
  - **Mauricio Sguario** (seu chefe).
- **Sponsors:** **Mathias Arrue** e **Daniel Descalzo**. As conversas deles contam as dores do projeto (40 chamados de Outlook em uma manhã; duplicados vinculados na mão). Bom para citar no pitch.
- Os membros do time estão em **Recentes**.
- Dá para responder em qualquer chat: alguém do time "digita" e responde.

Também dá para apresentar **manualmente**, clicando em tudo. Se o ServiceNow não estiver na tela, o técnico age sozinho depois de alguns segundos (assume o chamado, comenta e resolve quando o usuário confirmar).

---

## Quem é quem na tela

A demo conta a história em **4 capítulos**, sempre com o papel visível:
1. **Colaborador pede ajuda** (Rafael · computador e Teams);
2. **Técnico resolve** (Lucas · ServiceNow);
3. **Colaborador avalia** (Rafael · Teams);
4. **Gestor acompanha** (Mauricio · Painel do gestor).

Três recursos deixam a troca de papel clara:
- **Barra de papel no topo:** sempre mostra quem está na tela. No lado a lado, cada metade tem o seu rótulo, e o selo **AGORA** marca quem está agindo; a outra metade fica esmaecida.
- **Cartão de capítulo:** na apresentação automática, cada troca de papel começa com um cartão ("Capítulo 2 de 4 · Agora você é o técnico") e uma frase do que vai acontecer. Bom momento para apertar **Espaço** e falar.
- **Capítulos no canto direito da barra:** mostram em que parte da história você está.

## Roteiro do pitch (cerca de 4 minutos em 0,5×)

**0:00 · Aperte A: abre na tela Antes/Depois.** *(Espaço para pausar e falar.)*
- *Fala:* "Hoje, para pedir ajuda de TI, o colaborador sai do Teams, entra no portal, preenche **12 campos obrigatórios** e espera **47 minutos**. Depois, o técnico liga para perguntar tudo de novo. Com o Atlas, são três mensagens no Teams."

**0:25 · Capítulo 1: o colaborador.** O computador do Rafael:
- Ele clica em **Enviar/Receber** no Outlook e aparece o **erro**.
- Ele aperta **Win + Shift + S** (as teclas aparecem na tela) e **recorta o erro**.
- Clica no **Teams** na barra de tarefas, **pesquisa "Atlas"**, abre o chat e cola o print com **Ctrl + V**.
- *Fala:* "Exatamente o que qualquer pessoa faz hoje: tira um print. A diferença é para onde ele vai."

**0:50 · O usuário envia o print e escreve uma frase.**
- O Atlas **lê a imagem**: destaca o código **0x800CCC0E** e explica o que ele significa.
- Mostre o Atlas "pensando": lê o print, **busca na base do ServiceNow** e monta a resposta.
- Destaque a etiqueta **"Gerado por IA"**, as **citações [1] [2]** ligadas aos artigos KB e o feedback 👍👎.
- *Fala:* "A resposta usa só a base oficial da empresa, com a fonte de cada orientação."

**0:50 · "Ainda não resolveu".** *(Espaço para pausar aqui.)*
- **"Você não está sozinho: 14 colegas relataram o mesmo."** O Atlas encontrou um incidente em massa ativo.
- O chamado já vem preenchido: categoria, item afetado, **prioridade sugerida pela IA** e as tentativas já feitas.
- *Fala:* "O usuário só confere e confirma. E o chamado já nasce vinculado ao incidente principal; o suporte age uma vez só."

**1:20 · Capítulo 2: o técnico. Chamado criado → a tela divide.**
- À esquerda, o Teams. À direita, o **ServiceNow** recebendo o incidente **ao vivo**: os campos se preenchem, chega a transcrição da conversa e aparece o resumo do **Now Assist**.
- Aperte **I** para mostrar as chamadas de API passando entre Teams, Atlas, ServiceNow e IA.
- *Fala:* "Nada aqui é digitado de novo. O técnico já sabe tudo."

**1:50 · O técnico assume.** Aparece uma notificação no Teams ("Lucas assumiu seu chamado"). O técnico responde com o Now Assist e o comentário chega no chat do usuário.

**2:10 · O usuário confirma no Teams → o técnico resolve.** Capítulo 3: de volta ao colaborador, no Teams: aparece o card de resolução, o aviso de que os outros 14 colegas também foram avisados, e a **pesquisa de satisfação dentro do chat**.

**2:30 · Capítulo 4: o gestor (Mauricio).** No painel, os números se atualizam ao vivo:
- **64% resolvidos sem chamado**;
- 1ª resposta em **3 min** (antes: 47 min);
- **312 h** do suporte economizadas no mês;
- CSAT de **4,7**.
- O gestor pergunta: *"Por que os chamados de VPN subiram?"*. O Atlas responde com a causa, o gráfico e um **plano de ação com 4 passos**. O gestor aprova, e as tarefas nascem no ServiceNow.
- *Fala:* "O Atlas não só atende: ele ajuda a gestão a agir."

**2:50 · Aperte 5 → Arquitetura.** Clique no fluxo **2 · Chamado + incidente em massa**.
- *Fala:* "Isso não é ficção. São produtos que a empresa já usa: Teams, Azure, Entra ID e ServiceNow. Cerca de 90% é nativo ou configuração; o desenvolvimento sob medida é só o orquestrador. O MVP sai em 6 semanas."

**Opcional · cena extra (tecla S, cerca de 40 s).** "E quando dá para resolver sem técnico?"
- Conta bloqueada → o Atlas oferece **"Desbloquear agora"**.
- Confirmação pelo **Authenticator** (o celular aparece na tela com o número).
- Um fluxo do ServiceNow desbloqueia a conta no **Entra ID** e desconecta os 2 aparelhos com a senha antiga.
- Resolvido em cerca de 15 segundos. *Fala:* "O Atlas não só responde: ele resolve."

**3:10 · Fechamento.** "Suporte onde as pessoas já estão. Menos chamados, chamados melhores e um técnico que já começa sabendo o que fazer."

---

## Perguntas prováveis da banca

**"Isso é real ou é protótipo?"**
É um protótipo navegável com dados fictícios. Cada passo corresponde a uma API que existe de verdade (o painel "Integração ao vivo" mostra quais):
- **Teams:** bot com Bot Framework / Teams AI Library, Adaptive Cards 1.5, mensagens proativas, feed de Atividade.
- **ServiceNow:**
  - Table API (`/api/now/table/incident`);
  - Attachment API;
  - Knowledge API;
  - Predictive Intelligence (sugestão de categoria, prioridade e grupo);
  - Business Rules com Outbound REST (webhook de volta para o bot);
  - Assessments (pesquisa de satisfação);
  - Now Assist (resumo e resposta sugerida).
- **IA:** RAG somente sobre os artigos da base, com guardrails e mascaramento de dados pessoais.

**"A IA lê qualquer print mesmo?"**
Na solução real, sim: um modelo com visão faz o OCR, extrai o código de erro e usa esse código na busca da base de conhecimento. Na demo, o print de exemplo é fixo.

**"O desbloqueio automático é seguro?"**
- Só roda depois de um login reforçado com MFA (Acesso Condicional do Entra ID). No celular, aparece o mesmo número do Authenticator.
- Quem executa é um fluxo aprovado do ServiceNow (Flow Designer + Integration Hub). O bot não tem permissão direta.
- Cada execução fica registrada como um incidente resolvido, com trilha de auditoria.

**"Dá para fazer de verdade? Quanto tempo?"** (mostre a tela **Arquitetura**, tecla 5)
- Sim. Cerca de 52% da solução é nativo, 38% é configuração e 10% é desenvolvimento (só o orquestrador do Atlas).
- Roteiro:
  - **MVP em 6 semanas**: bot, respostas com a base, abertura de chamado;
  - **+6 semanas**: webhooks, incidente em massa, Now Assist;
  - **+8 semanas**: automações, voz, perguntas do gestor e planos de ação.
- A própria tela lista, com honestidade, onde a demo simplifica.
  - **Desbloqueio:** no Entra ID só na nuvem, o bloqueio expira sozinho e não há API para desbloquear. O caminho real é reset de senha com MFA, ou desbloqueio no AD local via MID Server.
  - **Número do Authenticator:** o bot não dispara esse número por API. Ele vem de um login reforçado.
  - **Licenças:** Now Assist e Predictive Intelligence exigem planos específicos do ServiceNow.

**"Por que não usar só o Virtual Agent do ServiceNow no Teams?"**
O Atlas agrega três coisas que o fluxo padrão não faz sozinho:
- detecta incidente em massa a partir das conversas;
- envia contexto completo, tentativas e transcrição para o técnico;
- mantém a conversa técnico ↔ usuário no Teams, sincronizada com o chamado.

**"E a segurança?"**
- A identidade do usuário vem do Entra ID.
- O Atlas nunca pede senha.
- Dados pessoais são mascarados antes de ir para a IA.
- A IA responde apenas com conteúdo da base oficial.

**"Qual o ganho?"**
- Menos chamados abertos (resolução por autoatendimento).
- Menos tempo de triagem (o chamado chega completo e já atribuído).
- Incidentes em massa detectados mais cedo.
- Satisfação medida em cada atendimento.

---

## E o Figma?

O conector do Figma nesta sessão precisa de autorização (via `/mcp`). Assim que ele estiver autorizado, dá para gerar os frames direto.

Enquanto isso, o caminho mais rápido: abra a demo no navegador e use o plugin **html.to.design** no Figma para importar cada tela como camadas editáveis (Teams, Lado a lado, ServiceNow, Gestor, nos temas claro e escuro).
