import { useState, useEffect } from 'react'
import { buscarArtigo, NaoEncontradoError } from '../services/api'

// status: 'vazio' | 'carregando' | 'sucesso' | 'erro' | 'naoEncontrado'
export function useBuscaArtigo(termo) {
  const [estado, setEstado] = useState({ status: 'vazio', artigo: null })
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    if (!termo) {
      setEstado({ status: 'vazio', artigo: null })
      return
    }

    // "cancelado" evita atualizar o estado com uma resposta antiga
    let cancelado = false
    setEstado({ status: 'carregando', artigo: null })

    buscarArtigo(termo)
      .then((artigo) => {
        if (!cancelado) setEstado({ status: 'sucesso', artigo })
      })
      .catch((erro) => {
        if (cancelado) return
        const status = erro instanceof NaoEncontradoError ? 'naoEncontrado' : 'erro'
        setEstado({ status, artigo: null })
      })

    return () => {
      cancelado = true
    }
  }, [termo, tentativa])

  return { ...estado, tentarDeNovo: () => setTentativa((n) => n + 1) }
}
