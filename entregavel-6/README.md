# Entregável 6

Buscador de temas de robótica feito com React e Tailwind CSS. Os dados vêm da API pública da [Wikipédia](https://pt.wikipedia.org/api/rest_v1/), que não precisa de chave.

## O que fiz

- Funções assíncronas com `async/await` em `src/services/wikipedia.js`, chamadas dentro de um `useEffect` para carregar o tema "Robótica" quando a página abre
- Formulário de busca, com a chamada da API na função do submit. Também coloquei botões de sugestão (Arduino, Drone...)
- Quatro estados na tela: carregando (spinner), sucesso (card com imagem, descrição e resumo), erro (falha de conexão ou do servidor) e não encontrado
- Quando a busca não acha nada, aparece uma mensagem com o botão "Limpar" para resetar a busca

## Reflexão

**Por que o `useEffect` é o local ideal para chamadas de API?**

Chamar a API é um efeito colateral, ou seja, algo que acontece fora do React. Se a chamada ficasse direto no corpo do componente, ela rodaria a cada renderização e, como a resposta atualiza o estado, causaria um loop infinito. O `useEffect` com array de dependências controla quando a chamada acontece (por exemplo, só uma vez ao abrir o componente). Já quando a busca depende de um clique, o certo é chamar a API na função do evento.

**Como o `try/catch` e o `response.ok` nos ajudam a lidar com erros de rede e erros HTTP?**

O `fetch` só rejeita a Promise quando há falha de rede (sem internet, por exemplo), e isso é capturado pelo `try/catch`. Um erro HTTP como 404 ou 500 não gera exceção, porque a requisição "deu certo" do ponto de vista da rede. Por isso eu verifico o `response.ok` (ou o `response.status`) e lanço um erro com `throw`. Assim os dois tipos de problema caem no `catch` e posso mostrar a mensagem certa para o usuário.
