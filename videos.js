// Guias por vídeo (versão 3: resumo curto + blocos detalhados com Faça / Fale / Confira).
// Baseado nos roteiros 02_roteiros_curso e 05_desafio/02_roteiros, GUIA_GRAVACAO.md e RELATORIO_QA.md do kit.
window.GUIA.videos = [

// ===================================================================== C3.2
{
  id: 'C3.2', quem: 'G', titulo: 'Organizando as instruções do projeto', min: 6, estudio: '20 a 25 min',
  trilha: 'Curso · Aula 3 (Contexto)',
  resumo: {
    antes: `O jogo Orbital tem um menu e um alvo parado no centro, ainda sem pontos. No vídeo anterior, o Thales explicou em câmera que um pedido vago, como “adicione pontuação”, deixa a IA chutando.`,
    agora: `Escrever as regras do jogo num arquivo (<code>INSTRUCOES.md</code>), entregar esse arquivo ao Copilot e pedir um resumo para provar que ele leu. <b>Nenhum código muda.</b>`,
    fim: `A pasta do Orbital com o <code>INSTRUCOES.md</code> dentro. Não apague: ela é a pasta B do próximo vídeo (C3.3).`
  },
  baixar: [
    { href: 'downloads/C3.2-com-contexto.zip', desc: 'O projeto que você abre no VS Code' },
    { href: 'downloads/C3.3-A-sem-contexto.zip', desc: 'Já baixe também: é usado no próximo vídeo' },
    { href: 'arquivos/INSTRUCOES.md', desc: 'O texto das regras (também dá para copiar logo abaixo)' }
  ],
  preparar: [
    `Descompacte <b>C3.2-com-contexto.zip</b>, abra no VS Code só essa pasta (File → Open Folder) e rode <code>npm ci</code> no terminal.`,
    `<b>Teste rápido, sem gravar</b> (decide o bloco 2): crie a pasta <code>.github</code> e dentro dela o arquivo <code>copilot-instructions.md</code> com o texto das regras. Abra um chat novo e pergunte “quanto vale cada alvo?”. Se a resposta mostrar o arquivo em “References” (referências) e responder 10, o automático <b>funciona</b>. Anote. Depois apague a pasta <code>.github</code>.`,
    `Deixe o texto das regras pronto para colar (botão Copiar abaixo).`
  ],
  pasta: `C3.2-com-contexto`,
  textos: [{ nome: 'Texto do INSTRUCOES.md (para colar no arquivo novo)', txt: "# Instruções do projeto Orbital\n\n## Objetivo\nCriar um jogo 2D de navegador com código acessível a iniciantes.\n\n## Tecnologias\nHTML, CSS, JavaScript, PixiJS v8 e Vite. Não incluir backend, login, banco de dados nem dependências adicionais sem aprovação.\n\n## Regras\n- Implementar uma tarefa por vez, explicar o plano e aguardar aprovação antes de editar ou executar comandos.\n- Usar nomes claros e comentários em português quando úteis.\n- Preservar funcionalidades existentes; explicar os arquivos alterados e como testar.\n- Cada alvo clicado vale exatamente 10 pontos; clique no fundo não vale.\n- Partida dura 30 segundos; após terminar, bloquear pontuação e exibir resultado.\n- Reiniciar restaura pontuação, tempo e estado; não duplicar temporizadores.\n- Manter menu inicial e visual espacial simples; alvos inteiros dentro da área.\n- Nunca compartilhar segredos; não publicar nem instalar dependências extras sem aprovação.\n" }],
  blocos: [
    { t: '00:00–02:00', titulo: 'Criar o arquivo de regras',
      faca: [
        'Mostre o VS Code com a pasta do projeto aberta.',
        'No Explorer (lado esquerdo), clique no ícone de “New File” na raiz do projeto (fora da pasta src) e dê o nome <code>INSTRUCOES.md</code>.',
        'Cole o texto das regras e salve (Ctrl+S).',
        'Role devagar pelas três partes: Objetivo, Tecnologias e Regras.'
      ],
      fala: `No vídeo anterior, o Thales mostrou que “adicione pontuação” é um pedido vago. Quantos pontos? Quando? Zera ao reiniciar? Agora vamos responder essas perguntas uma vez só, num arquivo. Criei aqui o INSTRUCOES.md. Ele tem três partes: o objetivo do projeto, as tecnologias que podemos usar e as regras. Olha as regras do jogo: cada alvo vale exatamente 10 pontos, a partida dura 30 segundos e reiniciar zera tudo. E tem também regras de comportamento para o agente: fazer uma tarefa por vez e pedir aprovação antes de mexer.`,
      confira: 'O arquivo está na raiz do projeto, ao lado do index.html.' },
    { t: '02:00–04:00', titulo: 'Entregar as regras ao Copilot',
      faca: [
        '<b>Se o teste rápido funcionou:</b> crie a pasta <code>.github</code>, dentro dela o arquivo <code>copilot-instructions.md</code>, cole o mesmo texto e salve.',
        '<b>Se não funcionou (ou ficou em dúvida):</b> não crie nada. Abra o chat e mostre o botão de anexar (o clipe ou “Add Context”). Ou mostre que dá para arrastar o arquivo do Explorer para dentro do chat.'
      ],
      fala: `Existem dois jeitos de entregar essas regras ao Copilot. O primeiro é automático: um arquivo com o nome exato copilot-instructions.md, dentro de uma pasta .github. Quando o plano e o editor suportam, o Copilot lê esse arquivo sozinho em toda conversa. O segundo jeito funciona sempre: anexar o arquivo na conversa, como um anexo de e-mail. <i>(Diga qual dos dois você vai usar.)</i> O importante não é o jeito: é conferir que ele realmente recebeu.`,
      confira: 'Você sabe qual dos dois caminhos está usando antes de ir para o bloco 3.' },
    { t: '04:00–06:00', titulo: 'Conferir que ele leu',
      faca: [
        'Abra um chat novo, no modo de conversa (Ask).',
        'Se estiver no caminho do anexo, anexe o <code>INSTRUCOES.md</code>.',
        'Cole o prompt abaixo e envie.',
        'Leia a resposta em voz alta procurando três coisas: <b>+10 por alvo</b>, <b>30 segundos</b> e <b>reiniciar zera</b>.',
        'Mostre que nenhum arquivo foi alterado (o ícone de Source Control sem números novos).'
      ],
      prompt: { id: 'C3.2-P01', txt: 'Leia o arquivo INSTRUCOES.md que anexei (ou as instruções do projeto disponíveis). Resuma objetivo, tecnologias, regras de pontuação e reinício. Aponte dúvidas. Não altere arquivos.' },
      fala: `Para ter certeza de que ele recebeu, eu peço um resumo, sem deixar mexer em nada. <i>(Leia a resposta.)</i> Olha: ele citou os 10 pontos, os 30 segundos e o reinício. <i>(Se faltar alguma: “Repara que ele não falou do reinício. É por isso que a gente sempre confere.”)</i> Só um cuidado: resumir certo não garante que ele vai seguir as regras sempre. A gente continua revisando. No próximo vídeo vamos ver, na prática, a diferença que esse arquivo faz.`,
      confira: 'A resposta cita as três regras e nenhum arquivo mudou.' }
  ],
  falhou: 'Se o resumo errar uma regra, mostre isso na tela e diga que é exatamente por isso que conferimos. Não precisa regravar.',
  entregar: ['Guarde a pasta <code>C3.2-com-contexto</code>: ela é a pasta B do C3.3.', 'Arquivo do vídeo: <code>C3.2_GIOVANE_B_T01.mp4</code>.']
},

// ===================================================================== C3.3
{
  id: 'C3.3', quem: 'G', titulo: 'Comparando respostas com e sem contexto', min: 8, estudio: '25 a 30 min',
  trilha: 'Curso · Aula 3 (Contexto)',
  resumo: {
    antes: `No C3.2 você criou o <code>INSTRUCOES.md</code> e o Copilot resumiu as regras. O jogo continua sem pontos.`,
    agora: `Um experimento com duas cópias iguais do jogo. Na <b>A</b>, um pedido curto, sem contexto. Na <b>B</b>, um pedido detalhado com o <code>INSTRUCOES.md</code> anexado. Os dois pedem <b>só um plano</b>. Depois você compara as respostas. <b>Nenhum código muda.</b>`,
    fim: `O código fica igual. O que sai daqui é o <b>plano B</b>: copie o texto e guarde (mande para o Thales). Ele é usado no C3.4, que implementa a pontuação.`
  },
  baixar: [
    { href: 'downloads/C3.3-A-sem-contexto.zip', desc: 'Pasta A: o jogo sem nenhum arquivo de instruções' },
    { href: 'downloads/C3.3-B-com-contexto.zip', desc: 'Pasta B: só se você não tiver mais a pasta do C3.2' },
    { href: 'arquivos/INSTRUCOES.md', desc: 'Para anexar na conversa B' }
  ],
  preparar: [
    `Pasta A: descompacte <b>C3.3-A-sem-contexto.zip</b>. Confira que ela <b>não</b> tem <code>INSTRUCOES.md</code> nem pasta <code>.github</code>.`,
    `Pasta B: use a <code>C3.2-com-contexto</code> do vídeo anterior. Se você criou a <code>.github</code> lá, tudo bem, ela pode ficar.`,
    `Abra cada pasta numa janela separada do VS Code e coloque lado a lado (tecla Windows + seta esquerda / direita). A da esquerda é a A.`,
    `Chat novo nas duas janelas.`,
    `Crie um arquivo de notas <b>fora</b> das pastas do projeto (ex.: <code>C:\\grav\\PLANO_C3.3.md</code>) para colar os planos no final.`
  ],
  pasta: `C3.3-A-sem-contexto (esquerda) e C3.2-com-contexto (direita)`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Pedido curto, sem contexto (janela A)',
      faca: [
        'Mostre as duas janelas e diga qual é qual.',
        'Na janela A (esquerda), no chat novo, <b>sem anexar nada</b>, cole o prompt abaixo.',
        'Espere o plano aparecer. Só role por cima, sem comentar ainda.'
      ],
      prompt: { id: 'C3.3-P01', txt: 'Adicione um sistema de pontuação. Por enquanto, proponha apenas um plano, sem alterar arquivos.' },
      fala: `Agora um experimento. Aqui tenho duas cópias idênticas do jogo, mesmo código. Na da esquerda não tem nenhum arquivo de instruções. Vou fazer o pedido mais simples possível: adicione um sistema de pontuação. Só o plano, sem mexer em nada. Vamos ver o que ele propõe.`,
      confira: 'Apareceu um plano e nenhum arquivo mudou.' },
    { t: '02:00–05:00', titulo: 'Pedido detalhado, com contexto (janela B)',
      faca: [
        'Na janela B (direita), no chat novo, anexe o <code>INSTRUCOES.md</code>.',
        'Cole o prompt abaixo e envie.',
        'Espere o plano aparecer.'
      ],
      prompt: { id: 'C3.3-P02', txt: 'Considerando INSTRUCOES.md, planeje a pontuação do Orbital: cada alvo clicado vale exatamente 10 pontos, o alvo muda de posição e a interface mantém o visual atual. Preserve a tela inicial. Não altere arquivos ainda. Indique como testar.' },
      fala: `Na outra cópia eu faço diferente. Anexo o arquivo de instruções e escrevo um pedido com detalhes: cada alvo vale exatamente 10 pontos, o alvo muda de lugar, não mexer no visual nem na tela inicial, e me diga como testar. Repara quantas decisões eu já tomei por ele.`,
      confira: 'Apareceu um segundo plano e nenhum arquivo mudou.' },
    { t: '05:00–08:00', titulo: 'Comparar lado a lado',
      faca: [
        'Com as duas respostas na tela, aponte com o mouse, nesta ordem:',
        '1) Quanto vale cada ponto? Na A ele inventou um valor ou perguntou?',
        '2) O que acontece se clicar fora do alvo?',
        '3) Ele falou em manter o menu e o visual?',
        '4) Ele disse como testar?',
        'Mostre que nenhum arquivo mudou nas duas janelas.'
      ],
      fala: `Vamos comparar. <i>(Aponte só o que está de verdade na tela. Exemplo: “Na A ele decidiu sozinho que cada clique vale 1 ponto. Isso é uma suposição. Na B está 10, porque a gente disse.”)</i> Atenção: o primeiro pedido não está errado. As respostas variam, e às vezes o pedido curto até acerta. A diferença é que, na B, dá para conferir se ficou certo, porque tem critério: três acertos têm que dar 30 pontos. E sendo honesto: mudamos duas coisas ao mesmo tempo, o texto do pedido e o arquivo anexado. A lição é: quanto mais claro você é, mais fácil verificar o resultado. Esse plano da direita é o que vamos implementar a seguir.`,
      confira: 'Você comentou só diferenças que estão na tela.' }
  ],
  falhou: 'Se os dois planos ficarem parecidos, fale isso com naturalidade: “aqui os dois ficaram próximos, mas repare que só o da direita diz como testar”. Não invente diferença.',
  entregar: ['<b>Copie o texto completo do plano B</b> (e o A, de referência) para o <code>PLANO_C3.3.md</code> e mande para o Thales. Ele precisa disso no C3.4.', 'Arquivo do vídeo: <code>C3.3_GIOVANE_B_T01.mp4</code>.']
},

