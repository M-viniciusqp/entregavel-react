import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import clsx from 'clsx'
import { useTheme } from '../../hooks/useTheme'

const links = [
  { to: '/', texto: 'Home' },
  { to: '/pesquisa', texto: 'Pesquisa' },
  { to: '/favoritos', texto: 'Favoritos' },
  { to: '/sobre', texto: 'Sobre' },
]

function NavBar() {
  const [aberto, setAberto] = useState(false)
  const { tema, alternarTema } = useTheme()

  function classeLink({ isActive }) {
    return clsx(
      'block rounded-md px-3 py-2 font-medium transition-colors',
      isActive ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-500',
    )
  }

  return (
    <nav className="fixed left-0 right-0 top-0 z-10 bg-indigo-600 shadow dark:bg-indigo-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-white">
          RoboWiki
        </Link>

        <div className="order-last ml-auto flex items-center gap-2 md:ml-0">
          <button
            onClick={alternarTema}
            className="rounded-md border border-indigo-300 px-3 py-1 text-sm text-indigo-100 hover:bg-indigo-500"
            aria-label="Alternar tema claro/escuro"
          >
            {tema === 'dark' ? 'Tema claro' : 'Tema escuro'}
          </button>

          <button
            className="rounded-md px-3 py-1 text-sm font-medium text-white hover:bg-indigo-500 md:hidden"
            onClick={() => setAberto(!aberto)}
            aria-label="Abrir menu"
          >
            {aberto ? 'Fechar' : 'Menu'}
          </button>
        </div>

        <ul
          className={clsx(
            'absolute left-0 right-0 top-full flex-col gap-1 bg-indigo-600 p-4 dark:bg-indigo-900 md:static md:ml-8 md:mr-auto md:flex md:flex-row md:bg-transparent md:p-0 md:dark:bg-transparent',
            aberto ? 'flex' : 'hidden',
          )}
        >
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={classeLink}
                onClick={() => setAberto(false)}
              >
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export default NavBar
