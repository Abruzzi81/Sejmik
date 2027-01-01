import { Landmark } from "lucide-react";
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Landmark size={42} />
                <h2>SEJMIK</h2>
                <p>Interaktywna sala sejmowa</p>
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" className="nav-link">
                    <Landmark size={20} />
                    <span>Sejm</span>
                </NavLink>
            </nav>
        </aside>
    );
}

export default Sidebar;