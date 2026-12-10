import Card from '../components/Card/Card'
import { PERFIL_GITHUB } from '../services/api'

const tecnologias = ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Python', 'C++']

function Sobre() {
  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Sobre mim</h1>

      <Card titulo="Quem sou">
        <p className="text-gray-600 dark:text-gray-300">
          Meu nome é Marcus Vinicius. Estou estudando desenvolvimento de interfaces com React e
          também gosto de robótica.
        </p>
      </Card>

      <Card titulo="Tecnologias que uso">
        <ul className="flex flex-wrap gap-2">
          {tecnologias.map((nome) => (
            <li
              key={nome}
              className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800 dark:bg-gray-700 dark:text-indigo-200"
            >
              {nome}
            </li>
          ))}
        </ul>
      </Card>

      <Card titulo="Contato">
        <a
          href={PERFIL_GITHUB}
          target="_blank"
          rel="noreferrer"
          className="font-medium text-indigo-600 hover:underline dark:text-indigo-300"
        >
          github.com/M-viniciusqp
        </a>
      </Card>
    </section>
  )
}

export default Sobre
