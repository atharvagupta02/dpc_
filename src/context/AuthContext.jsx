import { createContext, useContext, useState } from "react";
import { DEMO_USERS } from "../data/mock.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

// FRONTEND-ONLY auth: checks demo accounts and keeps the session in localStorage.
// Later, login()/logout() are the only two functions we swap for Supabase calls.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("dpc_user")); } catch { return null; }
  });

  const login = async (email, password, role) => {
    const found = DEMO_USERS.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password && u.role === role
    );
    if (!found) throw new Error("Invalid email, password or role.");
    const { password: _pw, ...safe } = found;
    localStorage.setItem("dpc_user", JSON.stringify(safe));
    setUser(safe);
    return safe;
  };

  const logout = () => { localStorage.removeItem("dpc_user"); setUser(null); };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
