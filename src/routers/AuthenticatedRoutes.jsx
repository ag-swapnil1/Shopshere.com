import { Navigate, Outlet } from "react-router"


export function AuthenticatedRoutes() {
    const isAuthenticated = true
    if (isAuthenticated) {
        return <Outlet />
    }
    
    return <Navigate to="auth" replace />
}

export function AuthenticatedLoginRoutes () {
    const isAuthenticated = false
    return(
        (isAuthenticated)?<Navigate to='/account'/>:<Outlet />
    )
}