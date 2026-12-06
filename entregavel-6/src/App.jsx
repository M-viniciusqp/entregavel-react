import { useState, useEffect, useRef } from 'react'
import { buscarPokemon, NaoEncontradoError } from './services/pokeapi'
import FormularioBusca from './components/FormularioBusca/FormularioBusca'
import PokemonCard from './components/PokemonCard/PokemonCard'
import Carregando from './components/Carregando/Carregando'
import Mensagem from './components/Mensagem/Mensagem'

function App() {
  const [pokemon, setPokemon] = useState(null)
  // status: 'vazio' | 'carregando' | 'sucesso' | 'erro' | 'naoEncontrado'
  const [status, setStatus] = useState('carregando')
  const [ultimaBusca, setUltimaBusca] = useState('pikachu')
  // guarda o número da busca mais recente, para ignorar respostas antigas que chegam atrasadas
  const buscaAtual = useRef(0)

  async function buscar(nome) {
    const termo = nome.trim().toLowerCase()
    const numero = ++buscaAtual.current

    setUltimaBusca(termo)
    setStatus('carregando')

    try {
      const dados = await buscarPokemon(termo)
      if (numero !== buscaAtual.current) return
      setPokemon(dados)
      setStatus('sucesso')
    } catch (erro) {
      if (numero !== buscaAtual.current) return
      setPokemon(null)
      setStatus(erro instanceof NaoEncontradoError ? 'naoEncontrado' : 'erro')
    }
  }

  // Ao abrir a página, carrega um Pokémon inicial
  useEffect(() => {
    buscar('pikachu')
  }, [])

  function limpar() {
    buscaAtual.current++
    setPokemon(null)
    setStatus('vazio')
  }

  return (
    <>
      <header className="bg-indigo-600 py-6 text-center text-white">
        <h1 className="text-3xl font-bold">Buscador de Pokémon</h1>
        <p className="mt-1 text-indigo-100">Dados da PokeAPI</p>
      </header>

      <main className="mx-auto max-w-xl space-y-6 px-4 py-8">
        <FormularioBusca onBuscar={buscar} carregando={status === 'carregando'} />

        {status === 'carregando' && <Carregando />}

        {status === 'sucesso' && <PokemonCard pokemon={pokemon} />}

        {status === 'naoEncontrado' && (
          <Mensagem
            emoji="🔍"
            titulo="Pokémon não encontrado"
            texto={`Não achamos nenhum Pokémon chamado "${ultimaBusca}". Confira o nome e tente de novo.`}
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
            emoji="👋"
            titulo="Busque um Pokémon"
            texto="Digite o nome ou o número de um Pokémon acima."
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
