# Meu Portfólio

Projeto final do curso de Desenvolvimento de Interfaces Dinâmicas e Reativas (entregáveis 7 e 8).

É um portfólio simples com algumas informações sobre mim e os meus projetos, que são carregados direto da API do GitHub.

## Páginas

- **Home:** quem eu sou
- **Projetos:** meus repositórios públicos do GitHub
- **Sobre:** tecnologias que uso e contato

Também tem tema claro e escuro (a escolha fica salva no `localStorage`) e funciona no celular.

## Tecnologias

React, React Router, Tailwind CSS, Vite, ESLint e a API do GitHub.

## Como rodar

```bash
cd entregavel-7
npm install
npm run dev
```

## Pastas

- `components`: peças que uso em várias telas (Button, Card, NavBar, Footer...)
- `pages`: uma por rota
- `services`: o `api.js`, com a chamada da API
- `contexts`: o tema claro/escuro
- `hooks`: `useTheme` e `useRepositorios`

## Deploy

Para publicar na Vercel é só importar o repositório e escolher `entregavel-7` em Root Directory. O `vercel.json` faz as rotas funcionarem quando a página é recarregada.

## Reflexão

**Qual a importância de separar as páginas (`pages`) dos componentes reutilizáveis (`components`) e da lógica de API (`services`) em um projeto React que está crescendo?**

Cada pasta cuida de uma coisa, então fica mais fácil achar o que preciso. As páginas só montam a tela, os componentes eu posso reaproveitar em várias páginas (como o Button e o Card) e os services concentram a parte da API. Se a API mudar, eu só mexo no arquivo de service, e não em todas as páginas.

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado mostra que eu consigo levar uma ideia até o fim. O recrutador pode abrir o site e testar na hora, sem instalar nada. O README é a primeira coisa que ele lê porque aparece logo na página do repositório, e com pouco tempo ele precisa entender rápido o que o projeto faz e como foi feito.
