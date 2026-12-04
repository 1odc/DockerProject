
import { NavLink } from "react-router";

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">L</div>
                <span>LIBRARY<span className="logo-accent">.</span></span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">MENU</p>

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <span className="sidebar-icon">▦</span>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/collection"
                    className={({ isActive }) =>
                        `sidebar-link ${isActive ? "active" : ""}`
                    }
                >
                    <span className="sidebar-icon">▤</span>
                    My Collection
                </NavLink>
            </div>

            <div className="sidebar-bottom">
                <div className="sidebar-profile">
                    <div className="profile-avatar">L</div>

                    <div>
                        <p className="profile-name">My Library</p>
                        <p className="profile-description">Personal collection</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
