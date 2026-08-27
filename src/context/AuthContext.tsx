import { createContext, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";

export type User = {
  name: string;
  email: string;
  role: "ADMIN" | "CLIENT";
};

type AuthContextValue = {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string, name?: string) => Promise<User>;
  register: (data: { name: string; email: string; password: string }) => Promise<User>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const storageKey = "cvfafirus-user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) as User : null;
  });

  const persist = (nextUser: User) => {
    localStorage.setItem(storageKey, JSON.stringify(nextUser));
    setUser(nextUser);
  };

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isLoggedIn: Boolean(user),
    login: async (email, _password, name) => {
      const nextUser = { name: name || "Admin CV Fafirus", email, role: "ADMIN" as const };
      persist(nextUser);
      return nextUser;
    },
    register: async (data) => {
      const nextUser = { name: data.name, email: data.email, role: "ADMIN" as const };
      persist(nextUser);
      return nextUser;
    },
    logout: () => {
      localStorage.removeItem(storageKey);
      setUser(null);
    },
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
}
