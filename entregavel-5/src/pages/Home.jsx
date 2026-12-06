import { Link } from 'react-router-dom'
import Button from '../components/Button/Button'

function Home() {
  return (
    <section className="py-8 text-center">
      <h1 className="text-4xl font-bold text-gray-800">Bem-vindo à Loja de Periféricos</h1>
      <p className="mx-auto mt-4 max-w-xl text-lg text-gray-600">
        Teclados, mouses, headsets e muito mais. Navegue entre as páginas sem que o navegador
        precise recarregar: isso é uma SPA feita com React Router.
      </p>
      <Link to="/produtos" className="mt-6 inline-block">
        <Button size="lg">Ver produtos</Button>
      </Link>
    </section>
  )
}

export default Home
