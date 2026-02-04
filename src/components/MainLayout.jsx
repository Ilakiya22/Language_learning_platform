import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import "./MainLayout.css";

const MainLayout = () => {
  const { logout } = useAuth();  
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();                   
    navigate("/login", { replace: true });
  };

  return (
    <div className="layout">
      
      
      <header className="topbar">
        <div className="logo">Language App</div>

        <nav className="nav-links">
          <NavLink to="/home" className="nav-item">
            Home
          </NavLink>
          <NavLink to="/dashboard" className="nav-item">
            Dashboard
          </NavLink>
          <NavLink to="/languages" className="nav-item">
            Languages
          </NavLink>
          <NavLink to="/profile" className="nav-item">
            Profile
          </NavLink>
        </nav>

       
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </header>
      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
