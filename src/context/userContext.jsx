import { createContext } from "react";

export const userContext = createContext({
  isLogin: null,
  loading: true,
  setLogin: () => {},
  logout: async () => {},
});