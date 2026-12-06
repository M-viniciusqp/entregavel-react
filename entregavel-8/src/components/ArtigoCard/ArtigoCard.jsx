import { useFavoritos } from '../../hooks/useFavoritos'
import Button from '../Button/Button'

function ArtigoCard({ artigo }) {
  const imagem = artigo.thumbnail?.source
  const { ehFavorito, alternarFavorito } = useFavoritos()
  const favorito = ehFavorito(artigo.title)

  return (
    <article className="overflow-hidden rounded-xl bg-white shadow-lg dark:bg-gray-800">
      {imagem && (
        <div className="bg-indigo-50 p-4 text-center dark:bg-gray-700">
          <img src={imagem} alt={artigo.title} className="mx-auto max-h-64 object-contain" />
        </div>
      )}

      <div className="p-6">
        <h2 className="text-3xl font-bold">{artigo.title}</h2>
        {artigo.description && (
          <p className="mt-1 text-gray-500 dark:text-gray-400">{artigo.description}</p>
        )}

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{artigo.extract}</p>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button
            variant={favorito ? 'secondary' : 'primary'}
            size="sm"
            onClick={() => alternarFavorito(artigo)}
          >
            {favorito ? 'Remover dos favoritos' : 'Favoritar'}
          </Button>

          <a
            href={artigo.content_urls.desktop.page}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-indigo-600 hover:underline dark:text-indigo-300"
          >
            Ler artigo completo na Wikipédia →
          </a>
        </div>
      </div>
    </article>
  )
}

export default ArtigoCard
