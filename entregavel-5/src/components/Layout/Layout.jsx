import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'

// Layout padrão: NavBar e rodapé aparecem em todas as páginas.
// O <Outlet /> é o espaço onde entra a página da rota atual.
function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <NavBar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-10 pt-24">
        <Outlet />
      </main>

      <footer className="bg-gray-800 py-4 text-center text-sm text-gray-300">
        Entregável 5 - React Router
      </footer>
    </div>
  )
}

export default Layout
