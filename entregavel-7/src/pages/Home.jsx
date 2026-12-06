import { Link } from 'react-router-dom'
import Button from '../components/Button/Button'
import Card from '../components/Card/Card'

const temas = [
  { termo: 'Robótica', texto: 'A ciência que estuda e constrói robôs.' },
  { termo: 'Arduino', texto: 'A placa que muita gente usa para começar em eletrônica.' },
  { termo: 'Drone', texto: 'Veículos aéreos controlados à distância ou de forma autônoma.' },
  { termo: 'Inteligência artificial', texto: 'O que faz os robôs "pensarem" e tomarem decisões.' },
]

function Home() {
  return (
    <>
      <section className="py-8 text-center">
        <h1 className="text-4xl font-bold">Bem-vindo ao RoboWiki</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Pesquise assuntos de robótica e tecnologia e leia um resumo de cada tema.
        </p>
        <Link to="/pesquisa" className="mt-6 inline-block">
          <Button size="lg">Começar a pesquisar</Button>
        </Link>
      </section>

      <section className="mt-6">
        <h2 className="mb-4 text-2xl font-semibold">Temas em destaque</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {temas.map((tema) => (
            <Link key={tema.termo} to={`/pesquisa?q=${encodeURIComponent(tema.termo)}`}>
              <Card titulo={tema.termo} className="h-full">
                <p className="text-gray-600 dark:text-gray-300">{tema.texto}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
