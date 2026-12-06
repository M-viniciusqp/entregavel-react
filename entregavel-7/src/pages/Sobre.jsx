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

      <Card titulo="Situação atual">
        <p className="text-gray-600 dark:text-gray-300">
          Esta é a entrega parcial do projeto final: estrutura de pastas, rotas, componentes base,
          tema claro/escuro e a conexão com a API já funcionam. As próximas etapas ficam para a
          entrega final.
        </p>
      </Card>
    </section>
  )
}

export default Sobre
