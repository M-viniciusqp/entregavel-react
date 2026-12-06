# Entregável 3

Uma loja de periféricos com carrinho de compras, feita para praticar `useState`. Usei React e Tailwind CSS.

## O que fiz

- **Contador:** exemplo simples de `useState`, com botões de mais, menos e zerar
- **Carrinho:** lista de produtos com botão de adicionar. Ao adicionar, o botão fica verde e mostra "Adicionado!" por um instante. O carrinho tem opção de remover itens e mostra o total
- **Checkout:** formulário com nome e e-mail. Se o nome estiver vazio, o campo fica com borda vermelha e aparece uma mensagem de erro. Com tudo certo, a compra é finalizada e o carrinho esvazia

Para adicionar usei o spread (`[...carrinho, novoItem]`), e para remover usei `filter`, sem nunca alterar o array original.

As fotos dos produtos são do Wikimedia Commons: mouse, mousepad e monitor são de domínio público, a webcam é CC0, o teclado ("Mechanical Keyboard.jpg") é CC BY-SA 4.0 e o headset ("Logitech G35 side view.jpg") é CC BY-SA 3.0.

## Reflexão

**Por que não devemos mutar o estado diretamente (ex: `carrinho.push(item)`) e qual a importância do spread operator (`[...carrinho, item]`) no React?**

O React sabe que precisa atualizar a tela comparando o valor antigo do estado com o novo. Com arrays e objetos, essa comparação é feita pela referência, e não pelo conteúdo. Se eu uso `carrinho.push(item)`, o array continua sendo o mesmo, então o React acha que nada mudou e a tela não atualiza, mesmo com os dados diferentes.

O spread `[...carrinho, item]` cria um array novo com os itens antigos e o novo no final. Como a referência é nova, o React percebe a mudança e renderiza de novo. O mesmo vale para objetos (`{ ...item, quantidade: 2 }`) e para `map` e `filter`, que também devolvem cópias. Além de funcionar, o estado antigo fica intacto, o que deixa o código mais previsível.
