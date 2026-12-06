import { Link } from 'react-router-dom'
import Button from '../components/Button/Button'

function NaoEncontrada() {
  return (
    <section className="py-8 text-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-300">Página não encontrada.</p>
      <Link to="/" className="mt-6 inline-block">
        <Button>Voltar para a Home</Button>
      </Link>
    </section>
  )
}

export default NaoEncontrada
