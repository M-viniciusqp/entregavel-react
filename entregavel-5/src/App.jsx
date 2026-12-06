import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <Routes>
      {/* Rota pai: renderiza o Layout, e o <Outlet /> mostra a página filha */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="produtos" element={<Listagem />} />
        <Route path="item/:id" element={<Detalhes />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
