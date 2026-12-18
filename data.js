// Conteúdo do guia de gravação de 18/12 (Milan e Giovane).
// Fonte: ScorpionBits_DIO_Kit (GUIA_GRAVACAO.md, roteiros 02 e 05, prompts 03, áudios 04, RELATORIO_QA.md).
window.GUIA = {
  data: '18/12/2026',
  pessoas: {
    G: { nome: 'Giovane', cor: 'g' },
    M: { nome: 'Milan', cor: 'm' },
    T: { nome: 'Thales', cor: 't' }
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
    { id: 'VO', quem: 'MG', enquanto: '' },
    { id: 'C2.4', quem: 'T', extra: true, enquanto: 'Curto e sem risco. Bom para começar os extras.' },
    { id: 'C3.4', quem: 'T', extra: true, enquanto: 'Precisa do texto do plano B que saiu no C3.3. Guarde esse texto!' },
    { id: 'C5.3', quem: 'T', extra: true, enquanto: 'Tem uma preparação com Git fora da câmera (5 min). Pasta própria, não depende do C5.2.' },
    { id: 'D3.2', quem: 'T', extra: true, enquanto: 'Pasta própria. Pode gravar em qualquer ordem em relação ao D4.1.' },
    { id: 'D4.1', quem: 'T', extra: true, enquanto: 'Pasta própria. Pode gravar em qualquer ordem em relação ao D3.2.' },
    { id: 'C5.4', quem: 'T', extra: true, enquanto: 'Só com acesso de envio ao repositório scorpion-bits/dio-copilot-orbital confirmado.' },
    { id: 'D5.2', quem: 'T', extra: true, enquanto: 'Só depois que o link do D5.1 estiver funcionando.' },
    { id: 'VO-D', quem: 'T', extra: true, enquanto: 'As cinco narrações que eram do Thales (C2.3, C3.1, C5.3, D1.1, D2.1).' }
  ],

  porque: [
    '<b>Giovane abre o dia com C3.2 e C3.3.</b> São curtos, sem risco, e o C3.3 gera o <b>plano B</b> que o Thales usa no C3.4 à tarde.',
    '<b>Milan grava tudo dele em sequência.</b> C4.2 → C4.3 → C4.4 continuam na mesma pasta (o resultado de um é o começo do outro). C5.2 e D4.2 são os dois de “achar e corrigir bug”, então o raciocínio é o mesmo. Uma troca de pessoa só.',
    '<b>D5.1 fica por último na tela.</b> É o mais longo (18 min) e o mais arriscado: depende de acesso ao GitHub e do Actions. Isso dá a manhã inteira para o Giovane resolver o acesso. E a URL que sair dele é necessária para o D5.2 do Thales à tarde.',
    '<b>Se sobrar tempo, adiantem o Thales</b> (itens 10 a 17), na ordem da lista: primeiro os sem risco, depois os que dependem do GitHub (C5.4 e D5.2).',
    '<b>Narrações no final</b>, todas de uma vez: é só voz, sem tela, e o kit pede gravar depois da tela.'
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
  vosExtra: [
    { id: 'C2.3-VO', quem: 'T', dur: '18 s', visual: 'Três cartões: linguagem, renderização, desenvolvimento.',
      txt: 'PixiJS cuida da renderização de elementos gráficos. Vite ajuda a executar e preparar a aplicação. JavaScript define o comportamento. Usamos essas ferramentas para praticar o trabalho com agentes.' },
    { id: 'C3.1-VO', quem: 'T', dur: '20 s', visual: 'Prompt genérico à esquerda, detalhado à direita.',
      txt: 'Um pedido genérico deixa decisões em aberto. Ao explicar que cada clique vale dez pontos e que o menu deve permanecer igual, tornamos a tarefa mais clara e o resultado mais fácil de testar.' },
    { id: 'C5.3-VO', quem: 'T', dur: '16 s', visual: 'Computador → commits → nuvem; não confundir push com deploy.',
      txt: 'Git registra o histórico local do código. GitHub permite compartilhar esse histórico. Um commit registra alterações; o push envia os commits para o repositório remoto.' },
    { id: 'D1.1-VO', quem: 'T', dur: '20 s', visual: 'Gameplay do exemplo com contador e vitória.',
      txt: 'Começamos com zero energia. Cada clique produz um recurso. O jogador pode economizar ou investir em melhorias. Ao acumular cem unidades, alcança o objetivo. Você pode escolher outro tema.' },
    { id: 'D2.1-VO', quem: 'T', dur: '15 s', visual: 'Quatro etapas: ação, evento, estado, resultado.',
      txt: 'O jogador realiza uma ação. A aplicação recebe um evento, atualiza seu estado e apresenta um resultado. Essa sequência é o núcleo de nosso jogo.' }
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
