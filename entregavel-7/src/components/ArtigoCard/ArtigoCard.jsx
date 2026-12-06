function ArtigoCard({ artigo }) {
  const imagem = artigo.thumbnail?.source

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
          <span className="mt-2 inline-block rounded-full bg-indigo-100 px-3 py-0.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200">
            {artigo.description}
          </span>
        )}

        <p className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">{artigo.extract}</p>

        <a
          href={artigo.content_urls.desktop.page}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block font-medium text-indigo-600 hover:underline dark:text-indigo-300"
        >
          Ler artigo completo na Wikipédia →
        </a>
      </div>
    </article>
  )
}

export default ArtigoCard
