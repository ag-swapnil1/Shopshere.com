
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/authContext";

export function AuthenticatedRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="page-intro"><h1><em>Checking your session...</em></h1></div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  return <Outlet />;
}

export function AuthenticatedLoginRoutes() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div className="page-intro"><h1><em>Checking your session...</em></h1></div>;
  }


  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  return <Outlet />;
}
