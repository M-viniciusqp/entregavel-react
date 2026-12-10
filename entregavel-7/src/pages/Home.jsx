import { Link } from 'react-router-dom'
import Button from '../components/Button/Button'
import Card from '../components/Card/Card'

const areas = [
  { titulo: 'Sites', texto: 'Páginas e aplicações web com HTML, CSS, JavaScript e React.' },
  { titulo: 'Robótica', texto: 'Códigos em C++ e Python para controlar robôs, como o Herby.' },
]

function Home() {
  return (
    <>
      <section className="py-10 text-center">
        <h1 className="text-4xl font-bold">Marcus Vinicius</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Sou estudante e gosto de programar sites e robôs. Aqui estão algumas informações sobre mim
          e os projetos que venho fazendo.
        </p>
        <Link to="/projetos" className="mt-6 inline-block">
          <Button size="lg">Ver meus projetos</Button>
        </Link>
      </section>

      <section className="mt-4 grid gap-4 sm:grid-cols-2">
        {areas.map((area) => (
          <Card key={area.titulo} titulo={area.titulo}>
            <p className="text-gray-600 dark:text-gray-300">{area.texto}</p>
          </Card>
        ))}
      </section>
    </>
  )
}

export default Home
