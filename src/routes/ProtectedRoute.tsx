import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types";

export default function ProtectedRoute({ role }: { role: Role }) {
  const { role: currentRole } = useAuth();

  if (currentRole !== role) return <Navigate to="/" replace />;

  return <Outlet />;
}
