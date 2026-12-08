import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Role, User } from "../types";

const users: Record<Role, User> = {
  user: { id: "u1", name: "سارا راد", role: "user" },
  admin: { id: "a1", name: "مدیر سیستم", role: "admin" },
};


type AuthContextType = {
  user: User;              
  role: Role;                
  setRole: (role: Role) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);


function getInitialRole(): Role {
  const saved = localStorage.getItem("library_role");
  return saved === "admin" ? "admin" : "user"; 
}


export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>(getInitialRole);


  const setRole = (newRole: Role) => {
    setRoleState(newRole);
    localStorage.setItem("library_role", newRole);
  };

  return (
    <AuthContext.Provider value={{ user: users[role], role, setRole }}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth باید داخل AuthProvider استفاده بشه");
  return ctx;
}