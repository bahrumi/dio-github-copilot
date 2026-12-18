// Contexto pedagógico: onde cada vídeo entra na história do curso.
// Status pela folha de controle de 18/12: feito = já gravado; hoje = Milan/Giovane; tarde = Thales.
window.CONTEXTO = {
  mapa: [
    { trilha: 'Curso', aula: 'Aula 1 · Conhecendo o Copilot', ideia: 'O que é o Copilot, instalar tudo e a primeira conversa.', videos: [
      ['C1.1', 'Boas-vindas', 'G', 'feito'], ['C1.2', 'Preparando o ambiente', 'G', 'feito'], ['C1.3', 'Explorando o Copilot', 'G', 'feito'], ['C1.4', 'Primeira conversa', 'G', 'feito'] ] },
    { trilha: 'Curso', aula: 'Aula 2 · Do pedido ao código', ideia: 'O ciclo perguntar → planejar → executar → verificar. Nasce o jogo Orbital: menu e um alvo na tela.', videos: [
      ['C2.1', 'Como trabalhar com um agente', 'M', 'feito'], ['C2.2', 'Ideia → plano', 'M', 'feito'], ['C2.3', 'Primeira aplicação (menu)', 'T', 'feito'], ['C2.4', 'Alvo circular', 'T', 'tarde'] ] },
    { trilha: 'Curso', aula: 'Aula 3 · Dando contexto ao agente', ideia: 'Pedido vago gera suposições. Escrevemos as regras do projeto e o jogo ganha pontuação.', videos: [
      ['C3.1', 'Por que contexto importa', 'T', 'feito'], ['C3.2', 'Instruções do projeto', 'G', 'hoje'], ['C3.3', 'Com e sem contexto', 'G', 'hoje'], ['C3.4', 'Pontuação', 'T', 'tarde'] ] },
    { trilha: 'Curso', aula: 'Aula 4 · MCP e Skills', ideia: 'O agente lê uma tarefa de fora (MCP) e segue um procedimento reutilizável. O jogo ganha 30 segundos e tela de fim.', videos: [
      ['C4.1', 'Além do chat: MCP e Skills', 'M', 'feito'], ['C4.2', 'Conectando ferramentas', 'M', 'hoje'], ['C4.3', 'MCP numa tarefa real', 'M', 'hoje'], ['C4.4', 'Reutilizando processos', 'M', 'hoje'] ] },
    { trilha: 'Curso', aula: 'Aula 5 · Revisar, testar e versionar', ideia: 'Achar e corrigir um bug com método, registrar com Git e subir no GitHub.', videos: [
      ['C5.1', 'A responsabilidade de quem desenvolve', 'M', 'feito'], ['C5.2', 'Corrigindo um bug', 'M', 'hoje'], ['C5.3', 'Git na prática', 'T', 'tarde'], ['C5.4', 'Enviando ao GitHub', 'T', 'tarde'] ] },
    { trilha: 'Desafio', aula: 'Etapa 1 · O desafio', ideia: 'O aluno vai fazer o próprio jogo (exemplo: Bit Factory) e recebe o repositório base.', videos: [
      ['D1.1', 'O desafio e a entrega', 'T', 'feito'], ['D1.2', 'Repositório base', 'G', 'feito'] ] },
    { trilha: 'Desafio', aula: 'Etapa 2 · Planejar', ideia: 'Definir tema e regras, escrever instruções e pedir um plano.', videos: [
      ['D2.1', 'Tema e regras', 'T', 'feito'], ['D2.2', 'Instruções e plano', 'M', 'feito'] ] },
    { trilha: 'Desafio', aula: 'Etapa 3 · Núcleo jogável', ideia: 'Clicar gera energia; meta de 100, vitória, reiniciar e melhoria opcional.', videos: [
      ['D3.1', 'Gerador de energia', 'T', 'feito'], ['D3.2', 'Progressão e vitória', 'T', 'tarde'] ] },
    { trilha: 'Desafio', aula: 'Etapa 4 · Bom de jogar', ideia: 'Interface clara e acessível, depois revisão e correção antes de publicar.', videos: [
      ['D4.1', 'Interface e feedback', 'T', 'tarde'], ['D4.2', 'Revisar, testar e corrigir', 'M', 'hoje'] ] },
    { trilha: 'Desafio', aula: 'Etapa 5 · Publicar e entregar', ideia: 'Jogo no ar pelo GitHub Pages e README de entrega.', videos: [
      ['D5.1', 'GitHub Pages', 'G', 'hoje'], ['D5.2', 'README e entrega', 'T', 'tarde'] ] }
  ],

  video: {
    'C3.2': {
      frase: 'Em vez de repetir as regras em todo pedido, a gente escreve uma vez, entrega para o agente e confere se ele leu.',
      vem: 'Na aula 2 o aluno montou a base do Orbital: um menu com botão Jogar que leva a uma tela espacial com um círculo (o alvo) parado no centro. Ainda não existe ponto. Logo antes deste vídeo, o Thales aparece em câmera (C3.1) explicando o problema: “adicione pontuação” é vago. Quantos pontos? Quando? Zera ao reiniciar? Essas respostas são o <b>contexto</b>.',
      ensina: [
        'O que é um arquivo de instruções do projeto e o que vai nele: objetivo, tecnologias, regras e limites.',
        'Dois jeitos de o Copilot receber esse arquivo: automático (<code>.github/copilot-instructions.md</code>) ou anexado na conversa.',
        'Como conferir que ele recebeu: pedir um resumo e checar as regras.'
      ],
      de: 'Orbital com menu e alvo parado. Sem pontos. Sem regras escritas.',
      para: 'O mesmo jogo, sem mudar uma linha de código, agora com <code>INSTRUCOES.md</code>.',
      conceitos: [
        ['Contexto', 'Tudo que o agente sabe sobre o projeto além do pedido do momento.'],
        ['INSTRUCOES.md', 'Um texto simples com as regras do projeto. Escrito por nós, para pessoas e para a IA.'],
        ['copilot-instructions.md', 'Arquivo numa pasta <code>.github</code> que o Copilot lê sozinho em toda conversa, quando o plano e o editor suportam.'],
        ['Anexar', 'Clipe ou arrastar o arquivo para o chat. Funciona sempre, mas é manual.']
      ],
      evite: [
        'Dizer que o arquivo garante que o agente vai obedecer. Ele ajuda, mas a gente continua revisando.',
        'Programar qualquer coisa: este vídeo não muda código.'
      ],
      depois: 'No C3.3 (você mesmo) usamos este arquivo num experimento: pedido com e sem contexto.'
    },
    'C3.3': {
      frase: 'Prompt curto não erra sempre. Mas com critérios claros dá para conferir se acertou.',
      vem: 'No vídeo anterior (C3.2, seu) criamos o <code>INSTRUCOES.md</code> e vimos que o Copilot leu as regras. O jogo continua com o alvo parado e sem pontos.',
      ensina: [
        'Comparar um pedido vago, sem contexto, com um pedido detalhado e com o arquivo de instruções.',
        'Enxergar as <b>suposições</b> que a IA faz quando falta informação.',
        'Perceber que critérios explícitos (10 pontos, preservar o menu, como testar) deixam o resultado fácil de verificar.'
      ],
      de: 'Duas cópias iguais do Orbital, sem pontos.',
      para: 'Nenhum código muda. Saem dois planos de pontuação; o plano B vai para o Thales implementar no C3.4.',
      conceitos: [
        ['Plano', 'Lista de passos que o agente propõe antes de mexer em qualquer arquivo.'],
        ['Suposição', 'Decisão que a IA tomou sozinha porque não dissemos. Ex.: 1 ponto por clique, placar num canto qualquer.'],
        ['Critério de aceitação', 'Como sabemos que ficou certo. Ex.: três acertos = 30 pontos; clicar no fundo não soma.']
      ],
      evite: [
        'Dizer que a diferença foi só por causa do arquivo: mudamos o texto do pedido e o contexto ao mesmo tempo.',
        'Inventar uma diferença que não está na tela.'
      ],
      depois: 'No C3.4 o Thales implementa a pontuação usando o plano B (por isso ele precisa do texto).'
    },
    'C4.2': {
      frase: 'Conectar uma ferramenta é dar ao agente acesso a informação, e a gente decide exatamente quanto.',
      vem: 'No fim da aula 3 o Orbital ganhou pontuação: cada alvo vale 10 e muda de lugar. Abrindo a aula 4, você mesmo gravou em câmera o C4.1: contexto, MCP e Skills são três coisas diferentes. Agora é a parte prática do MCP.',
      ensina: [
        'Onde se conecta uma ferramenta ao Copilot (o MCP oficial do GitHub).',
        'Dar só a permissão necessária (leitura) e nunca expor token.',
        'Usar uma tarefa externa (issue) como fonte de requisitos, com uma alternativa manual se o Free não oferecer.'
      ],
      de: 'Orbital com pontuação, sem tempo.',
      para: 'O código não muda. O agente leu e resumiu a tarefa do temporizador.',
      conceitos: [
        ['MCP', 'Model Context Protocol: um padrão para ligar o agente a ferramentas externas. Pense num adaptador universal.'],
        ['Servidor MCP do GitHub', 'O adaptador oficial que deixa o agente ler repositórios e issues.'],
        ['Issue', 'Um cartão de tarefa no GitHub dizendo o que precisa ser feito.'],
        ['Só leitura', 'O agente pode consultar, mas não criar, editar nem fechar nada.']
      ],
      evite: [
        'Mostrar token, login ou dados da conta na tela.',
        'Clicar em “permitir tudo” ou ligar aprovação automática.',
        'Dizer que funcionou no Free se não funcionou: o caminho manual também é resposta certa.'
      ],
      depois: 'No C4.3 (você) essa tarefa vira código.'
    },
    'C4.3': {
      frase: 'A tarefa veio de fora, mas a decisão de mudar o código e a conferência são nossas.',
      vem: 'No C4.2 o agente leu a tarefa do temporizador (pelo MCP ou pelo arquivo anexado) e resumiu os requisitos. Até aqui dá para pontuar para sempre: o jogo não acaba.',
      ensina: [
        'O ciclo completo com informação externa: ler a tarefa → plano → revisar → autorizar edição local → testar.',
        'Dado que vem de ferramenta não é ordem: só autorizamos o que revisamos.',
        'Validar jogando, mesmo que o requisito tenha vindo pronto.'
      ],
      de: 'Jogo sem tempo; dá para pontuar infinitamente.',
      para: 'Partida de 30 s, cliques bloqueados no fim, tela com a pontuação final e botão Reiniciar.',
      conceitos: [
        ['Temporizador', 'Contagem regressiva de 30 até 0.'],
        ['Estado', 'Valores que o jogo guarda enquanto roda: pontos, tempo, se a partida acabou.'],
        ['Diff', 'O antes e depois do código que o agente propõe. É o que revisamos antes de aceitar.']
      ],
      evite: [
        'Aprovar a implementação sem ler o plano.',
        'Pular a espera dos 30 s: deixe rolar, a edição corta.'
      ],
      depois: 'No C4.4 (você) transformamos essa revisão num procedimento que dá para repetir.'
    },
    'C4.4': {
      frase: 'Um procedimento escrito faz a revisão sair igual toda vez, e a IA tem que mostrar evidência, não opinião.',
      vem: 'No C4.3 o temporizador foi implementado e nós testamos jogando: 30 s, fim, resultado, reiniciar.',
      ensina: [
        'O que é uma Skill: um procedimento empacotado que o agente reutiliza (só o conceito).',
        'A alternativa manual: um checklist em arquivo, anexado na conversa.',
        'Pedir revisão separando fato de hipótese; o agente não pode dizer que testou o que não rodou.'
      ],
      de: 'Orbital com temporizador.',
      para: 'O código não muda. Sai uma revisão do temporizador com critérios, dúvidas e testes manuais.',
      conceitos: [
        ['Skill (Agent Skill)', 'Uma pasta com um arquivo SKILL.md de instruções e recursos, que o agente carrega quando a tarefa pede.'],
        ['Checklist manual', 'O mesmo tipo de procedimento, mas somos nós que anexamos.'],
        ['Fato × hipótese', '“Li isso na linha X” é fato. “Provavelmente funciona” é hipótese.']
      ],
      evite: [
        'Dizer que o checklist é uma Skill.',
        'Afirmar que Skills funcionam no Free sem ter testado.'
      ],
      depois: 'Começa a aula 5. Você já gravou o C5.1 em câmera (responsabilidade: revisar, testar, segurança, versionar). O próximo de tela é o C5.2, também seu.'
    },
    'C5.2': {
      frase: 'Primeiro entender, depois corrigir pequeno, e só acreditar depois de testar.',
      vem: 'No fim da aula 4 o Orbital ficou completo: pontos, 30 segundos, resultado e Reiniciar. Abrindo a aula 5, você gravou o C5.1 em câmera perguntando “como sabemos que funciona?” e citando justamente “talvez o botão de reiniciar não funcione”. Este vídeo mostra isso acontecendo.',
      ensina: [
        'Corrigir bug com método: reproduzir → pedir diagnóstico sem editar → correção mínima → revisar o diff → testar de novo.',
        'Testar também o que já funcionava (regressão).',
        'A responsabilidade pelo “está pronto” é de quem desenvolve, não da IA.'
      ],
      de: 'Cópia preparada em que Reiniciar mantém os pontos da partida anterior.',
      para: 'Reiniciar zera pontos e tempo. TESTES.md preenchido.',
      conceitos: [
        ['Bug', 'Comportamento diferente do esperado.'],
        ['Reproduzir', 'Fazer o erro acontecer de propósito, para ter certeza de qual é.'],
        ['Diagnóstico', 'Explicação da causa antes de mexer em qualquer coisa.'],
        ['Regressão', 'Algo que funcionava e quebrou por causa da correção.'],
        ['Console (F12)', 'Onde o navegador mostra erros do código.']
      ],
      evite: [
        'Dar a entender que o bug apareceu sozinho: diga que é uma cópia com erro preparado.',
        'Aceitar uma reescrita grande para corrigir uma linha.'
      ],
      depois: 'No C5.3 o Thales registra essa correção com Git, e no C5.4 envia para o GitHub.'
    },
    'D4.2': {
      frase: 'Antes de publicar, revise como quem vai jogar: teste os limites e só marque como aprovado o que você viu funcionando.',
      vem: 'No desafio, o Thales construiu o Bit Factory com o aluno: clicar gera energia (D3.1); meta de 100, vitória, reiniciar e a melhoria opcional que custa 10 e dobra de preço (D3.2); interface mais clara e acessível (D4.1). O jogo parece pronto. Falta revisar antes de publicar. É o mesmo método do C5.2, agora aplicado ao projeto do aluno.',
      ensina: [
        'Revisar o jogo contra os critérios, testando os casos-limite.',
        'Diagnóstico com evidência e correção pontual.',
        'Registrar os testes em <code>TESTES.md</code> e checar antes de publicar: diff, dependências e segredos.'
      ],
      de: 'Cópia preparada: com 9 de energia dá para comprar a melhoria de 10 e a energia vira −1.',
      para: 'Compra só com saldo suficiente. TESTES.md preenchido. Pronto para publicar.',
      conceitos: [
        ['Caso-limite', 'O valor na beirada da regra: 9 contra um custo de 10.'],
        ['Guarda', 'O “if” que impede a ação quando não pode.'],
        ['Teste de regressão', 'Repetir vitória e reiniciar depois da correção.'],
        ['Segredo', 'Senha, token ou arquivo .env. Nunca vai para o repositório.']
      ],
      evite: [
        'Dizer que o agente criou o bug.',
        'Marcar como OK um teste que não foi executado.'
      ],
      depois: 'No D5.1 o Giovane publica este jogo no GitHub Pages.'
    },
    'D5.1': {
      frase: 'Publicar é gerar a versão final, enviar com cuidado e conferir o link de verdade, como um visitante.',
      vem: 'No D4.2 o Milan revisou e corrigiu o Bit Factory e preencheu o TESTES.md. O jogo funciona, mas só no computador de quem fez. A entrega do desafio exige um link público.',
      ensina: [
        'A diferença entre o código do projeto e o build (pasta <code>dist</code>), e como testar o build no computador.',
        'O que o workflow do GitHub Actions faz a cada push.',
        'Commit e push conscientes, ligar o Pages e conferir a URL sem login.'
      ],
      de: 'Jogo rodando só no seu computador.',
      para: 'Jogo num link público do GitHub Pages, testado em aba anônima.',
      conceitos: [
        ['Build', 'Transformar o projeto em arquivos prontos para o navegador. Saem na pasta <code>dist</code>.'],
        ['Preview', 'Servidor local para testar o build antes de publicar.'],
        ['GitHub Actions', 'Um robô do GitHub que roda comandos sozinho a cada push.'],
        ['Workflow (deploy.yml)', 'A receita desse robô: instalar, fazer o build e publicar a pasta dist.'],
        ['GitHub Pages', 'Hospedagem grátis de sites estáticos do GitHub.'],
        ['base: \'./\'', 'Faz os caminhos funcionarem dentro do endereço do repositório.'],
        ['Push × deploy', 'Push envia commits ao GitHub. Deploy é o site ser publicado. Um pode dar certo e o outro não.']
      ],
      evite: [
        'Dizer “está publicado” antes do check verde e do teste no link.',
        'Mostrar localhost como se fosse a entrega.',
        'Usar force push.'
      ],
      depois: 'No D5.2 o Thales escreve o README e faz a entrega usando o link que sair daqui.'
    }
  },

  extraConceitos: {
    'C2.4': [['Terminal', 'Onde o projeto roda (<code>npm run dev</code>) e mostra o endereço.'], ['Console (F12)', 'A parte do navegador que mostra erros do jogo.'], ['Cena (PixiJS)', 'A área de desenho do jogo. Já existe: é a que desenha as estrelas.'], ['Diff', 'A comparação do antes e depois de um arquivo.']],
    'C3.4': [['Estado', 'Uma informação que o jogo guarda e que muda enquanto joga (aqui, os pontos).'], ['Evento', 'O aviso de que algo aconteceu, como um clique no alvo.'], ['Fluxo clique → evento → estado → resultado', 'Clica, o jogo recebe o evento, muda os pontos e mostra na tela.'], ['Plano B', 'O plano que o Copilot fez no C3.3 com o arquivo de instruções.']],
    'C5.3': [['Git', 'O histórico do código no seu computador.'], ['GitHub', 'Serviço na internet para guardar e compartilhar esse histórico.'], ['git status / git diff', 'Quais arquivos mudaram / o que mudou dentro deles.'], ['Stage', 'Escolher o que entra no próximo commit (o + no Source Control).'], ['Commit', 'Um registro das mudanças com uma mensagem, como uma foto do projeto.'], ['.gitignore', 'Lista do que nunca entra no Git: dependências, build, senhas.']],
    'C5.4': [['Repositório remoto (origin)', 'A cópia do repositório no GitHub.'], ['Push', 'Enviar seus commits para o GitHub.'], ['Push × publicar', 'Push guarda o código. Colocar o jogo no ar (Pages) é outra coisa e fica para o desafio.'], ['Visibilidade', 'Público (qualquer um vê) ou privado.']],
    'D3.2': [['Meta / condição de vitória', 'O que o jogador precisa alcançar para vencer (aqui, 100 de energia).'], ['Progressão', 'O jogo ficar diferente conforme você avança: comprar melhorias faz cada clique render mais.'], ['Potência', 'Quanto cada clique gera. Começa em 1 e sobe com a melhoria.'], ['Saldo suficiente', 'Só pode gastar se tiver energia igual ou maior que o custo.']],
    'D4.1': [['Feedback visual', 'Um sinal rápido na tela de que a ação funcionou (o número “pulsa”).'], ['Indicador de progresso', 'A barra que mostra quanto falta para 100.'], ['Acessibilidade', 'Dar para usar sem mouse (Tab e Enter) e ler bem (contraste).'], ['Layout adaptável', 'A tela se ajustar ao tamanho do celular.'], ['Regressão', 'Algo que funcionava quebrar com a mudança.']],
    'D5.2': [['README', 'O arquivo que aparece na página do repositório. É a apresentação do projeto.'], ['Link do repositório × link do jogo', 'github.com/... é o código; ...github.io/... é o jogo funcionando.'], ['Commit', 'Um registro das mudanças com uma mensagem.']]
  },
  vo: {
    'C2.3-VO': 'Entra no C2.3 (primeira aplicação, já gravado), por volta de 1:00, sobre três cartões: linguagem, renderização, desenvolvimento.',
    'C3.1-VO': 'Entra no C3.1 (por que contexto importa, já gravado), por volta de 0:40, sobre a comparação dos dois prompts.',
    'C5.3-VO': 'Entra no C5.3 (Git e GitHub), por volta de 0:40, sobre o diagrama computador → commits → nuvem.',
    'D1.1-VO': 'Entra no D1.1 (apresentação do desafio, em câmera, já gravada), por volta de 1:10, sobre o gameplay do Bit Factory.',
    'D2.1-VO': 'Entra no D2.1 (tema e regras, em câmera, já gravada), por volta de 2:15, sobre o diagrama das quatro etapas.',
    'C2.1-VO': 'Entra no C2.1 (seu vídeo em câmera sobre o ciclo do agente), por volta de 1:15, sobre a animação das setas.',
    'C4.1-VO': 'Entra no C4.1 (seu vídeo em câmera sobre MCP e Skills), por volta de 1:35, sobre o diagrama das três caixas.',
    'C5.1-VO': 'Entra no C5.1 (seu vídeo em câmera sobre responsabilidade), por volta de 1:00, sobre o fluxo de quatro etapas.',
    'C1.1-VO': 'Entra no C1.1 (boas-vindas do Giovane), por volta de 0:55, sobre os cartões da jornada do curso.',
    'D5.1-VO': 'Entra no D5.1 (o vídeo de Pages de hoje), por volta de 3:50, sobre o diagrama código → build → Pages.'
  }
};
