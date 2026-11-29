import { createContext, useEffect, useState } from "react";
import { getSession, logoutUser } from "../services/auth";

export const userContext = createContext({
  isLogin: null,
  loading: true,
  setLogin: () => {},
  logout: async () => {},
});

export function UserContextProvider({ children }) {
  const [isLogin, setLogin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSession().then((session) => {
      setLogin(session);
      setLoading(false);
    });
  }, []);

  const logout = async () => {
    await logoutUser();
    setLogin(null);
  };

  return (
    <userContext.Provider value={{ isLogin, loading, setLogin, logout }}>
      {children}
    </userContext.Provider>
  );
}
