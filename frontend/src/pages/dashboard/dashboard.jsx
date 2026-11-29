import "./dashboard.css"
import NavBar from "../../utils/navbar/navbar.jsx"
import { Outlet } from "react-router"

function Dashboard(){
    return(
        <div className="dashboardLayout">
            <NavBar />

            <main className="dashboardContent">
                <Outlet />
            </main>
        </div>
    )
}

export default Dashboard