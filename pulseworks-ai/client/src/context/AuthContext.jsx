import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const C = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    api
      .get("/auth/me")
      .then((r) => setUser(r.data.user))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);
  const login = async (data) => {
    const r = await api.post("/auth/login", data);
    setUser(r.data.user);
    return r.data.user;
  };
  const signup = async (data) => {
    const r = await api.post("/auth/signup", data);
    setUser(r.data.user);
    return r.data.user;
  };
  const logout = async () => {
    try {
      await api.post("/auth/logout");
    } finally {
      setUser(null);
    }
  };
  return (
    <C.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </C.Provider>
  );
}
export const useAuth = () => useContext(C);
