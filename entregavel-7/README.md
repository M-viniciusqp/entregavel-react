# Entregável 7 - RoboWiki

Essa é a entrega parcial do meu projeto final. É um site onde dá para pesquisar assuntos de robótica e ler um resumo de cada um. Usei React, React Router e Tailwind, e os dados vêm da API da Wikipédia.

## O que pretendo fazer no projeto

- Página inicial com alguns temas em destaque
- Página de pesquisa (o termo buscado fica na URL, tipo `/pesquisa?q=arduino`)
- Página sobre
- Tema claro e escuro

## Pastas

- `components`: peças que uso em várias telas (Button, Card, Input, NavBar, Footer...)
- `pages`: uma por rota (Home, Pesquisa, Sobre)
- `services`: o `api.js`, onde ficam as chamadas da API
- `contexts`: o `ThemeContext`, do tema claro/escuro
- `hooks`: `useTheme` e `useBuscaArtigo`

## O que já está pronto

- Rotas com o Layout (NavBar, Outlet e Footer) e as 3 páginas no menu
- `api.js` com o fetch, já tratando 404 e outros erros
- Tema claro/escuro com Context API. O botão fica na NavBar e a escolha é salva no `localStorage`
- Button e Card com Tailwind

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta cuida de uma coisa, então fica mais fácil achar o que preciso. As páginas só montam a tela, os componentes eu posso reaproveitar em várias páginas (como o Button e o Card) e os services concentram a parte da API. Se a API mudar, eu só mexo no arquivo de service, e não em todas as páginas. Se tudo ficasse junto, os arquivos iam ficar enormes e bagunçados conforme o projeto crescesse.
