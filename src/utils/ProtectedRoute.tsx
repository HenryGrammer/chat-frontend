import api from "@/services/api"
import { useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router"

const ProtectedRoute = () => {
    const [auth, setAuth] = useState<boolean | null>(true)

    useEffect(() => {
        const checkAuth = async () => {
            try {
                await api.get("/home")
                
                setAuth(true)
            } catch (error) {
                setAuth(false)
            }
            
        }

        checkAuth()
    }, [])

    return(auth ? <Outlet /> : <Navigate to="/" />)
}

export default ProtectedRoute