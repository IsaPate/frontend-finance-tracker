import { useAuthStore } from "@/stores/authStore";
import type { Role } from "@/types/user";
import { Navigate, Outlet } from "react-router";

// Placeholder: lets every child route through for now.
// Later: try POST /auth/refresh on load, then render <Outlet /> for an ADMIN
// token or <Navigate to="/login" state={{ from: location }} replace /> otherwise.

type RequireAuth = {
  role: Role;
};
export function RequireAuth({ role }: RequireAuth) {
  const token = useAuthStore((s) => s.token);
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (role === "ADMIN") {
    return <Navigate to="/dashboard/admin" />;
  }
  if (role === "USER") {
    return <Navigate to="/dashboard/user" />;
  }
  return <Outlet />;
}
