import { useState, useEffect } from 'react'
import { buscarRepositorios } from '../services/api'

// status: 'carregando' | 'sucesso' | 'erro'
export function useRepositorios() {
  const [tentativa, setTentativa] = useState(0)
  const [resultado, setResultado] = useState(null)

  useEffect(() => {
    // "cancelado" evita atualizar o estado depois que a página foi fechada
    let cancelado = false

    buscarRepositorios()
      .then((repositorios) => {
        if (!cancelado) setResultado({ tentativa, status: 'sucesso', repositorios })
      })
      .catch(() => {
        if (!cancelado) setResultado({ tentativa, status: 'erro', repositorios: [] })
      })

    return () => {
      cancelado = true
    }
  }, [tentativa])

  // enquanto não chega a resposta da tentativa atual, está carregando
  const chegou = resultado?.tentativa === tentativa

  return {
    status: chegou ? resultado.status : 'carregando',
    repositorios: chegou ? resultado.repositorios : [],
    tentarDeNovo: () => setTentativa((n) => n + 1),
  }
}
