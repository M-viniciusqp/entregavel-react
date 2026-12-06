# RoboWiki

Projeto final do curso de Desenvolvimento de Interfaces Dinâmicas e Reativas.

O RoboWiki é um site para pesquisar assuntos de robótica (como Arduino, drones e inteligência artificial) e ler um resumo de cada tema. Os artigos vêm da API pública da Wikipédia. Dá para favoritar os artigos que mais gostei e trocar entre tema claro e escuro.

## Acesso

- **Site online:** _(o link do deploy na Vercel será colocado aqui)_
- **Código:** https://github.com/M-viniciusqp/entregavel-react/tree/main/entregavel-8

## Prints

### Desktop

![Home no desktop](docs/desktop-home.jpg)

![Pesquisa no desktop, com tema escuro](docs/desktop-pesquisa-escuro.jpg)

### Mobile

<img src="docs/mobile-home.jpg" alt="Home no celular" width="260"> <img src="docs/mobile-pesquisa.jpg" alt="Pesquisa no celular" width="260">

## O que dá para fazer

- Ver temas em destaque na Home e clicar para pesquisar
- Pesquisar qualquer tema e ler o resumo, com imagem e link para o artigo completo
- Favoritar artigos (ficam salvos no navegador) e ver a lista na página Favoritos
- Alternar entre tema claro e escuro (a escolha fica salva)
- Usar no celular: o menu vira um botão e o layout se adapta à tela

Quando a busca não acha nada, ou a API dá erro, o site mostra uma mensagem explicando e um botão para limpar ou tentar de novo.

## Tecnologias

- React
- React Router
- Tailwind CSS
- Vite
- ESLint
- API da Wikipédia (pública, sem chave)

## Como rodar no seu computador

Precisa ter o Node.js instalado.

```bash
git clone https://github.com/M-viniciusqp/entregavel-react.git
cd entregavel-react/entregavel-8
npm install
npm run dev
```

Depois é só abrir o endereço que aparecer no terminal (normalmente http://localhost:5173).

Outros comandos:

- `npm run build` gera a versão de produção
- `npm run lint` roda o ESLint

## Organização das pastas

```
src/
  components/   peças reutilizáveis (Button, Card, Input, NavBar...)
  pages/        uma página por rota
  services/     chamadas à API
  contexts/     tema e favoritos (Context API)
  hooks/        useTheme, useFavoritos, useBuscaArtigo
```

## Deploy

O deploy foi feito na Vercel. Como é um site de página única, o arquivo `vercel.json` redireciona todas as rotas para o `index.html`. Sem isso, abrir direto um link como `/favoritos` daria erro 404. Também deixei um arquivo `public/_redirects` com a mesma regra, caso um dia use a Netlify.

## Reflexão

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado mostra que eu consigo levar uma ideia até o fim, e não só escrever código na minha máquina. O recrutador pode abrir o site, testar e ver o resultado na hora, sem precisar instalar nada. Já a documentação mostra que sei explicar o que fiz, e isso conta muito, porque desenvolvedor trabalha em equipe e precisa que os outros entendam seu código.

O README é a primeira coisa que o recrutador lê porque é a página inicial do repositório no GitHub. Ele tem pouco tempo para olhar vários projetos, então precisa entender rápido o que o projeto faz, quais tecnologias usa e como rodar. Um README claro, com prints e link do site, passa uma boa impressão em poucos segundos. Um sem explicação faz o recrutador seguir para outro candidato.
