import { createContext, useContext, useState } from "react";
import { DEMO_USERS } from "../data/mock.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const USERS_KEY = "dpc_users";
const SESSION_KEY = "dpc_user";

const readUsers = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return [...DEMO_USERS, ...saved.filter((u) => u.role === "parent")];
  } catch {
    return DEMO_USERS;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  });

  const login = async (email, password, role) => {
    const found = readUsers().find(
      (u) =>
        u.email === email.trim().toLowerCase() &&
        u.password === password &&
        u.role === role,
    );
    if (!found)
      throw new Error("Incorrect email or password. Please try again.");
    const { password: _pw, ...safe } = found;
    localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
    setUser(safe);
    return safe;
  };

  const signup = async ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = readUsers().some((u) => u.email === normalizedEmail);
    if (existing) throw new Error("An account with this email already exists.");
    const newUser = {
      name: name.trim(),
      email: normalizedEmail,
      password,
      role: "parent",
      title: "Pet Parent",
    };
    const saved = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    saved.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(saved));
    const { password: _pw, ...safe } = newUser;
    localStorage.setItem(SESSION_KEY, JSON.stringify(safe));
    setUser(safe);
    return safe;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
