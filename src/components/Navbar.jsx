import { NavLink } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        Language App
      </div>

      <div className="navbar-links">
        <NavLink to="/" className="nav-link">
          Home
        </NavLink>

        <NavLink to="/dashboard" className="nav-link">
          Dashboard
        </NavLink>

        <NavLink to="/languages" className="nav-link">
          Languages
        </NavLink>

        <NavLink to="/profile" className="nav-link">
          Profile
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
