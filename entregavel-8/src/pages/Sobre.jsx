import Card from '../components/Card/Card'

function Sobre() {
  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Sobre o projeto</h1>

      <Card titulo="O que é o RoboWiki">
        <p className="text-gray-600 dark:text-gray-300">
          Um site para pesquisar temas de robótica e ler um resumo de cada um. Os dados vêm da API
          pública da Wikipédia.
        </p>
      </Card>

      <Card titulo="O que dá para fazer">
        <ul className="list-disc space-y-1 pl-5 text-gray-600 dark:text-gray-300">
          <li>Pesquisar temas e ler o resumo do artigo</li>
          <li>Favoritar artigos (ficam salvos no navegador)</li>
          <li>Alternar entre tema claro e escuro</li>
        </ul>
      </Card>

      <Card titulo="Sobre este trabalho">
        <p className="text-gray-600 dark:text-gray-300">
          Projeto final do curso de Desenvolvimento de Interfaces Dinâmicas e Reativas, feito com
          React, React Router e Tailwind CSS.
        </p>
      </Card>
    </section>
  )
}

export default Sobre
