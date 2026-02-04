import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/profile">Profile</NavLink>
      <NavLink to="/lessons">Lessons</NavLink>
      <NavLink to="/progress">Progress</NavLink>
    </aside>
  );
};

export default Sidebar;
