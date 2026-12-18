# Bit Factory • exemplo

Gere energia com o botão (clique, Enter ou Espaço). Comece em zero e alcance saldo de 100 ou mais. Cada melhoria desconta o custo, dobra o próximo preço e aumenta a potência em 1. Bloqueie ações na vitória. Reiniciar restaura 0/1/10.

HTML, CSS, JavaScript e PixiJS v8. O motor é desenhado em PixiJS e o botão HTML permite operação por teclado. A cópia didática aceitava 9 para uma compra de 10. A guarda correta exige saldo suficiente. Consulte TESTES.md e PROMPTS.md.

## Execução
Com Node 24 e npm, abra o terminal nesta pasta. Rode `npm ci` e `npm run dev`. Abra o endereço impresso. Encerre com Ctrl+C. Para conferir a distribuição, rode `npm run build` e `npm run preview`. Não abra index.html por duplo clique.

## Publicação
Em repositório próprio autorizado com este projeto na raiz, selecione Settings → Pages → GitHub Actions. Confira a branch main, revise o diff e envie os commits aprovados. Em Actions, acompanhe deploy.yml e teste o endereço do ambiente github-pages sem login. O workflow envia apenas dist. URL pendente.
