import { useState, useEffect } from 'react'
import { buscarArtigo, NaoEncontradoError } from '../services/api'

// status: 'vazio' | 'carregando' | 'sucesso' | 'erro' | 'naoEncontrado'
export function useBuscaArtigo(termo) {
  const [resultado, setResultado] = useState({ chave: null, status: null, artigo: null })
  const [tentativa, setTentativa] = useState(0)

  // identifica a busca atual (termo + número da tentativa)
  const chave = `${tentativa}|${termo}`

  useEffect(() => {
    if (!termo) return

    // "cancelado" evita usar uma resposta antiga se o termo mudar no meio da busca
    let cancelado = false

    buscarArtigo(termo)
      .then((artigo) => {
        if (!cancelado) setResultado({ chave, status: 'sucesso', artigo })
      })
      .catch((erro) => {
        if (cancelado) return
        const status = erro instanceof NaoEncontradoError ? 'naoEncontrado' : 'erro'
        setResultado({ chave, status, artigo: null })
      })

    return () => {
      cancelado = true
    }
  }, [termo, chave])

  // se ainda não existe resultado para a busca atual, ela está carregando
  let status = resultado.status
  if (!termo) status = 'vazio'
  else if (resultado.chave !== chave) status = 'carregando'

  return {
    status,
    artigo: status === 'sucesso' ? resultado.artigo : null,
    tentarDeNovo: () => setTentativa((n) => n + 1),
  }
}