// ===================================================================== C4.2
{
  id: 'C4.2', quem: 'M', titulo: 'Conectando ferramentas ao agente', min: 7, estudio: '25 min',
  trilha: 'Curso · Aula 4 (MCP e Skills)',
  resumo: {
    antes: `O jogo já pontua: cada alvo vale 10 e muda de lugar. Você abriu a aula 4 em câmera (C4.1) explicando contexto, MCP e Skills.`,
    agora: `Mostrar onde se conecta o MCP do GitHub no VS Code, deixando só permissão de leitura. Depois pedir ao Copilot para ler e resumir uma tarefa: o temporizador de 30 segundos. <b>Nenhum código muda.</b>`,
    fim: `A mesma pasta <code>C4-orbital</code>, com o resumo da tarefa no chat. Ela continua no C4.3.`
  },
  decisao: `<b>Não existe issue no GitHub</b> para este vídeo (o Thales não criou). Então: <b>você não precisa abrir o GitHub</b>. A “tarefa” é o arquivo <code>ISSUE-TEMPORIZADOR.md</code>, que já vem dentro do zip. Você abre ele no VS Code. A tela de MCP você só <b>mostra</b> (bloco 2); quem lê a tarefa de verdade é o anexo (bloco 3).`,
  baixar: [
    { href: 'downloads/C4-orbital.zip', desc: 'O projeto (já com ISSUE-TEMPORIZADOR.md dentro). Serve para C4.2, C4.3 e C4.4' },
    { href: 'arquivos/ISSUE-TEMPORIZADOR.md', desc: 'A tarefa avulsa, só por garantia' }
  ],
  preparar: [
    `Descompacte <b>C4-orbital.zip</b>, abra só essa pasta no VS Code e rode <code>npm ci</code>.`,
    `Confira que o <code>ISSUE-TEMPORIZADOR.md</code> aparece no Explorer.`,
    `Abra numa aba do navegador a página oficial: <code>code.visualstudio.com/docs/agent-customization/mcp-servers</code>.`,
    `<b>Ensaie sem gravar</b> onde fica o MCP: Ctrl+Shift+P, digite “MCP” e veja as opções (algo como “MCP: Add Server”). Escolha o servidor do GitHub e faça o login do GitHub agora, fora da gravação. Se pedir plano pago ou não aparecer, tudo bem: no vídeo você só mostra a tela e explica.`
  ],
  pasta: `C4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Mostrar a tarefa que vamos usar',
      faca: [
        'No VS Code, abra o arquivo <code>ISSUE-TEMPORIZADOR.md</code>.',
        'Leia em voz alta o objetivo e os critérios (30 segundos, cliques depois do fim não valem, mostrar resultado e botão Reiniciar).',
        'Troque para o navegador e mostre a página oficial do MCP por alguns segundos.'
      ],
      fala: `No vídeo anterior eu expliquei o MCP: um jeito padrão de ligar o agente a ferramentas de fora, tipo um adaptador. Agora vamos ver na prática. Num time, as tarefas costumam ficar registradas no GitHub, em cartões chamados issues. Aqui eu tenho o texto de uma issue: implementar uma partida de 30 segundos. A ideia do MCP é o agente conseguir ler esse tipo de tarefa direto da ferramenta. E um cuidado importante: hoje a gente só quer <b>ler</b>. Não quero dar ao agente poder para mexer na minha conta.`,
      confira: 'O aluno viu a tarefa e sabe o que é uma issue.' },
    { t: '02:00–05:00', titulo: 'Mostrar onde se conecta o MCP (só leitura)',
      faca: [
        'Ctrl+Shift+P → digite “MCP” → abra a opção de adicionar ou listar servidores.',
        'Mostre o servidor oficial do GitHub. O login já está feito: <b>não mostre token nem tela de login</b>.',
        'Se aparecer a lista de ferramentas do servidor, mostre que dá para deixar só as de leitura (ler issues) e desligar as que criam, editam ou fecham.',
        'Mostre que a aprovação automática está desligada.'
      ],
      fala: `Para conectar, eu sigo a documentação oficial e uso o servidor oficial do GitHub, nunca um de origem desconhecida. O login eu fiz antes, fora da gravação: nunca mostre e nunca cole um token no chat. Olha essa lista: são as ações que o agente poderia fazer com essa conexão. Eu deixo só as de leitura. Criar, editar ou fechar, desligado. E a aprovação automática também fica desligada: cada ação passa por mim.`,
      confira: 'Nenhum token ou dado de conta apareceu na tela.' },
    { t: '05:00–07:00', titulo: 'Pedir o resumo da tarefa (pelo anexo)',
      faca: [
        'Abra um chat novo.',
        'Anexe o <code>ISSUE-TEMPORIZADOR.md</code>.',
        'Fale “Resuma apenas o anexo, sem editar” e cole o prompt abaixo.',
        'Leia o resumo em voz alta.'
      ],
      prompt: { id: 'C4.2-P01', txt: 'Consulte somente a issue de demonstração indicada por mim e resuma seus requisitos. Não crie, edite nem feche issues; não modifique arquivos. Se a ferramenta não estiver disponível, informe isso.' },
      fala: `No plano gratuito essa conexão pode não estar disponível, ou pode estar limitada. Tudo bem: existe um caminho manual que faz o mesmo papel. Copio o texto da tarefa para um arquivo e anexo na conversa. A ideia é a mesma: trazer informação de fora para o agente. <i>(Leia o resumo.)</i> Olha: 30 segundos, depois do fim os cliques não contam, mostrar o resultado e um botão de reiniciar. É isso que a gente vai implementar no próximo vídeo.`,
      confira: 'O resumo cita os critérios e nenhum arquivo mudou.' }
  ],
  falhou: 'Se a tela de MCP não aparecer ou pedir plano pago, mostre isso e diga com honestidade: “no meu plano não está disponível, então vamos pelo caminho manual”. Isso já é o que o roteiro prevê.',
  entregar: ['Arquivo do vídeo: <code>C4.2_MILAN_B_T01.mp4</code>.']
},

// ===================================================================== C4.3
{
  id: 'C4.3', quem: 'M', titulo: 'Utilizando MCP em uma tarefa real', min: 8, estudio: '30 min',
  trilha: 'Curso · Aula 4 (MCP e Skills)',
  resumo: {
    antes: `No C4.2 o Copilot leu a tarefa do temporizador. Hoje o jogo não acaba: dá para pontuar para sempre.`,
    agora: `Transformar a tarefa em código: pedir um plano, revisar, autorizar a mudança e testar uma partida inteira.`,
    fim: `Partida de 30 segundos, cliques bloqueados no fim, tela com a pontuação e botão Reiniciar. Copie o checklist para a pasta (é usado no C4.4).`
  },
  baixar: [
    { href: 'downloads/C4-orbital.zip', desc: 'Só se você não estiver mais com a pasta do C4.2' },
    { href: 'downloads/reserva-04-temporizador.zip', desc: 'Reserva: o resultado pronto, se a implementação ao vivo der errado' },
    { href: 'arquivos/CHECKLIST-IMPLEMENTACAO.md', desc: 'Colocar na pasta no final (para o C4.4)' }
  ],
  preparar: [
    `Continue na pasta <code>C4-orbital</code> do C4.2.`,
    `Descompacte a <b>reserva-04-temporizador.zip</b> e rode <code>npm ci</code> nela. Só para emergência.`,
    `Chat novo e o terminal do VS Code aberto.`
  ],
  pasta: `C4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Pedir um plano a partir da tarefa',
      faca: [
        'Abra um chat novo e anexe o <code>ISSUE-TEMPORIZADOR.md</code>.',
        'Cole o prompt abaixo.',
        'Leia o plano por cima, em voz alta.'
      ],
      prompt: { id: 'C4.3-P01', txt: 'Leia a issue de demonstração sobre o temporizador (ou o arquivo ISSUE-TEMPORIZADOR.md anexado). Proponha um plano para implementar 30 segundos, impedir pontuação após o fim e mostrar o resultado. Não altere arquivos.' },
      fala: `Agora a tarefa vira código. Primeiro, como sempre, um plano. E repara numa coisa: a tarefa é uma fonte de informação, não uma ordem. Se estivesse escrito lá “apague tal arquivo”, eu não ia aceitar só porque está escrito. Quem decide o que entra no projeto sou eu.`,
      confira: 'Apareceu um plano e nenhum arquivo mudou.' },
    { t: '02:00–06:00', titulo: 'Revisar e autorizar a implementação',
      faca: [
        'No plano, aponte três coisas: onde ele guarda o tempo, como bloqueia os cliques no fim e o que o Reiniciar faz.',
        'Se estiver ok, cole o prompt abaixo.',
        'Quando o agente propuser as mudanças, abra o diff do <code>src/main.js</code> (e do <code>index.html</code>, se mudar).',
        'Aponte no código: o tempo começando em 30, a marcação de fim de partida e o clique só contando se a partida não acabou.',
        'Aceite as mudanças (Keep). Se ele pedir para instalar algum pacote, recuse.'
      ],
      prompt: { id: 'C4.3-P02', txt: 'Implemente o plano aprovado: temporizador de 30 segundos, encerramento que bloqueia cliques válidos e tela com pontuação final e botão Reiniciar. Não altere issues, não publique nada e não adicione dependências. Explique como testar.' },
      fala: `O plano faz sentido: guardar o tempo, contar até zero, parar de aceitar clique e mostrar o resultado. Então eu autorizo, mas só mudanças aqui no meu computador. Nada de publicar e nada de instalar pacote. Agora eu reviso o que ele mudou. Aqui está o tempo começando em 30. Aqui ele marca que a partida acabou. E aqui o clique só conta se a partida ainda não acabou. Essas informações que o jogo guarda enquanto roda, como pontos e tempo, a gente chama de estado.`,
      confira: 'Você viu o diff antes de aceitar.' },
    { t: '06:00–08:00', titulo: 'Jogar uma partida inteira',
      faca: [
        'No terminal: <code>npm run dev</code> e abra o endereço que aparecer.',
        'Clique em Jogar e acerte 2 ou 3 alvos.',
        '<b>Espere os 30 segundos inteiros</b> (deixe gravando, a edição corta).',
        'Depois do fim, clique várias vezes onde estava o alvo: os pontos não podem mudar.',
        'Clique em Reiniciar: tem que voltar para 0 pontos e 30 segundos.'
      ],
      fala: `A tarefa veio de outra ferramenta, mas quem confirma que funciona sou eu. Vou jogar uma partida completa. <i>(Espere.)</i> Acabou o tempo. Agora eu clico aqui, e a pontuação não muda. Reinicio: zero pontos e 30 segundos. Está de acordo com a tarefa. No próximo vídeo, a gente transforma essa revisão num procedimento que dá para repetir.`,
      confira: 'Fim aos 30 s, cliques bloqueados, Reiniciar volta para 0 e 30.' }
  ],
  falhou: 'Se o Reiniciar não zerar os pontos, isso é o mesmo bug que o C5.2 mostra depois. Comente, diga “corte” e continue a partir da pasta <code>reserva-04-temporizador</code>. Se travar no limite do Free, mesma coisa.',
  entregar: ['Copie o <code>CHECKLIST-IMPLEMENTACAO.md</code> para dentro da <code>C4-orbital</code>.', 'Arquivo do vídeo: <code>C4.3_MILAN_B_T01.mp4</code>.']
},

