# Entregável 4

Gerenciador de tarefas feito com React e Tailwind CSS, para praticar lifting state up e `useEffect`.

## O que fiz

- O estado das tarefas fica no componente pai (`App`), porque o `Formulario` e a `Lista` precisam dele
- O `Formulario` recebe a função `onAdicionar` por props e só guarda o texto que está sendo digitado. Se o campo estiver vazio, mostra um erro
- A `Lista` recebe o array de tarefas e as funções de marcar e remover por props
- Um `useEffect` no `App` atualiza o título da aba do navegador com o número de tarefas pendentes (ex: "3 tarefas pendentes")
- O `Cronometro` usa um `useEffect` com `setInterval` para contar o tempo em que a página está aberta, e limpa o timer no `return` do efeito

## Reflexão

**O que acontece se omitirmos o array de dependências do `useEffect`?**

O efeito passa a rodar depois de toda renderização. Se ele mudar um estado, isso causa outra renderização e o efeito roda de novo, o que gera um loop infinito. Com o array vazio (`[]`) ele roda só uma vez, e com valores no array (`[pendentes]`) roda apenas quando esses valores mudam.

**Como funciona o fluxo de dados no lifting state up?**

O estado fica no componente pai, porque dois filhos precisam dele. Os dados descem do pai para os filhos por props (a `Lista` recebe `tarefas`), e os eventos sobem dos filhos para o pai por funções (o `Formulario` chama `onAdicionar`). O pai atualiza o estado e o React renderiza todos os filhos de novo com os dados atualizados.
