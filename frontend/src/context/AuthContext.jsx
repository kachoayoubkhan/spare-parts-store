import { useEffect, useState } from "react";

import { apiRequest } from "../api/api";
import { AuthContext } from "./auth-context";

const AUTH_STORAGE_KEY = "maqpoon-auth";

function loadStoredAuth() {
  if (typeof window === "undefined") {
    return { token: null, role: null, user: null };
  }

  try {
    const rawAuth = localStorage.getItem(AUTH_STORAGE_KEY);
    if (rawAuth) {
      const parsed = JSON.parse(rawAuth);
      return {
        token: parsed?.token || null,
        role: parsed?.role || null,
        user: parsed?.user || null,
      };
    }
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
    user: null,
  };
}

export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(loadStoredAuth);
  const [profileLoading, setProfileLoading] = useState(
    Boolean(authState.token && authState.role)
  );

  const { token, role, user } = authState;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    if (!token || !role) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      return;
    }

    localStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({ token, role, user })
    );
  }, [role, token, user]);

  const login = (nextToken, nextRole) => {
    setAuthState({ token: nextToken, role: nextRole, user: null });
    setProfileLoading(true);
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setAuthState({ token: null, role: null, user: null });
    setProfileLoading(false);
  };

  useEffect(() => {
    let ignore = false;

    if (!token || !role) {
      return undefined;
    }

    const profileEndpoint = role === "staff" ? "/staff/me" : "/auth/me";

    apiRequest(profileEndpoint, "GET", null, token)
      .then((profile) => {
        if (!ignore) {
          setAuthState((previous) => ({ ...previous, user: profile }));
        }
      })
      .catch(() => {
        if (!ignore) {
          localStorage.removeItem(AUTH_STORAGE_KEY);
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          setAuthState({ token: null, role: null, user: null });
        }
      })
      .finally(() => {
        if (!ignore) {
          setProfileLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [role, token]);

  return (
    <AuthContext.Provider
      value={{
        token,
        role,
        user,
        authLoading: profileLoading,
        isAuthenticated: Boolean(token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
