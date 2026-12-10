import { useRepositorios } from '../hooks/useRepositorios'
import Card from '../components/Card/Card'
import Carregando from '../components/Carregando/Carregando'
import Mensagem from '../components/Mensagem/Mensagem'

const classeLink = 'font-medium text-indigo-600 hover:underline dark:text-indigo-300'

function Projetos() {
  const { status, repositorios, tentarDeNovo } = useRepositorios()

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Projetos</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-300">
          Meus repositórios públicos, direto do GitHub.
        </p>
      </div>

      {status === 'carregando' && <Carregando />}

      {status === 'erro' && (
        <Mensagem
          titulo="Algo deu errado"
          texto="Não foi possível carregar os projetos do GitHub. Tente novamente daqui a pouco."
          botao="Tentar de novo"
          onClick={tentarDeNovo}
          variante="danger"
        />
      )}

      {status === 'sucesso' && repositorios.length === 0 && (
        <Mensagem titulo="Nada por aqui" texto="Ainda não há projetos públicos." />
      )}

      {status === 'sucesso' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {repositorios.map((repo) => (
            <Card key={repo.id} className="flex flex-col">
              <h2 className="break-words text-lg font-semibold">{repo.name}</h2>
              {repo.description && (
                <p className="mt-1 text-gray-600 dark:text-gray-300">{repo.description}</p>
              )}
              {repo.language && (
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{repo.language}</p>
              )}

              <div className="mt-auto flex gap-4 pt-4">
                <a href={repo.html_url} target="_blank" rel="noreferrer" className={classeLink}>
                  Código
                </a>
                {repo.homepage && (
                  <a href={repo.homepage} target="_blank" rel="noreferrer" className={classeLink}>
                    Ver site
                  </a>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}

export default Projetos
