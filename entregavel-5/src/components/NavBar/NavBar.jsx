import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import clsx from 'clsx'

const links = [
  { to: '/', texto: 'Home' },
  { to: '/produtos', texto: 'Listagem' },
]

function NavBar() {
  const [aberto, setAberto] = useState(false)

  // NavLink entrega "isActive" para sabermos se este link é a rota atual
  function classeLink({ isActive }) {
    return clsx(
      'rounded-md px-3 py-2 font-medium transition-colors',
      isActive ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-500',
    )
  }

  return (
    <nav className="fixed left-0 right-0 top-0 z-10 bg-indigo-600 shadow">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-white">
          Loja de Periféricos
        </Link>

        {/* botão que só aparece em telas pequenas */}
        <button
          className="rounded-md px-3 py-1 text-2xl text-white md:hidden"
          onClick={() => setAberto(!aberto)}
          aria-label="Abrir menu"
        >
          {aberto ? '✕' : '☰'}
        </button>

        {/* em telas médias para cima o menu fica sempre visível */}
        <ul
          className={clsx(
            'absolute left-0 right-0 top-full flex-col gap-1 bg-indigo-600 p-4 md:static md:flex md:flex-row md:bg-transparent md:p-0',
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
