import { BrowserRouter, Route, Routes } from "react-router"
import Auth from './pages/auth/auth.jsx'
import './App.css'
import Dashboard from './pages/dashboard/dashboard.jsx'
import Geral from "./pages/visaoGeral/geral.jsx"
import Extrato from "./pages/extrato/extrato.jsx"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route index element={<Geral />} />
          <Route path="extrato" element={<Extrato />} />
          <Route path="conexoes" element={<h1>Conexões</h1>} />
          <Route path="patrimonio" element={<h1>Patrimônio</h1>} />
          <Route path="configuracoes" element={<h1>Configuração</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
