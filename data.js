// Conteúdo do guia de gravação de 18/12 (Milan e Giovane).
// Fonte: ScorpionBits_DIO_Kit (GUIA_GRAVACAO.md, roteiros 02 e 05, prompts 03, áudios 04, RELATORIO_QA.md).
window.GUIA = {
  data: '18/12/2026',
  pessoas: {
    G: { nome: 'Giovane', cor: 'g' },
    M: { nome: 'Milan', cor: 'm' }
  },

  // Coisas para resolver antes do primeiro REC
  antes: [
    'Mandar mensagem pro Thales logo cedo e pedir quatro respostas: (1) o Giovane tem permissão de push e de Settings no repositório <b>scorpion-bits/dio-copilot-bit-factory</b> para o D5.1? (2) existe uma issue de verdade no GitHub para o C4.2 ou vamos pelo arquivo local? (3) qual conta Copilot Free está logada no PC do estúdio? (4) no teste dele, as instruções automáticas (<code>.github/copilot-instructions.md</code>) funcionaram no Free?',
    'Criar uma pasta de trabalho curta (ex.: <code>C:\\grav</code>). Cada guia tem os <b>zips para baixar</b> com a pasta exata daquele vídeo. Descompacte ali e abra no VS Code <b>só aquela pasta</b> (File > Open Folder). Nunca abra o kit inteiro do Thales: o Copilot enxergaria as soluções.',
    'Em cada pasta baixada, rodar <code>npm ci</code> com internet <b>antes</b> de gravar, depois <code>npm run dev</code>, abrir o endereço, conferir o console (F12) e fechar com Ctrl+C.',
    'Copilot Free logado fora da captura, aprovações manuais ligadas, notificações desligadas, abas pessoais fechadas, fonte do VS Code ampliada.',
    'Gravar 20 s de teste e conferir áudio, webcam, enquadramento e uniforme.',
    'Antes de cada take: falar o ID em voz alta (ex.: “C3.2, take 1”). Nome do arquivo: <code>C3.2_GIOVANE_B_T01.mp4</code>. Anotar take aprovado no <code>controle_takes.csv</code>.'
  ],

  regras: [
    'As respostas do Copilot variam. Leia o que apareceu de verdade e comente. Nunca finja um resultado.',
    'Cole um prompt por vez e leia a resposta antes do próximo. Aprove só a etapa atual e olhe o diff antes de aceitar.',
    'Se travar ou acabar o limite do Free: mostre o erro, explique, tente uma correção pequena. Se não der, abra a pasta de saída do checkpoint, diga “corte” em voz alta e siga.',
    'Errou a fala? Volte ao começo do bloco de tempo. A edição corta.',
    'Esperas (npm, Actions, 30 s do jogo) podem ficar na gravação: a edição corta. Mas não pule o teste.'
  ],

  // Ordem do dia
  ordem: [
    { id: 'C3.2', quem: 'G', enquanto: 'Milan prepara as pastas dele: cópias de 03, 05, D03 e D03-bug com npm ci, e confere onde fica a tela de MCP no VS Code.' },
    { id: 'C3.3', quem: 'G', enquanto: 'Milan continua a preparação.' },
    { id: 'C4.2', quem: 'M', enquanto: 'Giovane prepara o D5.1: acesso ao repositório, Settings > Pages, cópia de D04 com npm ci.' },
    { id: 'C4.3', quem: 'M', enquanto: 'Giovane continua o D5.1.' },
    { id: 'C4.4', quem: 'M', enquanto: '' },
    { id: 'C5.2', quem: 'M', enquanto: '' },
    { id: 'D4.2', quem: 'M', enquanto: 'Giovane testa o push do D5.1 (git ls-remote) sem publicar nada.' },
    { id: 'D5.1', quem: 'G', enquanto: 'Milan ensaia as narrações.' },
    { id: 'VO', quem: 'MG', enquanto: '' }
  ],

  porque: [
    '<b>Giovane abre o dia com C3.2 e C3.3.</b> São curtos, sem risco, e o C3.3 gera o <b>plano B</b> que o Thales usa no C3.4 à tarde.',
    '<b>Milan grava tudo dele em sequência.</b> C4.2 → C4.3 → C4.4 continuam na mesma pasta (o resultado de um é o começo do outro). C5.2 e D4.2 são os dois de “achar e corrigir bug”, então o raciocínio é o mesmo. Uma troca de pessoa só.',
    '<b>D5.1 fica por último na tela.</b> É o mais longo (18 min) e o mais arriscado: depende de acesso ao GitHub e do Actions. Isso dá a manhã inteira para o Giovane resolver o acesso. E a URL que sair dele é necessária para o D5.2 do Thales à tarde.',
    '<b>Narrações no final</b>, todas de uma vez: é só voz, sem tela, e o kit pede gravar depois da tela.'
  ],

  videos: [
    // ---------------------------------------------------------------- C3.2
    {
      id: 'C3.2', quem: 'G', titulo: 'Organizando as instruções do projeto', min: 6, estudio: '20 a 25 min',
      trilha: 'Curso · Aula 3 · tela + webcam',
      textos: [{ nome: 'INSTRUCOES.md (colar no arquivo novo)', txt: "# Instruções do projeto Orbital\n\n## Objetivo\nCriar um jogo 2D de navegador com código acessível a iniciantes.\n\n## Tecnologias\nHTML, CSS, JavaScript, PixiJS v8 e Vite. Não incluir backend, login, banco de dados nem dependências adicionais sem aprovação.\n\n## Regras\n- Implementar uma tarefa por vez, explicar o plano e aguardar aprovação antes de editar ou executar comandos.\n- Usar nomes claros e comentários em português quando úteis.\n- Preservar funcionalidades existentes; explicar os arquivos alterados e como testar.\n- Cada alvo clicado vale exatamente 10 pontos; clique no fundo não vale.\n- Partida dura 30 segundos; após terminar, bloquear pontuação e exibir resultado.\n- Reiniciar restaura pontuação, tempo e estado; não duplicar temporizadores.\n- Manter menu inicial e visual espacial simples; alvos inteiros dentro da área.\n- Nunca compartilhar segredos; não publicar nem instalar dependências extras sem aprovação.\n" }],
      intro: 'Neste vídeo o Giovane mostra que um projeto precisa de regras escritas. Ele cria o arquivo <code>INSTRUCOES.md</code> (objetivo, tecnologias, regras do jogo) dentro do projeto Orbital, faz o Copilot receber esse arquivo (automático ou anexado) e pede um resumo para provar que o agente entendeu. Nada de código muda aqui.',
      baixar: [
        { href: 'downloads/C3.2-com-contexto.zip', desc: 'Projeto inicial do vídeo (Orbital no estado 02: menu + círculo, sem pontuação)' },
        { href: 'arquivos/INSTRUCOES.md', desc: 'Texto das instruções para colar no arquivo novo' },
        { href: 'roteiros/C3.2.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Mostrar o arquivo de instruções do projeto e provar que o Copilot recebeu as regras.',
      pasta: '<code>C3.2-com-contexto</code> (do zip em Baixar).',
      preparar: [
        'Baixar <b>C3.2-com-contexto.zip</b>, descompactar em <code>C:\\grav</code>, abrir só essa pasta no VS Code e rodar <code>npm ci</code>.',
        'Ter o texto das instruções à mão (está logo abaixo, com botão Copiar) para colar no arquivo novo durante o vídeo.',
        '<b>Testar antes do REC</b> (fora da gravação): criar <code>.github/copilot-instructions.md</code>, abrir um chat novo, perguntar qualquer coisa e ver se o arquivo aparece em “referências” da resposta. Anotar se funcionou. Depois apagar o arquivo para gravar do zero.',
        'Já deixar prontas as duas pastas do C3.3 (ver próximo vídeo).'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Criar <code>INSTRUCOES.md</code> na raiz e colar o conteúdo. Passar pelas seções: Objetivo, Tecnologias, Regras.',
          fala: 'Não basta dizer que o projeto é um jogo. Escrevemos regras que precisam continuar valendo em todas as tarefas: cada alvo vale 10 pontos, a partida dura 30 segundos, reiniciar zera tudo.' },
        { t: '02:00–04:00', tela: 'Se o teste de antes funcionou: criar <code>.github/copilot-instructions.md</code> com o mesmo conteúdo e mostrar que ele aparece nas referências. Se não funcionou: anexar <code>INSTRUCOES.md</code> no chat (clipe / arrastar o arquivo).',
          fala: 'A inclusão automática depende do ambiente e do plano. Se não estiver disponível, anexamos o arquivo direto. O importante é conferir que o agente realmente recebeu as regras.' },
        { t: '04:00–06:00', tela: 'Chat novo, colar o prompt. Ler o resumo e conferir em voz alta: cita +10 por alvo? 30 segundos? reiniciar zera? Mostrar que nenhum arquivo mudou.',
          fala: 'Pedir um resumo é uma verificação inicial. Não é garantia de que ele vai seguir todas as regras sempre. Por isso a gente continua revisando.',
          prompt: { id: 'C3.2-P01', txt: 'Leia o arquivo INSTRUCOES.md que anexei (ou as instruções do projeto disponíveis). Resuma objetivo, tecnologias, regras de pontuação e reinício. Aponte dúvidas. Não altere arquivos.' } }
      ],
      esperado: 'O resumo cita: jogo 2D com PixiJS v8 + Vite, +10 por alvo (fundo não vale), 30 s, bloqueio depois do fim, reiniciar zera pontos e tempo sem duplicar temporizador. Nenhum arquivo alterado.',
      fechar: 'No próximo vídeo vamos ver na prática a diferença que esse contexto faz.',
      falhou: 'Se o resumo errar uma regra, mostre isso e diga que é exatamente por isso que revisamos. Não regrave para “ficar bonito”.',
      entregar: [
        'Guardar a pasta <code>C3.2-com-contexto</code> (com o INSTRUCOES.md): ela vira a pasta B do C3.3.',
        'Arquivo: <code>C3.2_GIOVANE_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- C3.3
    {
      id: 'C3.3', quem: 'G', titulo: 'Comparando respostas com e sem contexto', min: 8, estudio: '25 a 30 min',
      trilha: 'Curso · Aula 3 · tela + webcam',
      intro: 'Um experimento lado a lado. Duas cópias idênticas do Orbital: na A, o Giovane pede “adicione pontuação” sem contexto nenhum; na B, anexa o <code>INSTRUCOES.md</code> e faz um pedido detalhado. Os dois só pedem <b>plano</b>, sem mexer em arquivos. No fim, compara as respostas na tela. O plano B vai para o Thales usar no C3.4.',
      baixar: [
        { href: 'downloads/C3.3-A-sem-contexto.zip', desc: 'Pasta A: Orbital 02 sem instruções' },
        { href: 'downloads/C3.3-B-com-contexto.zip', desc: 'Pasta B: Orbital 02 já com INSTRUCOES.md (use se não tiver a pasta do C3.2)' },
        { href: 'arquivos/INSTRUCOES.md', desc: 'Instruções para anexar na conversa B' },
        { href: 'roteiros/C3.3.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Mesmo código, duas conversas: uma sem contexto e com prompt curto, outra com INSTRUCOES.md e prompt detalhado. Comparar os planos.',
      pasta: 'Duas cópias idênticas de <code>02-area-jogo</code>: <b>A</b> = <code>C3.3-A-sem-contexto</code> (cópia limpa, sem INSTRUCOES e sem <code>.github</code>) e <b>B</b> = a pasta <code>C3.2-com-contexto</code>.',
      preparar: [
        'Conferir que a pasta A <b>não</b> tem INSTRUCOES.md nem <code>.github/copilot-instructions.md</code>, e que não há instruções pessoais configuradas no Copilot.',
        'Abrir cada pasta numa janela separada do VS Code e deixar as duas lado a lado (Win + seta). Chat novo em cada uma.',
        'Abrir um arquivo de notas <b>fora</b> das pastas do projeto (ex.: <code>C:\\grav\\notas\\PLANO_C3.3.md</code>) para colar os planos no final.'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Janela A, chat novo, modo de conversa/planejamento. Colar o prompt curto.',
          fala: 'Vamos fazer um experimento. O código é o mesmo; vamos mudar só as informações que damos para o Copilot.',
          prompt: { id: 'C3.3-P01', txt: 'Adicione um sistema de pontuação. Por enquanto, proponha apenas um plano, sem alterar arquivos.' } },
        { t: '02:00–05:00', tela: 'Janela B, chat novo, anexar <code>INSTRUCOES.md</code>, colar o prompt detalhado.',
          fala: 'Agora eu digo quanto vale cada ponto e o que não pode mudar. Repare quantas decisões ficam explícitas.',
          prompt: { id: 'C3.3-P02', txt: 'Considerando INSTRUCOES.md, planeje a pontuação do Orbital: cada alvo clicado vale exatamente 10 pontos, o alvo muda de posição e a interface mantém o visual atual. Preserve a tela inicial. Não altere arquivos ainda. Indique como testar.' } },
        { t: '05:00–08:00', tela: 'Comparar as duas respostas lado a lado. Apontar com o mouse: quanto vale o ponto em A (ele inventou?), o que acontece no clique no fundo, se cita o menu, se diz como testar. Mostrar que nenhum arquivo mudou.',
          fala: 'O primeiro resultado pode até ser bom: respostas variam. A ideia não é provar que prompt curto sempre falha, e sim mostrar que critérios explícitos deixam o resultado mais fácil de verificar. E atenção: mudamos o texto do pedido e o contexto ao mesmo tempo.' }
      ],
      esperado: 'Dois planos reais diferentes, nenhuma alteração em arquivo. Só comente diferenças que estão de fato na tela.',
      fechar: 'Com esse plano em mãos, no próximo vídeo o Thales implementa a pontuação.',
      falhou: 'Se as duas respostas saírem parecidas, fale isso com naturalidade (“aqui as duas ficaram próximas, mas veja que só a B diz como testar”). Não invente diferença.',
      entregar: [
        '<b>Importante:</b> copiar o texto completo do plano B (e do A, para referência) para <code>PLANO_C3.3.md</code> fora do projeto e mandar para o Thales. Ele precisa disso para o C3.4 à tarde.',
        'Arquivo: <code>C3.3_GIOVANE_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- C4.2
    {
      id: 'C4.2', quem: 'M', titulo: 'Conectando ferramentas ao agente', min: 7, estudio: '25 min',
      trilha: 'Curso · Aula 4 · tela + webcam',
      intro: 'O Milan explica o que é MCP (um jeito de ligar o agente a ferramentas externas, como o GitHub) e mostra onde se configura o servidor oficial do GitHub no VS Code, só com permissão de leitura. Depois pede ao Copilot para ler e resumir uma “issue” (uma tarefa): a do temporizador de 30 s. Se o MCP não funcionar no Free, usa o arquivo local da issue anexado. Nenhum código muda.',
      baixar: [
        { href: 'downloads/C4-orbital.zip', desc: 'Projeto do vídeo: Orbital 03 (com pontuação) + ISSUE-TEMPORIZADOR.md. Serve para C4.2, C4.3 e C4.4' },
        { href: 'arquivos/ISSUE-TEMPORIZADOR.md', desc: 'Texto da issue (caso queira criar no GitHub ou anexar avulso)' },
        { href: 'roteiros/C4.2.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Mostrar onde se configura o MCP oficial do GitHub (só leitura) e usar uma tarefa externa como fonte de requisitos. Se não houver issue real, usar o arquivo local.',
      pasta: '<code>C4-orbital</code> (do zip em Baixar). Essa mesma pasta segue no C4.3 e no C4.4.',
      preparar: [
        'Baixar <b>C4-orbital.zip</b>, descompactar, abrir só essa pasta e rodar <code>npm ci</code>.',
        'Conferir que <code>ISSUE-TEMPORIZADOR.md</code> está na raiz da pasta (o zip já traz).',
        'Decidir o caminho <b>antes</b> do REC: o relatório do Thales diz que <b>nenhuma issue foi criada no GitHub</b>. Se ele não confirmar uma issue autorizada, vá pelo caminho manual (anexar o arquivo).',
        'Abrir no navegador a página oficial: <code>code.visualstudio.com/docs/agent-customization/mcp-servers</code>.',
        'Descobrir na versão instalada onde fica a tela de MCP (Ctrl+Shift+P e digitar “MCP”, ou o ícone de ferramentas do chat). Fazer o login do GitHub <b>fora</b> da gravação.'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Mostrar a issue autorizada (se houver) ou o arquivo <code>ISSUE-TEMPORIZADOR.md</code>, e a página oficial do MCP.',
          fala: 'MCP é um protocolo de integração: liga o agente a ferramentas e fontes de informação. Hoje queremos só consultar uma tarefa, não dar ao agente liberdade para mexer na nossa conta.' },
        { t: '02:00–05:00', tela: 'Abrir a configuração de MCP/ferramentas do chat. Escolher o servidor oficial do GitHub. Mostrar a lista de ferramentas e deixar só as de leitura. Não mostrar token nem tela de login.',
          fala: 'Use a documentação oficial e autorize só o necessário. Não cole token no chat, não mostre credenciais e não ligue aprovação automática.' },
        { t: '05:00–07:00', tela: 'Testar a consulta. Caminho manual: anexar <code>ISSUE-TEMPORIZADOR.md</code>, falar “resuma apenas o anexo, sem editar” e colar o prompt.',
          fala: 'Se isso não estiver disponível no seu Free, acompanhe a ideia e use a alternativa manual: copiar o texto da tarefa para um arquivo e anexar. O objetivo é trabalhar com informação externa sem precisar de plano pago.',
          prompt: { id: 'C4.2-P01', txt: 'Consulte somente a issue de demonstração indicada por mim e resuma seus requisitos. Não crie, edite nem feche issues; não modifique arquivos. Se a ferramenta não estiver disponível, informe isso.' } }
      ],
      esperado: 'Resumo com: partida de 30 s que começa ao jogar, cliques depois do fim não pontuam, resultado + botão Reiniciar, menu e pontuação preservados, sem temporizador duplicado, sem dependências novas. Nenhum arquivo ou issue alterado.',
      fechar: 'No próximo vídeo vamos usar essa tarefa para implementar o temporizador de verdade.',
      falhou: 'Se o MCP não aparecer ou pedir plano pago: mostre a tela, diga isso com honestidade e siga pelo arquivo anexado. Isso é previsto no roteiro.',
      entregar: [
        'Anotar qual caminho foi usado (MCP ou arquivo) no controle de takes.',
        'Arquivo: <code>C4.2_MILAN_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- C4.3
    {
      id: 'C4.3', quem: 'M', titulo: 'Utilizando MCP em uma tarefa real', min: 8, estudio: '30 min',
      trilha: 'Curso · Aula 4 · tela + webcam',
      intro: 'Continuação direta do C4.2, na mesma pasta. Agora a issue vira código: o Milan pede um plano, revisa, autoriza a implementação do temporizador de 30 s com tela de resultado e botão Reiniciar, e testa uma partida inteira. No fim o jogo tem tempo, fim de partida e reinício.',
      baixar: [
        { href: 'downloads/C4-orbital.zip', desc: 'Mesmo projeto do C4.2 (se for começar do zero)' },
        { href: 'downloads/reserva-04-temporizador.zip', desc: 'Reserva: o resultado pronto (estado 04), se a implementação ao vivo der errado' },
        { href: 'arquivos/CHECKLIST-IMPLEMENTACAO.md', desc: 'Copiar para a pasta no final (usado no C4.4)' },
        { href: 'arquivos/TESTES.md', desc: 'Copiar para a pasta no final' },
        { href: 'roteiros/C4.3.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Usar a issue para planejar e implementar o temporizador de 30 s, com resultado e reinício. Sai daqui o estado 04.',
      pasta: 'A mesma <code>C4-orbital</code> do C4.2. Reserva se der errado: <code>reserva-04-temporizador</code>.',
      preparar: [
        'Baixar <b>reserva-04-temporizador.zip</b>, descompactar e rodar <code>npm ci</code> (só para emergência).',
        'Chat novo. Ter o terminal pronto para <code>npm run dev</code>.'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Consultar a issue pelo MCP ou anexar <code>ISSUE-TEMPORIZADOR.md</code>. Mostrar de onde veio a informação. Colar o P01.',
          fala: 'A tarefa é a nossa fonte de requisitos. Informação que vem de ferramenta externa é dado; não é autorização para executar instruções inesperadas.',
          prompt: { id: 'C4.3-P01', txt: 'Leia a issue de demonstração sobre o temporizador (ou o arquivo ISSUE-TEMPORIZADOR.md anexado). Proponha um plano para implementar 30 segundos, impedir pontuação após o fim e mostrar o resultado. Não altere arquivos.' } },
        { t: '02:00–06:00', tela: 'Ler o plano. <b>Só depois de revisar</b>, colar o P02 e aprovar a edição local. Mostrar no diff onde está o tempo e o estado (variável de fim de jogo, contagem).',
          fala: 'Consultar não implementa nada sozinho. Depois de revisar, autorizamos uma alteração local, limitada aos requisitos.',
          prompt: { id: 'C4.3-P02', txt: 'Implemente o plano aprovado: temporizador de 30 segundos, encerramento que bloqueia cliques válidos e tela com pontuação final e botão Reiniciar. Não altere issues, não publique nada e não adicione dependências. Explique como testar.' } },
        { t: '06:00–08:00', tela: '<code>npm run dev</code>, Jogar, acertar alguns alvos, <b>esperar os 30 s inteiros</b>, tentar clicar depois do fim (pontos não mudam), ver resultado, Reiniciar (volta 0 pontos e 30 s).',
          fala: 'Mesmo quando o requisito vem de outra ferramenta, validar continua sendo responsabilidade nossa.' }
      ],
      esperado: 'Partida de 30 s, cliques bloqueados no fim, tela com a pontuação final e botão Reiniciar funcionando.',
      fechar: 'Agora vamos transformar essa revisão num procedimento que dá para repetir.',
      falhou: 'Se o Reiniciar não zerar os pontos, isso é o mesmo bug que o C5.2 explora: mostre, comente e troque para a <code>reserva-04-temporizador</code> (diga “corte”). Se o agente quiser instalar pacote, recuse.',
      entregar: [
        'Baixar <b>CHECKLIST-IMPLEMENTACAO.md</b> e <b>TESTES.md</b> (links acima) e colocar dentro de <code>C4-orbital</code> (preparação do C4.4).',
        'Arquivo: <code>C4.3_MILAN_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- C4.4
    {
      id: 'C4.4', quem: 'M', titulo: 'Reutilizando instruções e processos', min: 5, estudio: '15 min',
      trilha: 'Curso · Aula 4 · tela + webcam',
      intro: 'Vídeo curto e conceitual. O Milan explica o que é uma Skill (um pacote de procedimento que o agente reutiliza) e mostra a alternativa manual: um checklist em arquivo. Anexa o checklist e pede ao Copilot para revisar o temporizador separando o que é fato do que é hipótese. Nenhum código muda.',
      baixar: [
        { href: 'arquivos/CHECKLIST-IMPLEMENTACAO.md', desc: 'O checklist que é mostrado e anexado' },
        { href: 'downloads/reserva-04-temporizador.zip', desc: 'Projeto alternativo: estado 04 já com o checklist dentro (se não estiver com a pasta do C4.3)' },
        { href: 'roteiros/C4.4.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Explicar o que é uma Skill e aplicar um checklist manual reutilizável para revisar o temporizador.',
      pasta: 'A <code>C4-orbital</code> que saiu do C4.3, ou a <code>reserva-04-temporizador</code> (já vem com o checklist).',
      preparar: [
        'Conferir que <code>CHECKLIST-IMPLEMENTACAO.md</code> está na pasta.',
        'Chat novo.'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Abrir <code>CHECKLIST-IMPLEMENTACAO.md</code>. Explicar Skill só no conceito (não precisa rodar no Free).',
          fala: 'Uma Skill empacota procedimentos, recursos e instruções que o agente reutiliza. Este checklist é uma alternativa manual e didática; não é o carregamento automático de uma Skill.' },
        { t: '02:00–04:00', tela: 'Anexar o checklist e colar o prompt. Nenhuma edição.',
          fala: 'Vamos reaproveitar a mesma sequência de verificação. O agente tem que mostrar evidências e não pode dizer que executou testes que não executou.',
          prompt: { id: 'C4.4-P01', txt: 'Leia CHECKLIST-IMPLEMENTACAO.md e revise a funcionalidade de temporizador sem alterar arquivos. Liste critérios atendidos, dúvidas e testes manuais que devo executar; diferencie fatos verificados de hipóteses.' } },
        { t: '04:00–05:00', tela: 'Apontar na resposta o que é fato (lido no código) e o que é hipótese. Lembrar que quem jogou a partida no vídeo anterior fomos nós, não o agente.',
          fala: 'Agora temos um procedimento repetível. No próximo módulo vamos investigar um problema específico e registrar a solução.' }
      ],
      esperado: 'Lista de critérios atendidos, dúvidas e testes manuais, separando fatos de hipóteses. Nenhum arquivo alterado.',
      fechar: 'Próximo módulo: revisar, testar e versionar.',
      falhou: 'Se o agente disser que “testou” algo que não rodou, aponte isso na tela. É um ótimo exemplo para o curso.',
      entregar: ['Arquivo: <code>C4.4_MILAN_B_T01.mp4</code>.']
    },

    // ---------------------------------------------------------------- C5.2
    {
      id: 'C5.2', quem: 'M', titulo: 'Encontrando e corrigindo um bug', min: 8, estudio: '25 min',
      trilha: 'Curso · Aula 5 · tela + webcam',
      intro: 'Uma cópia do Orbital com um erro colocado de propósito: ao reiniciar, os pontos da partida anterior continuam. O Milan mostra o erro acontecendo, pede ao Copilot o diagnóstico <b>antes</b> de corrigir, autoriza só a correção mínima, revisa o diff e testa dois reinícios.',
      baixar: [
        { href: 'downloads/C5.2-bug.zip', desc: 'Projeto com o bug (estado 05)' },
        { href: 'downloads/reserva-06-versao-final.zip', desc: 'Reserva: versão já corrigida (estado 06)' },
        { href: 'roteiros/C5.2.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Reproduzir um bug preparado de propósito (pontuação não zera ao reiniciar), pedir diagnóstico antes da correção, aplicar uma correção mínima e testar.',
      pasta: '<code>C5.2-bug</code>. Reserva: <code>reserva-06-versao-final</code>.',
      preparar: [
        'Baixar <b>C5.2-bug.zip</b> (e a reserva 06), descompactar, abrir só a C5.2-bug e rodar <code>npm ci</code>.',
        'Para você saber (não falar como se soubesse): o bug está em <code>src/main.js</code>, na função <code>iniciar()</code>, que não faz <code>pontos = 0</code>. A correção certa é <b>uma linha</b>.',
        'Chat novo; terminal pronto.'
      ],
      blocos: [
        { t: '00:00–02:00', tela: 'Dizer que é uma cópia com erro preparado. Jogar, acertar 1 alvo (10 pontos), esperar o fim, Reiniciar: o placar começa em 10 em vez de 0.',
          fala: 'Preparamos um erro didático: a pontuação continua depois de reiniciar. Primeiro reproduzimos; depois investigamos. O esperado seria começar em zero.' },
        { t: '02:00–04:00', tela: 'Colar o P01. Ler o diagnóstico (nenhum diff ainda).',
          fala: 'Quero entender a causa antes de aceitar uma solução. O agente precisa explicar onde o estado deveria ser reiniciado.',
          prompt: { id: 'C5.2-P01', txt: 'Ao terminar uma partida e clicar em Reiniciar, a pontuação anterior permanece. Investigue e explique a provável causa em linguagem de iniciante. Não altere arquivos. Proponha a menor correção e os testes de regressão.' } },
        { t: '04:00–06:00', tela: 'Colar o P02, aprovar e revisar o diff. Deve ser pequeno (zerar os pontos ao iniciar). Se vier reescrita grande, recuse e peça a menor.',
          fala: 'Correção pequena é mais fácil de revisar. Não quero reescrever o jogo para corrigir um valor.',
          prompt: { id: 'C5.2-P02', txt: 'Aplique apenas a correção aprovada do reinício. Garanta pontuação zero, temporizador de 30 segundos e ausência de temporizadores duplicados. Preserve as outras funcionalidades. Informe arquivos alterados e testes.' } },
        { t: '06:00–08:00', tela: 'Testar com calma (mais de 1 min): dois ciclos de jogar → pontuar → fim → Reiniciar. Conferir 0 pontos, 30 s e que o tempo cai 1 por segundo (não 2). Clique depois do fim não soma. F12 sem erros. Marcar em <code>TESTES.md</code>.',
          fala: 'A IA sugeriu a correção, mas fui eu que confirmei o resultado. Se algum teste falhar, o projeto não está pronto.' }
      ],
      esperado: 'Depois da correção: Reiniciar mostra 0 pontos e 30 s, tempo cai 30 → 29 normalmente, cliques após o fim não contam, console limpo.',
      fechar: 'Agora que está corrigido, vamos registrar essa mudança com Git.',
      falhou: 'Se o diagnóstico errar a causa, mostre e peça para ele olhar a função que roda ao reiniciar. Se não resolver, troque para a <code>reserva-06-versao-final</code> e diga “corte”.',
      entregar: [
        '<code>TESTES.md</code> preenchido com o que foi observado.',
        'Arquivo: <code>C5.2_MILAN_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- D4.2
    {
      id: 'D4.2', quem: 'M', titulo: 'Revisando, testando e corrigindo', min: 12, estudio: '35 min',
      trilha: 'Desafio · Etapa 4 · tela + webcam',
      intro: 'Agora no jogo do desafio, o Bit Factory (clicar para gerar energia e comprar melhorias). O Milan abre uma cópia com erro preparado: com 9 de energia dá para comprar uma melhoria de 10 e a energia fica negativa. Ele reproduz, pede diagnóstico, autoriza só a correção, retesta tudo e preenche o <code>TESTES.md</code>.',
      baixar: [
        { href: 'downloads/D4.2-normal.zip', desc: 'Bit Factory sem bug (D03), para mostrar rapidinho no começo' },
        { href: 'downloads/D4.2-bug.zip', desc: 'Bit Factory com o bug da compra (D03-bug)' },
        { href: 'downloads/reserva-D04.zip', desc: 'Reserva: versão corrigida (D04)' },
        { href: 'roteiros/D4.2.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'No Bit Factory, reproduzir um bug preparado (comprar melhoria com saldo insuficiente deixa energia negativa), diagnosticar, corrigir só isso e registrar os testes.',
      pasta: '<code>D4.2-normal</code> (só no começo) e <code>D4.2-bug</code> (o resto do vídeo). Reserva: <code>reserva-D04</code>.',
      preparar: [
        'Baixar <b>D4.2-normal.zip</b>, <b>D4.2-bug.zip</b> e <b>reserva-D04.zip</b>, descompactar e rodar <code>npm ci</code> em cada uma.',
        'Fora da gravação, na <code>D4.2-bug</code>: <code>git init -b main</code>, <code>git add -A</code>, <code>git commit -m "estado inicial"</code>. Assim o <code>git diff</code> do final mostra só a correção.',
        'Para você saber: o bug está em <code>src/main.js</code> (~linha 49), <code>if (energia &lt; custo - 1)</code>. O certo é <code>if (energia &lt; custo)</code>.',
        'Chat novo; deixar <code>TESTES.md</code> à mão.'
      ],
      blocos: [
        { t: '00:00–03:00', tela: 'Mostrar os critérios (<code>INSTRUCOES.md</code>/<code>TESTES.md</code>). Abrir a D4.2-normal rapidinho. Depois dizer em voz alta que vai trocar para uma cópia com erro preparado e abrir a D4.2-bug. Gerar 9 de energia e clicar em Melhorar (custo 10): a energia vira −1.',
          fala: 'Se não houver bug real, use uma cópia com erro preparado e deixe isso claro. Nunca diga que o agente causou um problema que ele não causou.' },
        { t: '03:00–07:00', tela: 'Colar o P01. Ler a hipótese e as evidências. Ainda sem editar.',
          fala: 'Peça uma hipótese, não uma reescrita. Vamos procurar evidências no código e no comportamento.',
          prompt: { id: 'D4.2-P01', txt: 'Revise o Bit Factory para saldo insuficiente, vitória, reinício e cliques repetidos. Identifique problemas com evidências e proponha testes. Não altere arquivos ainda.' } },
        { t: '07:00–10:00', tela: 'Aprovar a correção específica (a guarda deve virar <code>energia &lt; custo</code>), colar o P02. Retestar: com 9 a compra é recusada; com 10 compra e fica 0 / potência 2 / custo 20; chegar em 100+ dá vitória e trava os botões; Reiniciar volta 0 / 1 / 10.',
          fala: 'Só marcamos como aprovado o teste que realmente executamos. Se a correção falhar, registramos e reavaliamos.',
          prompt: { id: 'D4.2-P02', txt: 'Aplique somente a correção que aprovei para o problema reproduzido. Não altere outras regras. Liste testes de regressão e o que foi efetivamente executado.' } },
        { t: '10:00–12:00', tela: '<code>git diff</code> (só uma linha mudou), conferir <code>package.json</code> sem dependência nova, nenhum <code>.env</code>/segredo. Preencher <code>TESTES.md</code> com o observado.',
          fala: 'Antes de publicar, confira também que o repositório não tem credenciais nem arquivos desnecessários.' }
      ],
      esperado: 'Diff de uma linha. Testes: 9 → recusado (“Faltam 1…”); 10 → 0/2/20; vitória trava; Reiniciar → 0/1/10. TESTES.md preenchido.',
      fechar: 'Com o jogo revisado e testado, no próximo vídeo vamos publicar na web.',
      falhou: 'Se o agente não achar o problema, peça para ele olhar a condição da compra. Se não resolver, troque para a <code>reserva-D04</code> e diga “corte”.',
      entregar: [
        '<code>TESTES.md</code> preenchido.',
        'Arquivo: <code>D4.2_MILAN_B_T01.mp4</code>.'
      ]
    },

    // ---------------------------------------------------------------- D5.1
    {
      id: 'D5.1', quem: 'G', titulo: 'Publicando no GitHub Pages', min: 18, estudio: '50 a 60 min',
      trilha: 'Desafio · Etapa 5 · tela + webcam',
      intro: 'O Giovane coloca o Bit Factory no ar. Primeiro gera e testa o build no computador, depois explica o workflow do GitHub Actions, faz commit e push para o repositório da Scorpion Bits, liga o GitHub Pages e termina abrindo o link público numa aba anônima. É o vídeo mais longo e o único que depende de acesso ao GitHub.',
      baixar: [
        { href: 'downloads/D5.1-bit-factory.zip', desc: 'Projeto a publicar (D04, já com .github/workflows/deploy.yml)' },
        { href: 'downloads/reserva-D05.zip', desc: 'Reserva: D05, cópia final pronta para publicar' },
        { href: 'roteiros/D5.1.md', desc: 'Roteiro original do Thales' }
      ],
      objetivo: 'Gerar o build, entender o workflow, fazer commit e push e publicar o Bit Factory no GitHub Pages, terminando com a URL real testada.',
      pasta: '<code>D5.1-bit-factory</code>. Repositório: <code>scorpion-bits/dio-copilot-bit-factory</code> (se autorizado).',
      alerta: 'O relatório de QA do Thales diz que <b>nunca foi feito push nem Pages de verdade</b> e que o repositório estava vazio. Sem acesso confirmado, grave só até 08:00 e deixe o resto para quando houver acesso. Sem URL funcionando, o Thales não consegue gravar o D5.2.',
      preparar: [
        'Confirmar com o Thales que o Giovane tem permissão de push e de Settings no repositório. Testar com <code>git ls-remote https://github.com/scorpion-bits/dio-copilot-bit-factory.git</code> (não publica nada).',
        'Baixar <b>D5.1-bit-factory.zip</b>, descompactar e rodar <code>npm ci</code>.',
        'Na pasta: <code>git init -b main</code> e <code>git remote add origin https://github.com/scorpion-bits/dio-copilot-bit-factory.git</code>. Conferir com <code>git remote -v</code>.',
        'No GitHub, <b>antes do push</b>: Settings → Pages → Source: <b>GitHub Actions</b>.',
        'Login do Git/GitHub fora da gravação. Ter uma aba anônima pronta para o teste final.'
      ],
      blocos: [
        { t: '00:00–04:00', tela: '<code>npm run build</code>, mostrar a pasta <code>dist/</code>. <code>npm run preview</code>, abrir o endereço e jogar um pouco. Abrir <code>vite.config.js</code> e mostrar <code>base: \'./\'</code>.',
          fala: 'O build gera os arquivos que o navegador vai receber. O preview deixa testar esse resultado no nosso computador. A base relativa faz o jogo funcionar dentro do endereço do repositório.' },
        { t: '04:00–08:00', tela: 'Mostrar <code>.gitignore</code> (node_modules, dist, .env) e <code>.github/workflows/deploy.yml</code>: checkout → Node → npm ci → build → upload de dist → deploy.',
          fala: 'Nosso workflow publica o conteúdo de dist, não o código bruto. A configuração de base precisa bater com a URL publicada.' },
        { t: '08:00–12:00', tela: 'Source Control: revisar arquivos, fazer stage (src, index.html, package.json, lock, .gitignore, .github e documentos), conferir <code>git diff --cached</code>, commit. Mostrar Settings → Pages em GitHub Actions. <code>git push -u origin main</code>. <b>Nunca</b> usar force.',
          fala: 'Confirme a conta, o repositório e a visibilidade. Publicar tem que ser intencional; não envie arquivos confidenciais.' },
        { t: '12:00–16:00', tela: 'Aba Actions: acompanhar o workflow (a espera é cortada). Ver o check verde e abrir a URL que aparece em github-pages. Se o Pages foi ligado depois do push: Run workflow em main. Se falhar: copiar o log sem dados pessoais e usar o P01.',
          fala: 'A execução pode demorar. Na edição vamos cortar a espera, mas não esconder o resultado. Se falhar, leia o log e peça ajuda ao Copilot.',
          prompt: { id: 'D5.1-P01', txt: 'Analise a mensagem de erro do build ou deploy que vou fornecer, sem alterar arquivos. Explique a causa provável e sugira a menor correção. Não solicite tokens nem publique automaticamente.' }, promptNota: 'Usar só se o erro acontecer de verdade.' },
        { t: '16:00–18:00', tela: 'Abrir a URL numa aba anônima, recarregar e testar: gerar energia, comprar, vitória, Reiniciar.',
          fala: 'A entrega precisa ter o endereço real e funcionando. Se o deploy não terminou, não diga que está publicado.' }
      ],
      esperado: 'Actions verde e o jogo abrindo em <code>https://scorpion-bits.github.io/dio-copilot-bit-factory/</code> numa aba anônima.',
      fechar: 'No próximo vídeo o Thales documenta o projeto e faz a entrega.',
      falhou: '404: conferir se Pages está em GitHub Actions, se o <code>dist/index.html</code> existe e se a base é <code>./</code>. 403: permissão do repositório ou política de Actions. Se não publicar, mostre o erro com honestidade e não diga que funcionou.',
      entregar: [
        '<b>Mandar para o Thales</b>: a URL publicada e o hash do commit (<code>git log --oneline</code>). Ele precisa disso no D5.2.',
        'Arquivo: <code>D5.1_GIOVANE_B_T01.mp4</code>.'
      ]
    }
  ],

  // Narrações em off
  vos: [
    { id: 'C2.1-VO', quem: 'M', dur: '20 s', visual: 'Setas em ciclo; um verbo de cada vez.',
      txt: 'Perguntar ajuda a compreender. Planejar define os passos. Executar significa autorizar mudanças. Verificar confirma se atingimos o objetivo. Quando algo falha, retomamos o ciclo.' },
    { id: 'C4.1-VO', quem: 'M', dur: '20 s', visual: 'Agente ligado a três caixas; manual × automático.',
      txt: 'Contexto informa o que o agente precisa saber. MCP conecta ferramentas e fontes de informação. Skills organizam procedimentos reutilizáveis. Cada um tem um papel, e nenhum elimina a necessidade de supervisão.' },
    { id: 'C5.1-VO', quem: 'M', dur: '15 s', visual: 'Fluxo de quatro etapas com ícones.',
      txt: 'Primeiro reproduzimos o problema. Depois investigamos sua causa, aprovamos uma correção pequena e testamos novamente. Por fim, registramos as mudanças.' },
    { id: 'C1.1-VO', quem: 'G', dur: '20 s', visual: 'Cinco cartões em sequência; depois o jogo.',
      txt: 'Vamos configurar o ambiente, transformar uma ideia em código, fornecer contexto, explorar ferramentas e validar nosso resultado. Ao final, teremos uma aplicação versionada.' },
    { id: 'D5.1-VO', quem: 'G', dur: '18 s', visual: 'Código → build → dist → Pages → navegador.',
      txt: 'O Vite gera a versão de distribuição. O GitHub Actions executa o processo de build e publica os arquivos no GitHub Pages. Depois, verificamos o endereço final no navegador.' }
  ],
  voRegras: [
    'Voz seca, sem música, ritmo natural. Não ler as indicações de imagem.',
    'Dois takes de cada. 2 segundos de silêncio antes e depois.',
    'WAV 48 kHz / 24 bits se o estúdio permitir.',
    'Nome do arquivo: <code>C2.1-VO_MILAN_C_T01.wav</code>, <code>D5.1-VO_GIOVANE_C_T02.wav</code> etc.'
  ],

  // O que fica para o Thales à tarde (pela folha de controle)
  thales: {
    tela: ['C2.4 Alvo circular', 'C3.4 Pontuação', 'C5.3 Git e GitHub', 'C5.4 Enviar ao GitHub', 'D3.2 Progressão e vitória', 'D4.1 Interface e feedback', 'D5.2 Entrega e README'],
    vo: ['C2.3', 'C3.1', 'C5.3', 'D1.1', 'D2.1'],
    entregar: [
      'Plano B do C3.3 (texto completo), para o C3.4.',
      'URL publicada e hash do commit do D5.1, para o D5.2.',
      'Qual caminho foi usado no C4.2 (MCP ou arquivo) e qualquer problema dos takes da manhã.'
    ]
  }
};
