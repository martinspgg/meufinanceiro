import { BrowserRouter, Route, Routes } from "react-router"
import Auth from './pages/auth/auth.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/dashboard" element={<h1>Meu Financeiro</h1>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
