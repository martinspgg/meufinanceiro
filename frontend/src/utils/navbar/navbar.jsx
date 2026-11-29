import { NavLink } from "react-router"
import "./navbar.css"

function NavBar() {
    return (
        <nav aria-label="Menu do Dashboard" className="navBar">
            <NavLink to="/dashboard" end className="navEst">Visão Geral</NavLink>
            <NavLink to="/dashboard/extrato" className="navEst">Extrato</NavLink>
            <NavLink to="/dashboard/conexoes" className="navEst">Conexões</NavLink>
            <NavLink to="/dashboard/patrimonio" className="navEst">Patrimônio</NavLink>
            <NavLink to="/dashboard/configuracoes" className="navEst">Configurações</NavLink>
        </nav>
    )
}

export default NavBar
