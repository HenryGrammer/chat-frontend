import api from "@/services/api"
import { useEffect, useState, type ReactNode } from "react"
import { Navigate } from "react-router"

type Props = {
    children: ReactNode
}

const ProtectedRoute = ({children}: Props) => {
    const [auth, setAuth] = useState<boolean | null>(null)

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await api.get("/home")
                
                setAuth(true)
            } catch (error) {
                setAuth(false)
            }
            
        }

        checkAuth()
    }, [])

    if (auth) {
        return children
    } else {
        return <Navigate to="/"/>
    }
}

export default ProtectedRoute