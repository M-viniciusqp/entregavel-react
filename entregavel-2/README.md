# Entregável 2

Biblioteca de componentes feita com React e Tailwind CSS, com variações visuais controladas por props.

## O que fiz

- Instalei o Tailwind (v3) junto com PostCSS e autoprefixer. No `tailwind.config.js`, o `content` aponta para o `index.html` e para a pasta `src`, e o `index.css` com as diretivas `@tailwind` é importado no `main.jsx`
- `Button` com `variant` (primary, secondary, danger e outline) e `size`
- `Badge` com `variant`
- `Input` com label e mensagem de erro
- `Card` da semana passada, refeito só com classes do Tailwind
- `Alert` com as variantes success, error e warning
- Escrevi as classes de cada variante por inteiro, dentro de objetos, e usei o `clsx` para juntar. Isso porque o Tailwind não reconhece classes montadas na hora, como `bg-${cor}-500`

## Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

Vantagens: o estilo fica dentro do próprio componente, então não preciso ficar trocando de arquivo nem inventar nome de classe. Também fica fácil mudar o visual com props, só escolhendo quais classes aplicar. O CSS final é pequeno, porque o Tailwind gera só o que foi usado, e os estilos de um componente não bagunçam os de outro.

Desvantagens: o JSX fica cheio de classes e pode ficar difícil de ler. Também é preciso decorar os nomes das classes, e as classes dinâmicas precisam ser escritas por inteiro. Por fim, mistura o estilo com a estrutura do componente e exige uma configuração inicial.