// ===================================================================== C4.4
{
  id: 'C4.4', quem: 'M', titulo: 'Reutilizando instruções e processos', min: 5, estudio: '15 min',
  trilha: 'Curso · Aula 4 (MCP e Skills)',
  resumo: {
    antes: `No C4.3 você implementou o temporizador e testou jogando.`,
    agora: `Explicar o que é uma Skill (só a ideia) e usar um checklist em arquivo para o Copilot revisar o temporizador, separando o que ele confirmou do que é chute. <b>Nenhum código muda.</b>`,
    fim: `O mesmo jogo, com uma revisão no chat. Fecha a aula 4. O próximo de tela é o C5.2 (seu).`
  },
  baixar: [
    { href: 'arquivos/CHECKLIST-IMPLEMENTACAO.md', desc: 'O checklist que você mostra e anexa' },
    { href: 'downloads/reserva-04-temporizador.zip', desc: 'Só se não estiver com a pasta do C4.3 (já vem com o checklist)' }
  ],
  preparar: [
    `Continue na <code>C4-orbital</code> e confira que o <code>CHECKLIST-IMPLEMENTACAO.md</code> está lá.`,
    `Chat novo.`
  ],
  pasta: `C4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Explicar o que é uma Skill',
      faca: [
        'Abra o <code>CHECKLIST-IMPLEMENTACAO.md</code>.',
        'Passe pelos 6 passos, apontando com o mouse.'
      ],
      fala: `Em toda funcionalidade nova a gente acaba repetindo os mesmos passos: ler a tarefa, planejar, revisar, testar. Uma Skill é um jeito de empacotar um procedimento assim: uma pasta com instruções que o agente carrega quando a tarefa pede. Aqui eu não vou usar uma Skill de verdade, porque não quero depender de um recurso que talvez não esteja no plano gratuito. Vou usar a versão manual: este checklist, que eu mesmo anexo. A ideia é a mesma: um procedimento que dá para repetir.`,
      confira: 'Ficou claro que o checklist não é uma Skill, é a versão manual.' },
    { t: '02:00–04:00', titulo: 'Pedir a revisão',
      faca: [
        'Anexe o <code>CHECKLIST-IMPLEMENTACAO.md</code> no chat novo.',
        'Cole o prompt abaixo e espere a resposta.'
      ],
      prompt: { id: 'C4.4-P01', txt: 'Leia CHECKLIST-IMPLEMENTACAO.md e revise a funcionalidade de temporizador sem alterar arquivos. Liste critérios atendidos, dúvidas e testes manuais que devo executar; diferencie fatos verificados de hipóteses.' },
      fala: `Peço para ele revisar o temporizador seguindo o checklist, sem alterar nada. E repara na última parte do pedido: diferenciar fatos de hipóteses. Ele leu o código, mas não jogou o jogo. Então ele não pode dizer “testei”.`,
      confira: 'Nenhum arquivo mudou.' },
    { t: '04:00–05:00', titulo: 'Ler o resultado e fechar a aula',
      faca: [
        'Aponte um item que é <b>fato</b> (ex.: “a duração está definida como 30 segundos no código”).',
        'Aponte um item que é <b>hipótese</b> ou um teste manual sugerido.',
        'Se ele disser que “testou” algo, aponte isso como exemplo do que não aceitar.'
      ],
      fala: `Aqui é fato: ele achou no código. Aqui é hipótese: ele acha que funciona, mas quem jogou fomos nós, no vídeo passado. Agora temos um procedimento que dá para usar em toda funcionalidade nova. No próximo módulo, vamos usar esse cuidado para investigar um problema de verdade.`,
      confira: 'Você mostrou a diferença entre fato e hipótese.' }
  ],
  falhou: 'Se o agente disser que executou testes que não executou, aponte na tela. É um ótimo exemplo para o curso, não precisa regravar.',
  entregar: ['Arquivo do vídeo: <code>C4.4_MILAN_B_T01.mp4</code>.']
},

// ===================================================================== C5.2
{
  id: 'C5.2', quem: 'M', titulo: 'Encontrando e corrigindo um bug', min: 8, estudio: '25 min',
  trilha: 'Curso · Aula 5 (Revisar, testar e versionar)',
  resumo: {
    antes: `O Orbital está completo: pontos, 30 segundos e Reiniciar. Você abriu a aula 5 em câmera (C5.1) perguntando “como sabemos que funciona?” e citou justamente o botão de reiniciar.`,
    agora: `Numa cópia com erro preparado de propósito (os pontos não zeram ao reiniciar): mostrar o erro, pedir o diagnóstico antes de corrigir, autorizar só a correção pequena e testar de novo.`,
    fim: `Reiniciar zera pontos e tempo, e o <code>TESTES.md</code> está preenchido. No C5.3 essa correção é registrada com Git.`
  },
  baixar: [
    { href: 'downloads/C5.2-bug.zip', desc: 'O jogo com o erro preparado' },
    { href: 'downloads/reserva-06-versao-final.zip', desc: 'Reserva: o jogo já corrigido' }
  ],
  preparar: [
    `Descompacte <b>C5.2-bug.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Descompacte a reserva e rode <code>npm ci</code> nela também.`,
    `<b>Só para você saber</b> (não fale como se já soubesse): o erro está em <code>src/main.js</code>, na função <code>iniciar()</code>, que não zera os pontos. A correção certa é <b>uma linha</b>: <code>pontos = 0</code>.`,
    `Chat novo e o terminal aberto.`
  ],
  pasta: `C5.2-bug`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Mostrar o erro acontecendo',
      faca: [
        'Diga que esta é uma cópia com um erro preparado de propósito.',
        '<code>npm run dev</code>, abra o endereço, clique em Jogar.',
        'Acerte <b>1 alvo</b> (10 pontos).',
        'Espere os 30 segundos acabarem.',
        'Clique em Reiniciar: o placar começa em <b>10</b>, e não em 0.'
      ],
      fala: `No vídeo anterior eu perguntei: como a gente sabe que funciona? Para praticar, preparamos de propósito uma cópia do jogo com um erro. Olha: faço 10 pontos, espero acabar, clico em Reiniciar, e o placar começa em 10. Deveria começar em zero. Esse é o nosso bug. E o primeiro passo é sempre esse: conseguir fazer o erro acontecer de novo.`,
      confira: 'O placar mostrou 10 depois de reiniciar.' },
    { t: '02:00–04:00', titulo: 'Pedir o diagnóstico, sem mexer',
      faca: [
        'Cole o prompt abaixo no chat novo.',
        'Leia a explicação. O esperado é ele dizer que, ao reiniciar, o jogo volta o tempo mas não zera os pontos.'
      ],
      prompt: { id: 'C5.2-P01', txt: 'Ao terminar uma partida e clicar em Reiniciar, a pontuação anterior permanece. Investigue e explique a provável causa em linguagem de iniciante. Não altere arquivos. Proponha a menor correção e os testes de regressão.' },
      fala: `Eu não vou pedir “conserta aí”. Quero entender a causa antes de aceitar uma solução. <i>(Leia.)</i> Ele explicou que, quando a partida recomeça, o jogo volta o tempo e mostra o alvo, mas esquece de zerar a variável dos pontos. Bate com o que a gente viu.`,
      confira: 'Nenhum arquivo mudou e a causa faz sentido.' },
    { t: '04:00–06:00', titulo: 'Autorizar só a correção pequena',
      faca: [
        'Cole o prompt abaixo.',
        'Abra o diff do <code>src/main.js</code>. Deve ser uma linha zerando os pontos quando a partida começa.',
        'Se ele mudar muito mais que isso, recuse e peça a menor correção.',
        'Aceite (Keep).'
      ],
      prompt: { id: 'C5.2-P02', txt: 'Aplique apenas a correção aprovada do reinício. Garanta pontuação zero, temporizador de 30 segundos e ausência de temporizadores duplicados. Preserve as outras funcionalidades. Informe arquivos alterados e testes.' },
      fala: `Agora eu autorizo, mas só a menor correção. Olha o que mudou: uma linha, zerando os pontos quando a partida começa. Correção pequena é fácil de revisar. Se ele quisesse reescrever o jogo inteiro para isso, eu recusaria.`,
      confira: 'O diff é pequeno.' },
    { t: '06:00–08:00', titulo: 'Testar de novo, inclusive o que já funcionava',
      faca: [
        'Faça <b>duas</b> partidas seguidas: pontue, espere o fim, Reiniciar. Nas duas vezes tem que voltar para <b>0</b>.',
        'Olhe o tempo: tem que cair de um em um (30, 29, 28). Se cair de dois em dois, tem temporizador duplicado.',
        'Clique depois do fim: não pode somar.',
        'Aperte F12 e mostre o console sem erros vermelhos.',
        'Abra o <code>TESTES.md</code> e preencha a coluna “Observado” com o que você viu.'
      ],
      fala: `A IA sugeriu a correção, mas quem confirma sou eu. Partida, pontos, fim, reiniciar: zero. De novo: zero. O tempo desce de um em um, então não tem dois relógios rodando. E eu testei também o que já funcionava, porque às vezes uma correção quebra outra coisa. Isso tem nome: regressão. Agora anoto no TESTES.md só o que eu vi de verdade. Se algum teste falhasse, o projeto não estaria pronto. No próximo vídeo, vamos registrar essa correção com Git.`,
      confira: 'Dois reinícios em 0 e 30 s, console limpo, TESTES.md preenchido.' }
  ],
  falhou: 'Se o diagnóstico vier errado, mostre e peça para ele olhar a função que roda ao reiniciar. Se mesmo assim não resolver, diga “corte” e continue pela <code>reserva-06-versao-final</code>.',
  entregar: ['<code>TESTES.md</code> preenchido.', 'Arquivo do vídeo: <code>C5.2_MILAN_B_T01.mp4</code>.']
},

// ===================================================================== D4.2
{
  id: 'D4.2', quem: 'M', titulo: 'Revisando, testando e corrigindo', min: 12, estudio: '35 min',
  trilha: 'Desafio · Etapa 4 (Bom de jogar)',
  resumo: {
    antes: `No desafio, o Thales construiu o Bit Factory: clicar gera energia, meta de 100, vitória, reiniciar, uma melhoria que custa 10 e dobra de preço, e a interface melhorada.`,
    agora: `Revisar o jogo antes de publicar. Numa cópia com erro preparado (dá para comprar a melhoria com 9 de energia e ela fica −1): mostrar o erro, pedir diagnóstico, corrigir só isso, testar tudo de novo e conferir se não há senha nem pacote novo.`,
    fim: `Compra só com saldo suficiente e <code>TESTES.md</code> preenchido. O Giovane publica este jogo no D5.1.`
  },
  baixar: [
    { href: 'downloads/D4.2-normal.zip', desc: 'Jogo sem erro, para mostrar rapidinho no começo' },
    { href: 'downloads/D4.2-bug.zip', desc: 'Jogo com o erro preparado (o resto do vídeo é aqui)' },
    { href: 'downloads/reserva-D04.zip', desc: 'Reserva: o jogo já corrigido' }
  ],
  preparar: [
    `Descompacte os três zips e rode <code>npm ci</code> em cada um.`,
    `Na pasta <b>D4.2-bug</b>, sem gravar, rode no terminal: <code>git init -b main</code>, depois <code>git add -A</code>, depois <code>git commit -m "estado inicial"</code>. Assim, no fim, o <code>git diff</code> mostra só a correção.`,
    `<b>Só para você saber:</b> o erro está em <code>src/main.js</code>, perto da linha 49: <code>if (energia &lt; custo - 1)</code>. O certo é <code>if (energia &lt; custo)</code>.`,
    `Chat novo.`
  ],
  pasta: `D4.2-normal (começo) e D4.2-bug (resto)`,
  blocos: [
    { t: '00:00–03:00', titulo: 'Relembrar as regras e mostrar o erro',
      faca: [
        'Na D4.2-bug, abra o <code>INSTRUCOES.md</code> e leia as regras: começa em 0, vence com 100, a melhoria desconta o custo, dobra o preço e dá +1 de potência, Reiniciar volta para 0/1/10.',
        'Mostre a <b>D4.2-normal</b> rodando: junte 9 de energia e clique em Melhorar. Ela recusa (“Faltam 1…”).',
        'Diga que agora vai trocar para uma cópia com um erro preparado. Na <b>D4.2-bug</b>: <code>npm run dev</code>.',
        'Junte 9 de energia e clique em Melhorar (custo 10): a energia vira <b>−1</b>.'
      ],
      fala: `Nosso jogo está quase pronto para publicar. Antes, revisão. Estas são as regras que escrevemos lá no começo. Na versão certa, com 9 de energia a compra é recusada. Para praticar, preparamos uma cópia com um erro de propósito. Importante: não foi o agente que criou esse erro. Olha: tenho 9 de energia, a melhoria custa 10, e mesmo assim deixou comprar. A energia ficou negativa. Isso quebra a regra “só compra com saldo suficiente”.`,
      confira: 'A energia ficou −1 na D4.2-bug.' },
    { t: '03:00–07:00', titulo: 'Pedir uma revisão com evidências',
      faca: [
        'Chat novo, anexe o <code>INSTRUCOES.md</code>.',
        'Cole o prompt abaixo.',
        'Leia a resposta e aponte se ele achou a condição da compra (<code>energia &lt; custo - 1</code>).',
        'Ainda não deixe editar nada.'
      ],
      prompt: { id: 'D4.2-P01', txt: 'Revise o Bit Factory para saldo insuficiente, vitória, reinício e cliques repetidos. Identifique problemas com evidências e proponha testes. Não altere arquivos ainda.' },
      fala: `Peço uma revisão de todos os casos importantes: saldo insuficiente, vitória, reinício e cliques repetidos. E peço evidências: onde está no código e como testar. Não quero uma reescrita, quero uma hipótese. <i>(Leia.)</i> Ele encontrou: a condição deixa passar quando falta só 1. Esse tipo de erro, bem na beirada da regra, é muito comum. A gente chama de caso-limite.`,
      confira: 'A causa foi apontada e nenhum arquivo mudou.' },
    { t: '07:00–10:00', titulo: 'Corrigir e testar tudo de novo',
      faca: [
        'Diga qual correção você aprova (a condição virar <code>energia &lt; custo</code>) e cole o prompt abaixo.',
        'Veja o diff: deve mudar só essa condição. Aceite.',
        'Teste na ordem: <b>9</b> → compra recusada. <b>10</b> → compra, fica 0 de energia, potência 2, custo 20.',
        'Continue clicando até passar de 100: aparece a vitória e os botões travam.',
        'Clique em Reiniciar: volta para 0 / 1 / 10.'
      ],
      prompt: { id: 'D4.2-P02', txt: 'Aplique somente a correção que aprovei para o problema reproduzido. Não altere outras regras. Liste testes de regressão e o que foi efetivamente executado.' },
      fala: `Autorizo só essa correção, nada além. O que mudou foi uma condição. Agora testo de novo, e não só o erro: também o que já funcionava. Com 9, recusa. Com 10, compra: energia zero, potência 2, próximo custo 20. Chegando em 100, vitória e tudo trava. Reiniciar volta ao começo. Só marco como aprovado o teste que eu realmente fiz.`,
      confira: '9 recusa; 10 → 0/2/20; vitória trava; Reiniciar → 0/1/10.' },
    { t: '10:00–12:00', titulo: 'Conferir antes de publicar',
      faca: [
        'No terminal: <code>git diff</code>. Mostre que só mudou uma linha.',
        'Abra o <code>package.json</code>: nenhuma dependência nova.',
        'Mostre o Explorer: nenhum arquivo <code>.env</code>, senha ou token.',
        'Abra o <code>TESTES.md</code> e preencha com o que você viu no bloco anterior.'
      ],
      fala: `Antes de publicar, três conferências. Primeiro: o que mudou é só o que eu aprovei. Segundo: não entrou nenhum pacote novo no projeto. Terceiro: não tem senha, token ou arquivo de configuração secreto aqui dentro, porque tudo isso iria parar no GitHub. Por último, anoto no TESTES.md o que eu realmente testei. No próximo vídeo, o Giovane coloca esse jogo no ar.`,
      confira: 'Diff de uma linha, sem pacote novo, sem segredo, TESTES.md preenchido.' }
  ],
  falhou: 'Se o agente não achar o problema, peça para ele olhar a condição que libera a compra. Se não resolver, diga “corte” e continue pela <code>reserva-D04</code>.',
  entregar: ['<code>TESTES.md</code> preenchido.', 'Arquivo do vídeo: <code>D4.2_MILAN_B_T01.mp4</code>.']
},

// ===================================================================== D5.1
{
  id: 'D5.1', quem: 'G', titulo: 'Publicando no GitHub Pages', min: 18, estudio: '50 a 60 min',
  trilha: 'Desafio · Etapa 5 (Publicar e entregar)',
  resumo: {
    antes: `No D4.2 o Milan revisou e corrigiu o Bit Factory. O jogo funciona, mas só no computador de quem fez. A entrega do desafio exige um link público.`,
    agora: `Colocar o jogo no ar: gerar e testar a versão final, explicar o que o GitHub faz sozinho a cada envio, fazer commit e push, ligar o Pages e abrir o link como visitante.`,
    fim: `O jogo funcionando num link público. Mande o link e o código do commit para o Thales: ele usa no D5.2.`
  },
  decisao: `Este vídeo precisa de um repositório no GitHub em que o Giovane possa enviar código e mexer em Settings. O kit indica <code>scorpion-bits/dio-copilot-bit-factory</code>, mas <b>ninguém testou o acesso ainda</b>. Peça ao Thales logo cedo. Sem acesso, grave só os blocos 1 e 2 (até 08:00) e o resto quando houver acesso. Os passos abaixo usam esse nome; se o Thales indicar outro repositório, troque o nome.`,
  baixar: [
    { href: 'downloads/D5.1-bit-factory.zip', desc: 'O jogo a publicar (já com o arquivo do GitHub Actions)' },
    { href: 'downloads/reserva-D05.zip', desc: 'Reserva: a mesma coisa, versão final' }
  ],
  preparar: [
    `Descompacte <b>D5.1-bit-factory.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Teste o acesso sem publicar nada: <code>git ls-remote https://github.com/scorpion-bits/dio-copilot-bit-factory.git</code>. Se pedir login, faça agora, fora da gravação.`,
    `Na pasta, rode: <code>git init -b main</code> e depois <code>git remote add origin https://github.com/scorpion-bits/dio-copilot-bit-factory.git</code>. Confira com <code>git remote -v</code>.`,
    `No navegador, deixe aberta a página do repositório no GitHub, já logado.`,
    `Tenha uma janela anônima pronta (Ctrl+Shift+N) para o teste final.`
  ],
  pasta: `D5.1-bit-factory`,
  blocos: [
    { t: '00:00–04:00', titulo: 'Gerar e testar a versão final',
      faca: [
        'No terminal: <code>npm run build</code>.',
        'Mostre no Explorer a pasta <code>dist</code> que apareceu (um index.html e uma pasta assets).',
        'Rode <code>npm run preview</code>, abra o endereço e jogue um pouco.',
        'Abra o <code>vite.config.js</code> e aponte a linha <code>base: \'./\'</code>.'
      ],
      fala: `Nosso jogo funciona, mas só aqui no meu computador. Para qualquer pessoa jogar, vamos publicar no GitHub Pages, que hospeda sites de graça. Primeiro, o build: ele pega o nosso projeto e gera os arquivos finais que o navegador entende, nesta pasta dist. Com o preview eu testo exatamente essa versão final antes de publicar. E esta linha aqui, base ponto-barra, faz o jogo funcionar dentro do endereço do repositório.`,
      confira: 'O jogo funcionou no preview.' },
    { t: '04:00–08:00', titulo: 'Explicar o que vai ser publicado',
      faca: [
        'Abra o <code>.gitignore</code> e leia: node_modules, dist, .env.',
        'Abra o <code>.github/workflows/deploy.yml</code>.',
        'Aponte os passos, de cima para baixo: Checkout → Set up Node → Install dependencies → Build → Upload artifact (a pasta dist) → Deploy to GitHub Pages.'
      ],
      fala: `O .gitignore é a lista do que não vai para o GitHub: os pacotes instalados, a pasta dist e arquivos de senha. E este arquivo aqui é um workflow: uma receita que o GitHub Actions, um robô do próprio GitHub, segue toda vez que a gente envia código. Ele baixa o código, instala, faz o build e publica a pasta dist. Ou seja: a gente envia só o código, e o próprio GitHub gera e publica a versão final.`,
      confira: 'O aluno entendeu que quem publica é o GitHub Actions.' },
    { t: '08:00–12:00', titulo: 'Commit, ligar o Pages e enviar',
      faca: [
        'Abra o Source Control (ícone de ramificação na barra lateral) e passe pela lista de arquivos. Confira que não há nada confidencial.',
        'Adicione todos (+), confira no terminal com <code>git diff --cached --stat</code> e faça o commit com a mensagem “Publica Bit Factory”.',
        'No navegador, no repositório: <b>Settings → Pages</b> → em “Source”, escolha <b>GitHub Actions</b>.',
        'Volte ao terminal: <code>git push -u origin main</code>. Nunca use “force”.'
      ],
      fala: `Antes de enviar, eu confiro: a conta é a certa, o repositório é o certo e não tem nada confidencial nessa lista. Publicar tem que ser uma decisão consciente. Faço o commit, que é o registro dessas mudanças. No GitHub, em Settings, Pages, escolho GitHub Actions como fonte: é o robô que vai publicar. Agora o push: envio os commits para o GitHub.`,
      confira: 'O push terminou sem erro.' },
    { t: '12:00–16:00', titulo: 'Acompanhar a publicação',
      faca: [
        'No repositório, aba <b>Actions</b>. Clique na execução que começou.',
        'Espere ficar verde (deixe gravando, a edição corta a espera).',
        'Clique no passo de deploy e abra o link que aparece (<code>https://scorpion-bits.github.io/dio-copilot-bit-factory/</code>).',
        '<b>Se der erro:</b> copie a mensagem do log (sem dados pessoais), cole no chat junto com o prompt abaixo e leia a explicação.',
        '<b>Se não começou nada:</b> no Actions, abra o workflow e clique em “Run workflow” em main.'
      ],
      prompt: { id: 'D5.1-P01', txt: 'Analise a mensagem de erro do build ou deploy que vou fornecer, sem alterar arquivos. Explique a causa provável e sugira a menor correção. Não solicite tokens nem publique automaticamente.' }, promptNota: 'só se der erro',
      fala: `O push disparou o workflow. Aqui dá para acompanhar cada passo. Isso pode levar alguns minutos: na edição a gente corta a espera, mas não esconde o resultado. <i>(Ficou verde:)</i> Pronto, publicado. <i>(Se der erro:)</i> Deu erro, e isso acontece. Vou copiar a mensagem e pedir para o Copilot explicar, sem deixar ele mudar nada ainda.`,
      confira: 'O check ficou verde.' },
    { t: '16:00–18:00', titulo: 'Testar como visitante',
      faca: [
        'Abra o link numa <b>janela anônima</b> e recarregue.',
        'Teste: gerar energia, comprar a melhoria, chegar na vitória e reiniciar.',
        'Anote o link e rode <code>git log --oneline</code> para pegar o código do commit.'
      ],
      fala: `O teste final é como visitante: janela anônima, sem login. Gerar energia, comprar, vencer, reiniciar. Funciona. Este link é o que vai na entrega do desafio. E se o deploy não tivesse terminado, a gente não diria que está publicado. No próximo vídeo, o Thales usa esse link para documentar e entregar o projeto.`,
      confira: 'O jogo abriu e funcionou sem login.' }
  ],
  falhou: 'Erro 404 no link: confira se Pages está em “GitHub Actions” e se a base é <code>./</code>. Erro 403: falta permissão no repositório ou no Actions, fale com o Thales. Se não publicar, mostre o erro com honestidade e não diga que funcionou.',
  entregar: ['<b>Mande para o Thales</b>: o link publicado e o código do commit. Ele precisa disso no D5.2.', 'Arquivo do vídeo: <code>D5.1_GIOVANE_B_T01.mp4</code>.']
}
];

