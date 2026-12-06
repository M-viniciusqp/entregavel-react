import { Outlet } from 'react-router-dom'
import NavBar from '../NavBar/NavBar'
import Footer from '../Footer/Footer'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-10 pt-24">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default Layout
