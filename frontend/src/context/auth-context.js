import { createContext } from "react";

export const AuthContext = createContext({
  token: null,
  role: null,
  user: null,
  authLoading: false,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
});
