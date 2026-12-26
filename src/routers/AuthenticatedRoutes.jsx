import { Navigate, Outlet } from "react-router"
import { useAuth } from "../context/authContext"


export function AuthenticatedRoutes() {

    const {user} = useAuth()
    if (user) {
        return <Outlet />
    }
    
    return <Navigate to="auth" replace />
}

export function AuthenticatedLoginRoutes () {
    const {user} = useAuth()

    return(
        (user)?<Navigate to='/account'/>:<Outlet />
    )
}