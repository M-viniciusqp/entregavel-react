import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext(null)

// Lê o tema salvo. Se não houver, usa a preferência do sistema.
function temaInicial() {
  try {
    const salvo = localStorage.getItem('tema')
    if (salvo === 'light' || salvo === 'dark') return salvo
  } catch {
    // localStorage pode estar bloqueado; segue para o padrão
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  // sempre que o tema muda: troca a classe no <html> e salva a preferência
  useEffect(() => {
    document.documentElement.classList.toggle('dark', tema === 'dark')
    try {
      localStorage.setItem('tema', tema)
    } catch {
      // sem localStorage o tema só vale até recarregar
    }
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'dark' ? 'light' : 'dark'))
  }

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>
}
