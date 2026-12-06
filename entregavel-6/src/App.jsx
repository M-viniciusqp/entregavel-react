import { useState, useEffect, useRef } from 'react'
import { buscarArtigo, NaoEncontradoError } from './services/wikipedia'
import FormularioBusca from './components/FormularioBusca/FormularioBusca'
import ArtigoCard from './components/ArtigoCard/ArtigoCard'
import Carregando from './components/Carregando/Carregando'
import Mensagem from './components/Mensagem/Mensagem'

const sugestoes = ['Robótica', 'Arduino', 'Drone', 'Inteligência artificial', 'Boston Dynamics']

function App() {
  const [artigo, setArtigo] = useState(null)
  // status: 'vazio' | 'carregando' | 'sucesso' | 'erro' | 'naoEncontrado'
  const [status, setStatus] = useState('carregando')
  const [ultimaBusca, setUltimaBusca] = useState('Robótica')
  // guarda o número da busca mais recente, para ignorar respostas antigas que chegam atrasadas
  const buscaAtual = useRef(0)

  async function buscar(termo) {
    const texto = termo.trim()
    const numero = ++buscaAtual.current

    setUltimaBusca(texto)
    setStatus('carregando')

    try {
      const dados = await buscarArtigo(texto)
      if (numero !== buscaAtual.current) return
      setArtigo(dados)
      setStatus('sucesso')
    } catch (erro) {
      if (numero !== buscaAtual.current) return
      setArtigo(null)
      setStatus(erro instanceof NaoEncontradoError ? 'naoEncontrado' : 'erro')
    }
  }

  // Ao abrir a página, carrega um tema inicial
  useEffect(() => {
    buscar('Robótica')
  }, [])

  function limpar() {
    buscaAtual.current++
    setArtigo(null)
    setStatus('vazio')
  }

  return (
    <>
      <header className="bg-indigo-600 py-6 text-center text-white">
        <h1 className="text-3xl font-bold">Buscador de Robótica</h1>
        <p className="mt-1 text-indigo-100">Artigos da Wikipédia sobre robôs e tecnologia</p>
      </header>

      <main className="mx-auto max-w-xl space-y-6 px-4 py-8">
        <FormularioBusca onBuscar={buscar} carregando={status === 'carregando'} />

        <div className="flex flex-wrap gap-2">
          {sugestoes.map((sugestao) => (
            <button
              key={sugestao}
              onClick={() => buscar(sugestao)}
              disabled={status === 'carregando'}
              className="rounded-full border border-indigo-300 bg-white px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50 disabled:opacity-50"
            >
              {sugestao}
            </button>
          ))}
        </div>

        {status === 'carregando' && <Carregando />}

        {status === 'sucesso' && <ArtigoCard artigo={artigo} />}

        {status === 'naoEncontrado' && (
          <Mensagem
            emoji="🔍"
            titulo="Nada encontrado"
            texto={`Não achamos nenhum artigo para "${ultimaBusca}". Confira a escrita e tente de novo.`}
            botao="Limpar"
            onClick={limpar}
            variante="secondary"
          />
        )}

        {status === 'erro' && (
          <Mensagem
            emoji="⚠️"
            titulo="Algo deu errado"
            texto="Não foi possível falar com a API. Verifique sua conexão e tente novamente."
            botao="Tentar de novo"
            onClick={() => buscar(ultimaBusca)}
            variante="danger"
          />
        )}

        {status === 'vazio' && (
          <Mensagem
            emoji="🤖"
            titulo="Busque um tema"
            texto="Digite um assunto de robótica acima, ou escolha uma das sugestões."
          />
        )}
      </main>

      <footer className="bg-gray-800 py-4 text-center text-sm text-gray-300">
        Entregável 6 - Consumo de API
      </footer>
    </>
  )
}

export default App
