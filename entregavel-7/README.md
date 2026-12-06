# Entregável 7 - RoboWiki (entrega parcial do projeto final)

Site para pesquisar temas de robótica, feito com React, React Router e Tailwind CSS. Os dados vêm da API pública da Wikipédia.

## Escopo

- Home com temas em destaque
- Pesquisa de artigos (a busca fica na URL, ex: `/pesquisa?q=arduino`)
- Página Sobre
- Tema claro/escuro salvo no navegador

## Estrutura de pastas

```
src/
├── components/   Button, Card, Input, NavBar, Footer, Layout, ...
├── pages/        Home, Pesquisa, Sobre, NaoEncontrada
├── services/     api.js (chamadas à API)
├── contexts/     ThemeContext.jsx (tema claro/escuro)
└── hooks/        useTheme, useBuscaArtigo
```

## O que já funciona

- React Router com `Layout` (NavBar, `Outlet` e Footer) e 3 páginas ligadas no menu
- `api.js` com a função de fetch e o tratamento de erros (`response.ok` e 404)
- `ThemeContext` com `Context API`: o botão da NavBar alterna entre claro e escuro, em todo o app, e a escolha fica salva no `localStorage`
- Componentes base `Button` e `Card` estilizados com Tailwind

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta tem uma responsabilidade. As páginas só montam a tela de uma rota, os componentes são peças que podem ser reaproveitadas em várias páginas (como o `Button` e o `Card`) e os serviços guardam a comunicação com a API. Com isso o código é mais fácil de achar, de reaproveitar e de testar. Se a API mudar de endereço, só o arquivo de serviço precisa ser alterado, e não cada página. Num projeto grande, misturar tudo no mesmo lugar deixa os arquivos enormes e difíceis de manter.
