import { Link } from 'react-router-dom'
import { produtos } from '../data/produtos'
import { formatarPreco } from '../utils/formatarPreco'

function Listagem() {
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold text-gray-800">Produtos</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {produtos.map((produto) => (
          <Link
            key={produto.id}
            to={`/item/${produto.id}`}
            className="overflow-hidden rounded-lg bg-white shadow transition-shadow hover:shadow-lg"
          >
            <img src={produto.imagem} alt={produto.nome} className="h-44 w-full object-cover" />
            <div className="p-4">
              <h2 className="font-semibold text-gray-800">{produto.nome}</h2>
              <p className="font-bold text-indigo-600">{formatarPreco(produto.preco)}</p>
              <p className="mt-2 text-sm text-indigo-600">Ver detalhes →</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Listagem
