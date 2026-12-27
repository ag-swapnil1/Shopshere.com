
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/authContext";

export function AuthenticatedRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Checking your session...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

export function AuthenticatedLoginRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Checking your session...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
}
