import "./Header.css";
import { useAuth } from "../auth/useAuth";

const Header = () => {
  const { logout } = useAuth();

  return (
    <header className="header">
      <h2>Language App</h2>
      <button onClick={logout} className="logout-btn">
        Logout
      </button>
    </header>
  );
};

export default Header;
