# Entregável 5

App com várias páginas feito com React, React Router e Tailwind CSS.

## Rotas

- `/` - Home
- `/produtos` - Listagem
- `/item/:id` - Detalhes (uso o `useParams` para pegar o id da URL)

## O que fiz

- Configurei o `BrowserRouter`, o `Routes` e o `Route`
- Criei um `Layout` com `Outlet`, para a NavBar e o rodapé aparecerem em todas as páginas
- A NavBar é fixa e responsiva, e usa `NavLink` para destacar a página atual
- Fiz uma página 404 para rotas que não existem

As fotos dos produtos são do Wikimedia Commons.

## Reflexão

**Qual a diferença entre o roteamento tradicional do HTML (vários arquivos .html) e o roteamento de uma SPA (Single Page Application) com React Router?**

No HTML tradicional, cada página é um arquivo `.html` e, ao clicar em um link, o navegador pede o arquivo ao servidor e recarrega a página inteira. Na SPA existe só um `index.html`, e o React Router troca o componente mostrado de acordo com a URL, sem recarregar a página. Por isso a navegação é mais rápida e o estado da aplicação é mantido.
