# Entregável 5

## Objetivo
Criar uma aplicação de várias páginas com React Router, sem recarregar o navegador, usando NavBar com link ativo, layout padrão e rota dinâmica.

## Tecnologias utilizadas

- React
- JavaScript
- JSX
- Vite
- React Router (`react-router-dom`)
- Tailwind CSS (v3)
- clsx

## O que a aplicação faz

**Rotas (Parte 1):** o `BrowserRouter` envolve o `App` no `main.jsx`, e o `App` define as rotas com `Routes` e `Route`:

| Rota | Página |
|---|---|
| `/` | Home |
| `/produtos` | Listagem |
| `/item/:id` | Detalhes |
| `*` | Página não encontrada (404) |

**Layout e NavBar (Parte 2):** o componente `Layout` é uma rota pai que mostra a `NavBar`, o rodapé e um `<Outlet />`, onde entra a página da rota atual. Assim a NavBar e o rodapé não precisam ser repetidos em cada página. A `NavBar` é fixa no topo e responsiva (em telas pequenas vira um menu com botão ☰). Os links usam `NavLink`, que informa se a rota está ativa, e o link da página atual fica destacado.

**Rota dinâmica (Parte 3):** na listagem, cada produto leva para `/item/:id`. A página `Detalhes` usa o hook `useParams` para pegar o `id` da URL, procura o produto e mostra suas informações (o ID também aparece na tela). Se o ID não existir, mostra uma mensagem de produto não encontrado.

## Componentes e páginas

- `Layout`, `NavBar` e `Button`
- Páginas: `Home`, `Listagem`, `Detalhes` e `NaoEncontrada`

## Imagens

As fotos dos produtos (pasta `public/produtos`) vêm do Wikimedia Commons:

- `mouse.jpg`, `mousepad.jpg` e `monitor.jpg`: domínio público
- `webcam.jpg`: CC0
- `teclado.jpg`: "Mechanical Keyboard.jpg", licença CC BY-SA 4.0
- `headset.jpg`: "Logitech G35 side view.jpg", licença CC BY-SA 3.0

## Reflexão — Roteamento tradicional e SPA

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?**

No roteamento tradicional, cada página é um arquivo `.html` diferente. Ao clicar em um link, o navegador pede o novo arquivo ao servidor e recarrega a página inteira, inclusive o que não mudou, como menu e rodapé.

Em uma SPA existe apenas um `index.html`. O React Router lê a URL e decide qual componente mostrar, trocando só o conteúdo necessário, sem recarregar a página. Por isso a navegação é mais rápida e fluida, e o estado da aplicação é mantido. A URL ainda muda (por exemplo `/item/3`), então os botões de voltar e avançar do navegador continuam funcionando.
