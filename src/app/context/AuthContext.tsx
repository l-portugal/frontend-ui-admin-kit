import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const AUTH_STORAGE_KEY = "auth_token";
const AUTH_USER_KEY = "auth_user";
const AUTH_USE_LOCAL = "auth_use_local"; // "1" = localStorage, "0" = sessionStorage

export type AuthUser = {
  username: string;
  nombre: string;
  apellido: string;
  email: string;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string, rememberMe: boolean) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<Pick<AuthUser, "nombre" | "apellido" | "email">>) => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function getStoredToken(): string | null {
  try {
    const useLocal = sessionStorage.getItem(AUTH_USE_LOCAL);
    if (useLocal === "1") {
      return localStorage.getItem(AUTH_STORAGE_KEY);
    }
    return sessionStorage.getItem(AUTH_STORAGE_KEY);
  } catch {
    return null;
  }
}

const DEFAULT_PROFILE = {
  nombre: "Lucas",
  apellido: "Portugal",
  email: "admin@example.com",
} as const;

function getStoredUser(): AuthUser | null {
  try {
    const useLocal = sessionStorage.getItem(AUTH_USE_LOCAL);
    const raw =
      useLocal === "1"
        ? localStorage.getItem(AUTH_USER_KEY)
        : sessionStorage.getItem(AUTH_USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed?.username || typeof parsed.username !== "string") return null;
    return {
      username: parsed.username,
      nombre: typeof parsed.nombre === "string" ? parsed.nombre : DEFAULT_PROFILE.nombre,
      apellido: typeof parsed.apellido === "string" ? parsed.apellido : DEFAULT_PROFILE.apellido,
      email: typeof parsed.email === "string" ? parsed.email : DEFAULT_PROFILE.email,
    };
  } catch {
    return null;
  }
}

/** Mock: acepta solo admin/admin */
function mockLogin(username: string, password: string): boolean {
  return username === "admin" && password === "admin";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadSession = useCallback(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();
    if (token && storedUser) {
      setUser(storedUser);
    } else {
      setUser(null);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    loadSession();
  }, [loadSession]);

  const login = useCallback(
    async (username: string, password: string, rememberMe: boolean): Promise<boolean> => {
      if (!mockLogin(username, password)) return false;

      const token = `mock_${Date.now()}_${username}`;
      const userData: AuthUser = {
        username,
        nombre: "Lucas",
        apellido: "Portugal",
        email: "admin@example.com",
      };

      if (rememberMe) {
        sessionStorage.setItem(AUTH_USE_LOCAL, "1");
        localStorage.setItem(AUTH_STORAGE_KEY, token);
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
      } else {
        sessionStorage.setItem(AUTH_USE_LOCAL, "0");
        sessionStorage.setItem(AUTH_STORAGE_KEY, token);
        sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(userData));
      }
      setUser(userData);
      return true;
    },
    [],
  );

  const logout = useCallback(() => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_USER_KEY);
    sessionStorage.removeItem(AUTH_USE_LOCAL);
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setUser(null);
  }, []);

  const updateProfile = useCallback(
    (data: Partial<Pick<AuthUser, "nombre" | "apellido" | "email">>) => {
      if (!user) return;
      const nextUser: AuthUser = { ...user, ...data };
      setUser(nextUser);
      const useLocal = sessionStorage.getItem(AUTH_USE_LOCAL);
      if (useLocal === "1") {
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser));
      } else {
        sessionStorage.setItem(AUTH_USER_KEY, JSON.stringify(nextUser));
      }
    },
    [user],
  );

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}

/** Para loaders: indica si hay token guardado (localStorage o sessionStorage). */
export function hasStoredAuth(): boolean {
  if (typeof window === "undefined") return false;
  const useLocal = sessionStorage.getItem(AUTH_USE_LOCAL);
  if (useLocal === "1") return !!localStorage.getItem(AUTH_STORAGE_KEY);
  if (useLocal === "0") return !!sessionStorage.getItem(AUTH_STORAGE_KEY);
  return !!localStorage.getItem(AUTH_STORAGE_KEY) || !!sessionStorage.getItem(AUTH_STORAGE_KEY);
}
