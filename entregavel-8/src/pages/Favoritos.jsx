import { Link } from 'react-router-dom'
import { useFavoritos } from '../hooks/useFavoritos'
import Card from '../components/Card/Card'
import Button from '../components/Button/Button'
import Mensagem from '../components/Mensagem/Mensagem'

function Favoritos() {
  const { favoritos, remover } = useFavoritos()

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <h1 className="text-3xl font-bold">Favoritos</h1>

      {favoritos.length === 0 ? (
        <Mensagem
          titulo="Nenhum favorito ainda"
          texto="Pesquise um tema e clique em Favoritar para salvar aqui."
        />
      ) : (
        favoritos.map((fav) => (
          <Card key={fav.titulo} titulo={fav.titulo}>
            {fav.descricao && (
              <p className="text-sm text-gray-500 dark:text-gray-400">{fav.descricao}</p>
            )}
            <p className="mt-2 line-clamp-3 text-gray-700 dark:text-gray-300">{fav.resumo}</p>
            <div className="mt-4 flex gap-2">
              <Link to={`/pesquisa?q=${encodeURIComponent(fav.titulo)}`}>
                <Button size="sm">Abrir</Button>
              </Link>
              <Button size="sm" variant="outline" onClick={() => remover(fav.titulo)}>
                Remover
              </Button>
            </div>
          </Card>
        ))
      )}
    </section>
  )
}

export default Favoritos
