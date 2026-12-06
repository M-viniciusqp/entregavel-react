import { Link, useParams } from 'react-router-dom'
import { produtos } from '../data/produtos'
import { formatarPreco } from '../utils/formatarPreco'
import Button from '../components/Button/Button'

function Detalhes() {
  // useParams devolve os parâmetros da URL. Em /item/3, id vale "3" (sempre texto)
  const { id } = useParams()
  const produto = produtos.find((p) => p.id === Number(id))

  if (!produto) {
    return (
      <section className="py-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Produto não encontrado</h1>
        <p className="mt-2 text-gray-600">Não existe nenhum produto com o ID {id}.</p>
        <Link to="/produtos" className="mt-6 inline-block">
          <Button>Voltar para a listagem</Button>
        </Link>
      </section>
    )
  }

  return (
    <section>
      <Link to="/produtos" className="text-indigo-600 hover:underline">
        ← Voltar para a listagem
      </Link>

      <div className="mt-4 grid gap-6 overflow-hidden rounded-lg bg-white shadow md:grid-cols-2">
        <img src={produto.imagem} alt={produto.nome} className="h-full w-full object-cover" />

        <div className="p-6">
          <p className="text-sm text-gray-500">ID do produto na URL: {id}</p>
          <span className="mt-2 inline-block rounded-full bg-indigo-100 px-3 py-0.5 text-xs font-semibold text-indigo-700">
            {produto.categoria}
          </span>
          <h1 className="mt-2 text-3xl font-bold text-gray-800">{produto.nome}</h1>
          <p className="mt-2 text-2xl font-bold text-indigo-600">{formatarPreco(produto.preco)}</p>
          <p className="mt-4 text-gray-600">{produto.descricao}</p>
        </div>
      </div>
    </section>
  )
}

export default Detalhes
