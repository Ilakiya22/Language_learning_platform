import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  const { user, setUser } = context;

  const logout = () => {
    localStorage.removeItem("token"); 
    setUser(null);                   
  };

  return {
    ...context,
    logout,
  };
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};
