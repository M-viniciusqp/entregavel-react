import { useContext } from 'react'
import { FavoritosContext } from '../contexts/favoritosContext'

export function useFavoritos() {
  const contexto = useContext(FavoritosContext)
  if (!contexto) throw new Error('useFavoritos precisa estar dentro de um FavoritosProvider')
  return contexto
}
