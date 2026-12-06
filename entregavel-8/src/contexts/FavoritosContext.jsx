import { useState, useEffect } from 'react'
import { FavoritosContext } from './favoritosContext'

function lerFavoritos() {
  try {
    const salvo = JSON.parse(localStorage.getItem('favoritos'))
    return Array.isArray(salvo) ? salvo : []
  } catch {
    return []
  }
}

export function FavoritosProvider({ children }) {
  // cada favorito guarda só o necessário: { titulo, descricao, resumo }
  const [favoritos, setFavoritos] = useState(lerFavoritos)

  useEffect(() => {
    try {
      localStorage.setItem('favoritos', JSON.stringify(favoritos))
    } catch {
      // sem localStorage os favoritos só valem até recarregar
    }
  }, [favoritos])

  function ehFavorito(titulo) {
    return favoritos.some((f) => f.titulo === titulo)
  }

  function alternarFavorito(artigo) {
    if (ehFavorito(artigo.title)) {
      setFavoritos(favoritos.filter((f) => f.titulo !== artigo.title))
    } else {
      setFavoritos([
        ...favoritos,
        { titulo: artigo.title, descricao: artigo.description ?? '', resumo: artigo.extract },
      ])
    }
  }

  function remover(titulo) {
    setFavoritos(favoritos.filter((f) => f.titulo !== titulo))
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, ehFavorito, alternarFavorito, remover }}>
      {children}
    </FavoritosContext.Provider>
  )
}