// ===================================================================== Extras do desafio (eram do Thales)
window.GUIA.videos.push(

// ===================================================================== D3.2
{
  id: 'D3.2', quem: 'T', titulo: 'Implementando pontuação e progressão', min: 15, estudio: '45 min',
  trilha: 'Desafio · Etapa 3 (Núcleo jogável)',
  resumo: {
    antes: `No D3.1 o Thales fez a primeira mecânica do Bit Factory: um botão que gera +1 de energia por clique. Ainda não tem meta, vitória nem melhoria.`,
    agora: `Fechar o ciclo do jogo em duas etapas. <b>Primeiro:</b> meta de 100, mensagem de vitória, travar os botões e Reiniciar. <b>Depois:</b> a melhoria opcional (custa 10, dobra de preço, +1 de potência), que só pode ser comprada com saldo suficiente.`,
    fim: `Jogo completo: gerar energia, comprar melhoria, vencer com 100 e reiniciar (0 / 1 / 10). É o ponto de partida do D4.1.`
  },
  decisao: `Este vídeo era do Thales. Quem gravar se apresenta normalmente; o conteúdo não muda. Faça as <b>duas etapas em sequência</b>, testando entre uma e outra. Se faltar tempo, a melhoria pode ficar só planejada: o roteiro permite (“depois upgrade, se tempo”).`,
  baixar: [
    { href: 'downloads/D3.2-bit-factory.zip', desc: 'O projeto inicial (estado D01: só o botão de gerar)' },
    { href: 'downloads/reserva-D02-meta.zip', desc: 'Reserva da etapa 1: já com meta, vitória e reiniciar' },
    { href: 'downloads/reserva-D02.zip', desc: 'Reserva final: já com a melhoria' },
    { href: 'roteiros/D3.2.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>D3.2-bit-factory.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Descompacte as duas reservas e rode <code>npm ci</code> nelas. Só para emergência.`,
    `Rode <code>npm run dev</code> e confira: clicar em Gerar soma 1. Feche com Ctrl+C.`,
    `Chat novo e o terminal aberto.`
  ],
  pasta: `D3.2-bit-factory`,
  blocos: [
    { t: '00:00–03:00', titulo: 'Explicar o que falta no jogo',
      faca: [
        'Rode <code>npm run dev</code> e mostre o jogo: clique algumas vezes, a energia sobe, mas nada acontece.',
        'Abra o <code>INSTRUCOES.md</code> e leia as regras: vencer com 100, a melhoria desconta o custo, dobra o preço e dá +1 de potência, Reiniciar volta para 0/1/10.'
      ],
      fala: `Hoje o nosso jogo só tem uma ação: clicar e ganhar energia. Mas não tem objetivo, então não tem por que continuar jogando. Vamos fechar o ciclo. Primeiro, uma meta: chegar a 100 de energia. Depois, uma decisão para o jogador: gastar energia numa melhoria que faz cada clique render mais. A melhoria custa 10, dobra de preço a cada compra e aumenta a potência em 1. E uma regra importante: não dá para comprar sem saldo. É isso que transforma cliques em decisões.`,
      confira: 'O aluno sabe as duas coisas que vão ser feitas.' },
    { t: '03:00–09:00', titulo: 'Etapa 1: meta, vitória e reiniciar',
      faca: [
        'Chat novo, anexe o <code>INSTRUCOES.md</code> e cole o prompt abaixo.',
        'Abra o diff: vai mudar o <code>src/main.js</code> (contagem até 100, travar no fim, Reiniciar) e o <code>index.html</code> (botões novos). Aceite.',
        'Teste: clique até 100. Aparece “Vitória!” e o botão de gerar trava.',
        'Clique em Reiniciar: volta para 0.'
      ],
      prompt: { id: 'D3.2-P01', txt: 'Implemente objetivo de 100 unidades acumuladas, mensagem de vitória, bloqueio de ações após vencer e Reiniciar que restaura energia 0, potência 1 e custo 10. Preserve a mecânica existente. Depois de validarmos, planeje o upgrade opcional.' },
      fala: `Uma coisa de cada vez. Primeiro fecho o ciclo do jogo: meta, vitória e reiniciar. A melhoria fica para depois, quando isso estiver funcionando. <i>(Depois do diff:)</i> Ele adicionou a meta, a mensagem e o botão de reiniciar. Vamos testar: cliques até 100... vitória, e o botão travou. Reinicio: tudo zerado. A primeira etapa está validada.`,
      confira: 'Vitória com 100, botão travado, Reiniciar volta a 0.' },
    { t: '09:00–13:00', titulo: 'Etapa 2: a melhoria (com saldo suficiente)',
      faca: [
        'Cole o prompt abaixo e aceite as mudanças depois de olhar o diff.',
        'Teste nesta ordem, falando os números:',
        '<b>9</b> de energia → clique em Melhorar: tem que <b>recusar</b> (“Faltam 1…”).',
        '<b>10</b> → Melhorar: energia 0, potência 2, custo 20.',
        'Mais 10 cliques (dão 20) → Melhorar: energia 0, potência 3, custo 40.',
        'Mais 34 cliques → passa de 100: <b>vitória</b> com 102 e tudo trava.',
        'Reiniciar: volta para 0 / 1 / 10.'
      ],
      prompt: { id: 'D3.2-P02', txt: 'Adicione a melhoria opcional: custo inicial 10, dobra a cada compra e potência aumenta em 1; desconte o custo apenas com saldo suficiente, sem energia negativa. Bloqueie após vitória. Explique testes.' },
      fala: `Agora a melhoria. E eu deixo claro no pedido a regra mais importante: só desconta se tiver saldo, nunca energia negativa. Vamos testar os casos difíceis primeiro. Com 9, a melhoria custa 10: tem que recusar. Recusou. Com 10, compro: energia zero, potência 2, e o próximo custo dobrou para 20. Agora cada clique vale 2. Compro de novo com 20. E vou até a vitória. Reinicio: tudo de volta ao começo.`,
      confira: '9 recusa; 10 → 0/2/20; 20 → 0/3/40; vitória; Reiniciar 0/1/10.' },
    { t: '13:00–15:00', titulo: 'Registrar o que foi feito',
      faca: [
        'Abra o <code>PROMPTS.md</code> e preencha a linha “Núcleo jogável” e “Melhoria”: o pedido, o que ele sugeriu, sua decisão e o resultado.',
        'Abra o <code>TESTES.md</code> e preencha com os números que você viu.'
      ],
      fala: `Por último, anoto o que pedi, o que decidi e o que testei. Isso vai virar o README da entrega. E lembre: a sua regra pode ser diferente da nossa. Outro custo, outra meta, outro tema. O que importa é que ela esteja escrita e funcione.`,
      confira: 'PROMPTS.md e TESTES.md preenchidos com dados reais.' }
  ],
  falhou: 'Se a etapa 1 sair errada, diga “corte” e continue pela <code>reserva-D02-meta</code>. Se a melhoria sair errada, continue pela <code>reserva-D02</code>. Se a compra com 9 for aceita, não esconda: é exatamente o tipo de erro que o D4.2 ensina a corrigir.',
  entregar: ['PROMPTS.md e TESTES.md preenchidos.', 'Arquivo do vídeo: <code>D3.2_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
},

// ===================================================================== D4.1
{
  id: 'D4.1', quem: 'T', titulo: 'Melhorando a experiência do jogador', min: 15, estudio: '40 min',
  trilha: 'Desafio · Etapa 4 (Bom de jogar)',
  resumo: {
    antes: `No D3.2 o jogo ficou completo: gerar, comprar melhoria, vencer e reiniciar. Funciona, mas a tela é simples e não dá muito retorno ao jogador.`,
    agora: `Deixar o jogo mais claro e agradável <b>sem mudar nenhuma regra</b>: um efeito rápido ao clicar, uma barra de progresso até 100, instruções claras, boa leitura, funcionar no celular e no teclado. Depois testar tudo de novo.`,
    fim: `O mesmo jogo, mais bonito e acessível, com as regras intactas. É o ponto de partida do D4.2 (revisão).`
  },
  decisao: `Este vídeo era do Thales. O resultado visual vai sair diferente do da reserva: <b>tudo bem</b>, o Copilot varia. O que importa é que as regras continuem iguais, e isso você confere no bloco 3.`,
  baixar: [
    { href: 'downloads/D4.1-bit-factory.zip', desc: 'O projeto inicial (estado D02: jogo completo, visual simples)' },
    { href: 'downloads/reserva-D03.zip', desc: 'Reserva: uma versão já melhorada' },
    { href: 'roteiros/D4.1.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>D4.1-bit-factory.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Descompacte a reserva e rode <code>npm ci</code> nela.`,
    `Ensaie o modo celular do navegador: F12 e depois Ctrl+Shift+M. Escolha uma largura de 360 px.`,
    `Chat novo e o terminal aberto.`
  ],
  pasta: `D4.1-bit-factory`,
  blocos: [
    { t: '00:00–03:00', titulo: 'Mostrar o jogo antes da melhoria',
      faca: [
        '<code>npm run dev</code> e jogue um pouco.',
        'Aponte o que pode melhorar: não dá para ver o quanto falta para 100, o clique não dá retorno visual, as instruções são curtas.'
      ],
      fala: `O jogo funciona, mas olha a experiência de quem joga. Eu clico e nada me diz que o clique deu certo, além do número. Não sei quanto falta para vencer. Uma boa interface ajuda o jogador a entender o que fazer. E não precisa de gráfico complexo: um retorno ao clicar, uma barra de progresso, um texto claro e cores fáceis de ler já mudam muito.`,
      confira: 'O aluno sabe o que vai melhorar.' },
    { t: '03:00–09:00', titulo: 'Pedir melhorias sem mudar regras',
      faca: [
        'Chat novo, anexe o <code>INSTRUCOES.md</code> e cole o prompt abaixo.',
        'No diff, aponte o que mudou no <code>src/style.css</code> e no <code>index.html</code> (por exemplo, a barra de progresso).',
        'Confira que a lógica do <code>src/main.js</code> (100, custo, potência) não mudou. Se mudou, recuse aquela parte.',
        'Confira que ele não adicionou pacote nem imagem baixada da internet. Aceite.'
      ],
      prompt: { id: 'D4.1-P01', txt: 'Melhore a interface: feedback visual breve ao clique, indicador de progresso, instruções claras, contraste legível, layout adaptável e botões acessíveis por teclado quando aplicável. Preserve regras, não adicione dependências nem assets sem licença.' },
      fala: `Peço as melhorias, mas com limites claros: preservar as regras, não instalar nada e não usar imagens sem licença. <i>(No diff:)</i> Aqui ele criou a barra de progresso. Aqui, o estilo novo. E aqui na lógica do jogo... nada mudou, que é o que eu queria. Mudar a aparência não pode mudar as regras.`,
      confira: 'Só a aparência mudou; nenhuma dependência nova.' },
    { t: '09:00–13:00', titulo: 'Testar no celular, no teclado e as regras',
      faca: [
        'Jogue no tamanho normal: o efeito ao clicar e a barra subindo.',
        'F12 → Ctrl+Shift+M → 360 px: tudo cabe na tela, sem rolar para o lado.',
        'Feche o modo celular. Use só o teclado: Tab até o botão Gerar e aperte Enter algumas vezes.',
        'Repita as regras: com 9 a compra recusa, vença e reinicie (0 / 1 / 10).'
      ],
      fala: `Agora o teste. Primeiro no computador: o clique dá retorno e a barra mostra quanto falta. No tamanho de um celular, tudo cabe na tela. E tem gente que joga sem mouse: com Tab eu chego no botão e com Enter eu gero energia. Por último, o mais importante: as regras continuam iguais? Com 9 não compra, chega em 100 e vence, reinicia do zero. A aparência mudou, as regras não. Testar de novo é o que evita quebrar o que já funcionava.`,
      confira: 'Celular sem rolagem lateral, teclado funciona, regras iguais.' },
    { t: '13:00–15:00', titulo: 'Registrar as escolhas',
      faca: [
        'Abra o <code>README.md</code> e escreva, em uma ou duas linhas, o que mudou na interface e por quê.',
        'Atualize o <code>PROMPTS.md</code> com o pedido e a sua decisão.'
      ],
      fala: `Anoto o que mudei e por quê. E um recado: o seu jogo não precisa ficar igual ao nosso. O que importa é que ele seja claro e fácil de usar para quem joga.`,
      confira: 'README e PROMPTS.md atualizados.' }
  ],
  falhou: 'Se a melhoria quebrar alguma regra, mostre o problema e peça para ele desfazer só aquela parte. Se ficar muito ruim, diga “corte” e continue pela <code>reserva-D03</code>.',
  entregar: ['Arquivo do vídeo: <code>D4.1_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
},

// ===================================================================== D5.2
{
  id: 'D5.2', quem: 'T', titulo: 'Documentando e entregando o projeto', min: 10, estudio: '30 min',
  trilha: 'Desafio · Etapa 5 (Publicar e entregar)',
  resumo: {
    antes: `No D5.1 o Giovane publicou o Bit Factory no GitHub Pages. O jogo tem um link público, mas o README ainda está em branco.`,
    agora: `Escrever o README da entrega (o que é, como jogar, o que pedimos ao Copilot, o que corrigimos e o link), pedir ao Copilot só para organizar o texto, conferir os dois links e enviar. Fechar o desafio.`,
    fim: `Repositório com README completo e o jogo no ar. Fim do curso e do desafio.`
  },
  decisao: `Este vídeo depende do D5.1: <b>só grave depois que o link do Pages estiver funcionando</b>. Use a mesma pasta do D5.1 (ela já está ligada ao GitHub) e troque o README dela pelo modelo em branco. Sem o link, grave só até 06:00.`,
  baixar: [
    { href: 'arquivos/README-modelo.md', desc: 'O README em branco que o aluno recebe (coloque no lugar do README da pasta)' },
    { href: 'arquivos/README-exemplo-bit-factory.md', desc: 'Um README já preenchido, só como referência para você' },
    { href: 'downloads/D5.2-bit-factory.zip', desc: 'Só se não tiver a pasta do D5.1 (sem ligação com o GitHub)' },
    { href: 'roteiros/D5.2.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Abra a pasta do D5.1 (<code>D5.1-bit-factory</code>).`,
    `Troque o conteúdo do <code>README.md</code> pelo <b>README-modelo.md</b>. Faça um commit disso antes de gravar (“Volta README ao modelo”), para o vídeo começar limpo.`,
    `Tenha à mão: o link do jogo, o link do repositório, o <code>PROMPTS.md</code> e o <code>TESTES.md</code> preenchidos nos vídeos anteriores.`,
    `Janela anônima pronta (Ctrl+Shift+N).`
  ],
  pasta: `D5.1-bit-factory (a do vídeo anterior)`,
  blocos: [
    { t: '00:00–03:00', titulo: 'Preencher o básico do README',
      faca: [
        'Abra o <code>README.md</code> (o modelo, com as seções entre colchetes).',
        'Preencha com suas palavras: nome do jogo, Sobre o projeto, Como jogar, Tecnologias.',
        'Em “Link do jogo”, cole o link do Pages.'
      ],
      fala: `O README é a vitrine do seu projeto: é a primeira coisa que alguém lê quando abre o repositório. Então eu escrevo com as minhas palavras. O nome do jogo, o objetivo, como jogar: clique para gerar energia, compre melhorias, chegue a 100. As tecnologias que usei. E o link do jogo publicado.`,
      confira: 'As quatro primeiras seções e o link estão preenchidos.' },
    { t: '03:00–06:00', titulo: 'Contar como foi feito e pedir revisão',
      faca: [
        'Preencha “Prompts e decisões” com 2 ou 3 pedidos do <code>PROMPTS.md</code> e uma decisão sua (ex.: recusar uma mudança grande).',
        'Preencha “Problemas e correções” com o erro da compra com 9 (do D4.2) e como foi corrigido.',
        'Preencha “Testes realizados” a partir do <code>TESTES.md</code>.',
        'Chat novo, anexe o <code>README.md</code>, cole o prompt abaixo e revise o texto que ele sugerir. Aceite só o que for verdade.'
      ],
      prompt: { id: 'D5.2-P01', txt: 'Revise meu README usando somente as informações que forneci. Organize objetivo, regras, tecnologias, prompts, decisões, problema corrigido, testes e URL. Não invente resultados ou links.' },
      fala: `A parte mais importante da entrega é contar como você trabalhou com o agente: o que pediu, o que decidiu e o que corrigiu. Aqui eu coloco o problema da compra com 9 de energia e a correção. Agora peço ao Copilot só para organizar o texto, usando apenas o que eu escrevi. Ele pode ajudar na redação, mas não pode inventar teste nem experiência. <i>(Se ele inventar algo:)</i> Olha, isso aqui eu não fiz, então eu tiro.`,
      confira: 'Nada no README é inventado.' },
    { t: '06:00–08:00', titulo: 'Conferir os dois links e enviar',
      faca: [
        'Na janela anônima, abra o link do <b>jogo</b> e jogue rapidamente.',
        'Abra também o link do <b>repositório</b>.',
        'Faça o commit do README (“Documenta o projeto”) e <code>git push</code>.',
        'Recarregue a página do repositório e mostre o README aparecendo.'
      ],
      fala: `O link do repositório e o link do jogo são coisas diferentes, e a entrega precisa dos dois. Confiro os dois numa janela anônima, sem estar logado, que é como o avaliador vai ver. Faço o commit do README e envio. Pronto: o README aparece na página do repositório.`,
      confira: 'Os dois links abrem sem login e o README está no GitHub.' },
    { t: '08:00–10:00', titulo: 'Fechar o desafio',
      faca: [
        'Mostre o README pronto na página do repositório.',
        'Mostre o jogo no ar.',
        'Fale da entrega e do tema livre (sem tela nova).'
      ],
      fala: `Para entregar o desafio você precisa de três coisas: o link do seu repositório, o link do jogo publicado e um README contando o que você construiu, o que pediu ao agente e o que corrigiu. E lembre: você não precisa reproduzir o Bit Factory. O tema é livre. O objetivo é mostrar que você sabe orientar, revisar e testar um agente. Um projeto pequeno e bem testado vale mais do que um grande que você não consegue explicar. Parabéns por chegar até aqui e por concluir a sua primeira aplicação.`,
      confira: 'Encerramento gravado.' }
  ],
  falhou: 'Se o push do README falhar, mostre o erro, resolva fora da gravação e grave só o bloco 3 de novo. Se o link do Pages não estiver funcionando, não grave os blocos 3 e 4: não declare entregue sem link.',
  entregar: ['Arquivo do vídeo: <code>D5.2_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
}
);

// ===================================================== Extras do Thales: curso
window.GUIA.videos.push(
{
  id: 'C2.4', quem: 'T', titulo: 'Executando e acompanhando o resultado', min: 6, estudio: '20 min',
  trilha: 'Curso · Aula 2 (Do pedido ao código)',
  resumo: {
    antes: `No C2.3 (já gravado) o Copilot criou o projeto Orbital com Vite e PixiJS: um fundo de estrelas e um menu com o botão <b>Jogar</b>. Clicar em Jogar só esconde o menu. Não aparece nada para jogar.`,
    agora: `Mostrar <b>onde acompanhar</b> o que o agente faz (terminal, navegador e console com F12) e pedir ao Copilot a área de jogo: <b>um alvo redondo parado no centro</b>. Ainda sem pontos.`,
    fim: `Menu → Jogar → aparece o alvo no centro, sobre as estrelas. Clicar no alvo não faz nada (é o certo por enquanto). A pontuação entra no C3.4.`
  },
  decisao: `Este vídeo era do Thales. Quem gravar se apresenta normalmente. O projeto <b>já tem</b> a cena do PixiJS (é ela que desenha as estrelas). O pedido é <b>reutilizar</b> essa cena. Se o Copilot quiser criar outra cena, instalar pacote ou mexer no menu, recuse e peça para reutilizar a que existe.`,
  baixar: [
    { href: 'downloads/C2.4-orbital.zip', desc: 'O projeto inicial (estado 01: menu e estrelas)' },
    { href: 'downloads/reserva-02-area-jogo.zip', desc: 'Reserva: já com o alvo no centro' },
    { href: 'roteiros/C2.4.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>C2.4-orbital.zip</b>, abra só essa pasta no VS Code e rode <code>npm ci</code>.`,
    `Descompacte a reserva e rode <code>npm ci</code> nela. Só para emergência.`,
    `Teste antes: <code>npm run dev</code>, abra o endereço, clique em Jogar: só estrelas. Feche com Ctrl+C (na gravação você roda de novo).`,
    `Fonte do editor e do terminal grandes. Chat novo, no modo agente.`
  ],
  pasta: `C2.4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Rodar o jogo e mostrar onde acompanhar',
      faca: [
        'No terminal do VS Code (Ctrl+\') rode <code>npm run dev</code>.',
        'O terminal mostra um endereço (algo como <code>http://localhost:5173</code>). Ctrl+clique nele para abrir no navegador.',
        'Mostre o menu e clique em Jogar: o menu some e ficam só as estrelas.',
        'Aperte F5: a página recarrega e volta ao menu.',
        'Aperte F12 e abra a aba <b>Console</b>: não tem erro vermelho. Deixe o F12 aberto ou feche, como ficar melhor na tela.'
      ],
      fala: `Antes de pedir mais coisas ao agente, quero mostrar onde a gente acompanha o resultado. São três lugares. O terminal, que roda o projeto e mostra o endereço. O navegador, onde o jogo aparece. E o console, no F12, onde aparecem os erros. Se o navegador não abrir sozinho, copie o endereço que o terminal mostra. E se aparecer um erro, leia a mensagem e peça para o Copilot explicar. Não saia mudando coisas no chute. Agora repare: eu clico em Jogar e... só tem estrelas. Ainda não tem nada para jogar.`,
      confira: 'Jogo rodando no navegador, console sem erro.' },
    { t: '02:00–05:00', titulo: 'Pedir a área de jogo com um alvo parado',
      faca: [
        'No chat novo, cole o prompt abaixo e envie.',
        'O Copilot vai explicar o plano e pedir aprovação. Leia em voz alta o resumo e responda: <b>Pode aplicar</b>.',
        'Abra o diff do <code>src/main.js</code>: aparece um alvo feito de círculos, escondido no começo, que fica visível quando clica em Jogar. Aceite (Keep).',
        'Se ele mexeu no <code>index.html</code> do menu, no <code>package.json</code> ou criou outra cena, recuse (Undo) e peça: “reutilize a cena existente e não altere o menu”.'
      ],
      prompt: { id: 'C2.4-P01', txt: 'Na área de jogo existente, inicialize ou reutilize a cena PixiJS v8 e desenhe um alvo circular visível sobre um fundo espacial simples. Não adicione pontuação nem temporizador. Preserve o menu; explique como testar. Solicite aprovação antes de alterar.' },
      fala: `Vamos preparar a área de jogo, mas ainda sem pontuação. Só o alvo parado. Por quê? Porque assim eu descubro se o desenho funciona antes de colocar regras. Se der problema, eu sei exatamente onde está. Repare que eu pedi para ele explicar e pedir aprovação antes de mexer. <i>(Depois do diff:)</i> Ele criou o alvo com alguns círculos e deixou escondido até a pessoa clicar em Jogar. Mexeu só no main.js. É isso que eu quero.`,
      confira: 'Só o <code>src/main.js</code> mudou e as mudanças foram aceitas.' },
    { t: '05:00–06:00', titulo: 'Testar e fechar',
      faca: [
        'Volte ao navegador e aperte F5 (se não atualizou sozinho).',
        'O menu continua igual. Clique em Jogar: o alvo aparece <b>no centro</b>.',
        'Clique no alvo: nada acontece. Diga que isso é o esperado.',
        'Olhe o console: sem erro.'
      ],
      fala: `Testando: o menu está igual, clico em Jogar e o alvo aparece no centro. Se eu clico nele, nada acontece, e está certo, porque ainda não pedimos pontuação. Cada etapa pequena tem um resultado que dá para confirmar. Agora temos uma base. Na próxima aula, a gente aprende a dar contexto para o agente antes de colocar as regras do jogo.`,
      confira: 'Menu igual, alvo no centro, console limpo.' }
  ],
  falhou: 'Se a tela ficar preta ou aparecer erro vermelho no console: mostre o erro e peça ao Copilot para explicar (uma tentativa). Se não resolver, diga “corte”, pare o servidor (Ctrl+C) e continue pela <code>reserva-02-area-jogo</code> com <code>npm run dev</code>.',
  entregar: ['Arquivo do vídeo: <code>C2.4_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
},

{
  id: 'C3.4', quem: 'T', titulo: 'Evoluindo nosso jogo (pontuação)', min: 7, estudio: '25 min',
  trilha: 'Curso · Aula 3 (Contexto)',
  resumo: {
    antes: `No C3.2 escrevemos o <code>INSTRUCOES.md</code> com as regras do projeto. No C3.3 comparamos um pedido sem contexto (A) com um pedido com contexto (B): o <b>plano B</b> saiu muito mais claro. O jogo ainda é o do C2.4: um alvo parado no centro.`,
    agora: `Colocar em prática o plano B: <b>clicar no alvo soma 10 pontos</b>, o placar aparece e o alvo pula para outro lugar, sempre inteiro dentro da tela. Testar: 3 acertos = 30, clicar no fundo não muda nada.`,
    fim: `Placar “Pontos · 30” depois de três acertos, menu igual, sem temporizador. É o ponto de partida da Aula 4 (o temporizador entra pelo MCP no C4.3).`
  },
  decisao: `Este vídeo era do Thales. Você precisa do <b>texto do plano B</b> que saiu no C3.3 (a resposta do Copilot na janela B). Antes de gravar, cole esse texto num arquivo novo chamado <code>PLANO-PONTUACAO.md</code> dentro da pasta. Se perdeu o texto: fora da gravação, abra um chat novo, anexe o <code>INSTRUCOES.md</code>, cole o prompt C3.3-P02 (está no guia do C3.3) e salve a resposta nesse arquivo.`,
  baixar: [
    { href: 'downloads/C3.4-orbital.zip', desc: 'O projeto inicial (alvo parado + INSTRUCOES.md)' },
    { href: 'downloads/reserva-03-pontuacao.zip', desc: 'Reserva: já com a pontuação funcionando' },
    { href: 'roteiros/C3.4.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>C3.4-orbital.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Crie o <code>PLANO-PONTUACAO.md</code> na pasta com o texto do plano B (veja o aviso acima).`,
    `Descompacte a reserva e rode <code>npm ci</code> nela. Só para emergência.`,
    `Teste: <code>npm run dev</code>, Jogar, alvo parado no centro. Feche com Ctrl+C.`,
    `Chat novo, no modo agente.`
  ],
  pasta: `C3.4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Relembrar o plano e explicar o que é “estado”',
      faca: [
        'Abra o <code>PLANO-PONTUACAO.md</code> e passe pelos pontos principais: 10 por alvo, o alvo muda de lugar, menu preservado, como testar.',
        'Abra o <code>INSTRUCOES.md</code> e aponte duas regras: “cada alvo clicado vale exatamente 10 pontos; clique no fundo não vale” e “alvos inteiros dentro da área”.'
      ],
      fala: `No vídeo anterior, a gente viu que o pedido com contexto gerou um plano bem melhor. Agora vamos colocar esse plano em prática. A pontuação é o que a gente chama de <b>estado</b>: uma informação que o jogo guarda e que muda enquanto a gente joga. Cada clique válido aumenta dez pontos e move o alvo. E as regras já estão escritas aqui no arquivo de instruções: clique no fundo não vale, e o alvo tem que ficar inteiro dentro da tela.`,
      confira: 'O aluno sabe a regra: +10 no alvo, fundo não vale.' },
    { t: '02:00–05:00', titulo: 'Pedir a implementação e revisar o diff',
      faca: [
        'No chat novo, anexe o <code>INSTRUCOES.md</code> e o <code>PLANO-PONTUACAO.md</code> (clipe de anexar, ou arraste os arquivos para o chat).',
        'Cole o prompt abaixo e envie.',
        'Leia a explicação do fluxo <b>clique → evento → estado → resultado</b>.',
        'Abra o diff. <code>index.html</code>: ganhou o placar (“Pontos”). <code>src/main.js</code>: ganhou a variável <code>pontos</code>, uma função que muda o alvo de lugar e o evento de clique no alvo (<code>pointertap</code>).',
        'Aponte que a nova posição desconta o raio do alvo: é isso que mantém o alvo inteiro na tela.',
        'Se ele mexeu no menu ou criou temporizador, recuse e peça só a pontuação. Se está certo, aceite.'
      ],
      prompt: { id: 'C3.4-P01', txt: 'Implemente o plano aprovado de pontuação: cada clique válido no alvo soma 10, atualiza a interface e reposiciona o alvo inteiramente dentro da área jogável. Preserve o menu e as instruções. Não implemente temporizador ainda. Explique o fluxo clique → evento → estado → resultado.' },
      fala: `Vou pedir só esta regra. Não quero que o agente reescreva o menu nem coloque temporizador antes da hora. <i>(Depois da resposta:)</i> Olha a explicação: o jogador clica, o jogo recebe um evento, atualiza o estado, que são os pontos, e mostra o resultado na tela. No código, é exatamente isso: o evento de clique soma dez, atualiza o placar e chama a função que muda o alvo de lugar. E aqui ele desconta o tamanho do alvo para não deixar metade dele fora da tela.`,
      confira: 'Mudaram só <code>index.html</code> e <code>src/main.js</code>, sem temporizador.' },
    { t: '05:00–07:00', titulo: 'Testar: 3 acertos = 30, fundo não vale',
      faca: [
        'Rode <code>npm run dev</code> (se não estiver rodando) e clique em Jogar. O placar aparece em 0.',
        'Clique no alvo no centro: <b>10</b>. Acerte nas duas posições seguintes: <b>30</b>.',
        'Clique no fundo, longe do alvo: continua <b>30</b>.',
        'Console (F12) sem erro.'
      ],
      fala: `O teste é simples: três cliques no alvo precisam dar trinta pontos. Dez... vinte... trinta. E um clique fora do alvo não pode mudar o placar. Clico no fundo: continua trinta. Funcionou, e funcionou porque a regra estava escrita antes de pedir. Na próxima aula, o agente vai buscar uma tarefa fora do chat: o temporizador.`,
      confira: '30 pontos depois de 3 acertos; clique no fundo não muda.' }
  ],
  falhou: 'Se o placar não somar, somar errado ou o alvo sair da tela: mostre, peça uma correção pequena (uma tentativa). Se não resolver, diga “corte” e continue pela <code>reserva-03-pontuacao</code>.',
  entregar: ['Arquivo do vídeo: <code>C3.4_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
},

{
  id: 'C5.3', quem: 'T', titulo: 'Entendendo Git e GitHub na prática', min: 7, estudio: '30 min',
  trilha: 'Curso · Aula 5 (Revisar, testar e versionar)',
  resumo: {
    antes: `No C5.2 o Milan achou e corrigiu o bug do Reiniciar: os pontos não voltavam para zero (faltava <code>pontos = 0</code>). Até agora nada do projeto foi registrado com Git.`,
    agora: `Explicar a diferença entre <b>Git</b> (o histórico no seu computador) e <b>GitHub</b> (onde você compartilha). Mostrar o caminho de uma mudança: ver o que mudou (<code>git status</code>, <code>git diff</code>), escolher o que entra (stage), pedir uma mensagem ao Copilot e fazer o commit. O Copilot entra como <b>professor</b>, não executa nada.`,
    fim: `Numa cópia de treino, o histórico tem 2 commits: a versão com o bug e a correção. Esse histórico fica só no computador. O envio para o GitHub é no C5.4, com uma pasta limpa.`
  },
  decisao: `Este vídeo era do Thales. A pasta precisa de uma <b>preparação fora da câmera</b> (passos em “Preparar”): você cria um commit com a versão do bug e depois coloca o arquivo corrigido. Assim, na gravação, o Git já mostra a correção como mudança. O diagrama “computador → commits → nuvem” <b>não precisa ser desenhado</b>: a edição coloca, com a narração C5.3-VO, por volta de 0:40.`,
  baixar: [
    { href: 'downloads/C5.3-git.zip', desc: 'O jogo com o bug do reiniciar (estado 05), para virar o repositório de treino' },
    { href: 'arquivos/main-corrigido.js', desc: 'O src/main.js já com a correção (pontos = 0)' },
    { href: 'roteiros/C5.3.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>C5.3-git.zip</b>, abra só essa pasta e rode <code>npm ci</code>.`,
    `Confira se o Git sabe seu nome: <code>git config user.name</code>. Se vier vazio, configure agora (fora da câmera) com <code>git config --global user.name "Seu Nome"</code> e <code>git config --global user.email "seu@email"</code>.`,
    `No terminal da pasta, rode um por vez: <code>git init -b main</code>, depois <code>git add .</code>, depois <code>git commit -m "Exercício: versão com falha no reiniciar"</code>.`,
    `Agora baixe o <b>main-corrigido.js</b> e coloque no lugar do <code>src/main.js</code> (mesmo nome: <code>main.js</code>). Rode <code>git status</code>: tem que aparecer só <code>modified: src/main.js</code>.`,
    `Limpe o terminal (<code>cls</code> ou <code>clear</code>) e abra um chat novo, no modo <b>Ask</b> (perguntar), porque o Copilot não vai executar nada.`
  ],
  pasta: `C5.3-git`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Git × GitHub',
      faca: [
        'Abra o painel <b>Source Control</b> (ícone de ramos na barra da esquerda, ou Ctrl+Shift+G).',
        'Mostre que aparece o <code>src/main.js</code> com um <b>M</b> (modificado).',
        'Fale a explicação abaixo olhando para a câmera. A edição põe o diagrama por cima.'
      ],
      fala: `Até aqui a gente pediu, planejou, testou e corrigiu. Agora vamos guardar esse trabalho do jeito certo. Duas palavras que confundem muito: Git e GitHub. O Git é o histórico do seu código, aqui no seu computador. O GitHub é um serviço na internet para compartilhar esse histórico. E um commit é um registro de mudanças, como uma foto do projeto naquele momento. Fazer um commit não publica nada. Aqui no painel do Git, ele já mostra que um arquivo mudou: o main.js, onde foi a correção do reiniciar.`,
      confira: 'Source Control aberto mostrando o <code>src/main.js</code> modificado.' },
    { t: '02:00–04:00', titulo: 'O Copilot como professor; status e diff no terminal',
      faca: [
        'Cole o prompt abaixo no chat. Leia em voz alta a analogia que ele der e comente.',
        'No terminal, rode <code>git status</code>: mostra <code>modified: src/main.js</code>.',
        'Rode <code>git diff</code>: mostra uma linha verde com <code>+ pontos = 0</code>. Explique: o + é o que entrou.',
        'Se o terminal ficar preso numa tela com “:” no fim, aperte <b>q</b> para sair.'
      ],
      prompt: { id: 'C5.3-P01', txt: 'Explique repositório, git status, git diff, stage, commit e push com uma analogia simples. Não execute comandos nem altere arquivos.' },
      fala: `Vou usar o Copilot como professor. Repare que eu peço para ele explicar e não executar nada. Quem decide o que entra no histórico sou eu. <i>(Depois da resposta, comente a analogia.)</i> Agora no terminal. O git status diz quais arquivos mudaram: só o main.js. E o git diff mostra exatamente o que mudou dentro dele: esta linha verde, pontos igual a zero. É a correção do bug. Antes de registrar qualquer coisa, eu confiro.`,
      confira: '<code>git diff</code> mostrou só a linha <code>pontos = 0</code>.' },
    { t: '04:00–07:00', titulo: 'O que não entra, stage, mensagem e commit',
      faca: [
        'Abra o <code>.gitignore</code> e aponte: <code>node_modules/</code>, <code>dist/</code>, <code>.env*</code>. Explique cada um em uma frase.',
        'No Source Control, passe o mouse no <code>src/main.js</code> e clique no <b>+</b>. Ele vai para “Staged Changes”. Clique no arquivo para ver o diff lado a lado.',
        'Cole o prompt abaixo no chat. Se ele responder que não consegue ver as mudanças, copie a saída do <code>git diff --cached</code> do terminal e cole embaixo do prompt.',
        'Escreva a mensagem sugerida na caixa de mensagem do Source Control (algo como “Zera os pontos ao reiniciar”) e clique em <b>Commit</b>.',
        'No terminal: <code>git log --oneline</code>. Aparecem <b>2 commits</b>: o da falha e o da correção.'
      ],
      prompt: { id: 'C5.3-P02', txt: 'Com base apenas nas alterações visíveis, sugira uma mensagem curta de commit em português. Não execute git add, commit ou push.' },
      fala: `Nem tudo vai para o histórico. Este arquivo, o gitignore, lista o que fica de fora: node_modules, que são as dependências instaladas e dá para baixar de novo. dist, que é gerado no build. E .env, onde ficam senhas e chaves. Senha nunca vai para o Git. Agora eu escolho o que entra no registro: só o main.js. Isso é o stage. Peço uma sugestão de mensagem ao Copilot, mas quem confirma sou eu. Uma boa mensagem diz o que foi feito: zera os pontos ao reiniciar. Commit. E no histórico estão os dois momentos: a versão com o bug e a correção. Isso ainda está só no meu computador. No próximo vídeo, a gente envia para o GitHub.`,
      confira: '<code>git log --oneline</code> mostra 2 commits.' }
  ],
  falhou: 'Se aparecer “not a git repository”, a preparação não foi feita: diga “corte” e faça os passos de “Preparar”. Se o commit pedir nome e e-mail, corte e configure fora da câmera (sem mostrar o e-mail). Este histórico é de treino: <b>não envie</b> esta pasta para o GitHub.',
  entregar: ['Arquivo do vídeo: <code>C5.3_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
},

{
  id: 'C5.4', quem: 'T', titulo: 'Versionando e compartilhando o projeto', min: 6, estudio: '25 a 30 min',
  trilha: 'Curso · Aula 5 (Revisar, testar e versionar)',
  resumo: {
    antes: `No C5.3 vimos status, diff, stage e commit numa cópia de treino. O jogo está pronto (alvo, 10 pontos, 30 segundos, reiniciar corrigido), mas só existe no computador.`,
    agora: `Numa pasta limpa com a versão final, fazer o commit e <b>enviar (push)</b> para o repositório do curso no GitHub. Mostrar o código lá no site. Fechar o curso e convidar para o desafio.`,
    fim: `O código do Orbital no GitHub, em <code>scorpion-bits/dio-copilot-orbital</code>, com o commit visível. Colocar o jogo no ar (GitHub Pages) <b>não é aqui</b>: fica para o desafio (D5.1).`
  },
  decisao: `Este vídeo precisa de <b>permissão para enviar código</b> ao repositório <code>scorpion-bits/dio-copilot-orbital</code>, e o repositório precisa estar <b>vazio</b>. Ninguém testou isso ainda (o mesmo problema do D5.1). Confirme com o Thales quem tem acesso. Sem acesso: grave os blocos 1 e 3 e deixe o bloco 2 para depois. <b>Não crie outro repositório</b> por conta própria (o kit pede para evitar duplicatas) e <b>nunca use “force”</b>. Não use o botão “Publish Branch” do VS Code: ele oferece criar um repositório novo.`,
  baixar: [
    { href: 'downloads/C5.4-orbital.zip', desc: 'A versão final do Orbital (estado 06), pasta limpa, sem Git' },
    { href: 'roteiros/C5.4.md', desc: 'Roteiro original do Thales' }
  ],
  preparar: [
    `Descompacte <b>C5.4-orbital.zip</b> (pasta nova, não a do C5.3), abra só ela e rode <code>npm ci</code>.`,
    `Teste o jogo rápido: <code>npm run dev</code>, uma partida, Reiniciar zera. Feche com Ctrl+C.`,
    `Teste o acesso sem enviar nada: <code>git ls-remote https://github.com/scorpion-bits/dio-copilot-orbital.git</code>. Se não imprimir nada e não der erro, o repositório existe e está vazio. Se pedir login, faça agora, fora da gravação.`,
    `No navegador, entre na conta que tem acesso e abra <code>github.com/scorpion-bits/dio-copilot-orbital</code>. Feche abas pessoais e esconda e-mail, tokens e notificações.`,
    `<code>git config user.name</code> tem que mostrar um nome (se não, veja o C5.3).`
  ],
  pasta: `C5.4-orbital`,
  blocos: [
    { t: '00:00–02:00', titulo: 'Commit da versão final',
      faca: [
        'No terminal da pasta: <code>git init -b main</code>.',
        'Abra o Source Control (Ctrl+Shift+G). Passe pela lista e mostre que <b>não</b> aparece <code>node_modules</code> (o <code>.gitignore</code> segura).',
        'Clique no <b>+</b> ao lado de “Changes” para colocar todos no stage.',
        'Mensagem: <code>Versão final do Orbital</code>. Clique em <b>Commit</b>.',
        'Terminal: <code>git log --oneline</code>. Um commit.'
      ],
      fala: `Esta é a versão final do jogo, numa pasta limpa. O histórico de treino do vídeo anterior fica só no computador. Primeiro, eu crio o repositório Git aqui. Confiro a lista do que vai entrar: os arquivos do jogo, e nada de node_modules. Revisei, então registro. E pronto: agora temos uma versão identificável do trabalho.`,
      confira: '<code>git log --oneline</code> mostra 1 commit.' },
    { t: '02:00–05:00', titulo: 'Enviar para o GitHub (push)',
      faca: [
        'No navegador, mostre a página do repositório: ainda <b>vazio</b>. Aponte o dono (<code>scorpion-bits</code>) e a visibilidade (o selo Public ou Private ao lado do nome).',
        'No terminal: <code>git remote add origin https://github.com/scorpion-bits/dio-copilot-orbital.git</code>.',
        'Depois: <code>git push -u origin main</code>.',
        'Se abrir janela de login, diga “corte”, faça o login fora da câmera e rode o push de novo.',
        'Volte ao navegador e aperte F5: aparecem os arquivos e o commit “Versão final do Orbital”.'
      ],
      fala: `Agora o envio. Antes de qualquer coisa, eu confiro para onde vai: o dono do repositório e se ele é público ou privado. Isso evita mandar código para o lugar errado. Eu ligo o meu repositório local a este endereço, que é o “origin”. E o push envia os meus commits para lá. Atualizo a página... e o código está no GitHub, com a mensagem do commit. Repare: isso é o código guardado e compartilhado. O jogo ainda não está no ar. Colocar no ar é o que vocês vão aprender no desafio.`,
      confira: 'Arquivos e commit aparecem no GitHub.' },
    { t: '05:00–06:00', titulo: 'Fechamento do curso',
      faca: [
        'Rode <code>npm run dev</code> e jogue uma partida curta.',
        'Volte ao GitHub e mostre o histórico (o link de commits).',
        'Feche olhando para a câmera.'
      ],
      fala: `Você saiu de uma ideia e chegou a uma aplicação interativa, com regras, testes e histórico. E, principalmente, aprendeu a conduzir o agente: perguntar, planejar, executar e verificar. No desafio, você vai usar esse mesmo método para criar um jogo seu. Nos vemos lá.`,
      confira: 'Recapitulou o ciclo e convidou para o desafio.' }
  ],
  falhou: 'Se o push for <b>rejeitado</b> porque o repositório já tem conteúdo: não force, pare e fale com o Thales. Se der <b>403</b> ou “permission denied”: a conta não tem acesso; grave só os blocos 1 e 3. Se errar o endereço do remote: <code>git remote set-url origin</code> com o endereço certo e rode o push de novo.',
  entregar: ['Para o Thales: link do repositório e o código do commit (os 7 caracteres do <code>git log --oneline</code>).', 'Arquivo do vídeo: <code>C5.4_NOME_B_T01.mp4</code> (com o nome de quem gravou).']
}
);
