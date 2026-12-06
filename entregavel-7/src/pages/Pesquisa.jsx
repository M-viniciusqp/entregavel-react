import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useBuscaArtigo } from '../hooks/useBuscaArtigo'
import Input from '../components/Input/Input'
import Button from '../components/Button/Button'
import ArtigoCard from '../components/ArtigoCard/ArtigoCard'
import Carregando from '../components/Carregando/Carregando'
import Mensagem from '../components/Mensagem/Mensagem'

function Pesquisa() {
  // o termo buscado fica na URL (/pesquisa?q=arduino), então dá para compartilhar o link
  const [params, setParams] = useSearchParams()
  const termo = params.get('q') ?? ''
  const [texto, setTexto] = useState(termo)

  const { status, artigo, tentarDeNovo } = useBuscaArtigo(termo)

  function enviar(e) {
    e.preventDefault()
    if (texto.trim() === '') return
    setParams({ q: texto.trim() })
  }

  function limpar() {
    setTexto('')
    setParams({})
  }

  return (
    <section className="mx-auto max-w-xl space-y-6">
      <h1 className="text-3xl font-bold">Pesquisa</h1>

      <form onSubmit={enviar} className="flex gap-2">
        <div className="flex-1">
          <Input
            id="busca"
            placeholder="Ex: Arduino, drone, Boston Dynamics"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            aria-label="Buscar tema de robótica"
          />
        </div>
        <Button type="submit" disabled={status === 'carregando' || texto.trim() === ''}>
          Buscar
        </Button>
      </form>

      {status === 'carregando' && <Carregando />}

      {status === 'sucesso' && <ArtigoCard artigo={artigo} />}

      {status === 'naoEncontrado' && (
        <Mensagem
          emoji="🔍"
          titulo="Nada encontrado"
          texto={`Não achamos nenhum artigo para "${termo}". Confira a escrita e tente de novo.`}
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
          onClick={tentarDeNovo}
          variante="danger"
        />
      )}

      {status === 'vazio' && (
        <Mensagem
          emoji="🤖"
          titulo="Busque um tema"
          texto="Digite um assunto de robótica acima para ver o resumo."
        />
      )}
    </section>
  )
}

export default Pesquisa
