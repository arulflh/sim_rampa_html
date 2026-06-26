import { createContext, useContext, useState } from "react";
import * as store from "../services/store.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("sim_rampa_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    const u = store.login(email, password);
    localStorage.setItem("sim_rampa_user", JSON.stringify(u));
    setUser(u);
    return u;
  };

  const logout = () => {
    localStorage.removeItem("sim_rampa_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
