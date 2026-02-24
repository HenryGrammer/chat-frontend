import React, { useContext, useState, type ReactNode } from "react"

type Props = {
    children: ReactNode
}

const AuthContext = React.createContext()

export const useAuth = () => {
    return useContext(AuthContext)
}

export const AuthProvider = (props: Props) => {
    const [authUser, setAuthUser] = useState<null>(null)
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false)

    const value = {
        authUser,
        setAuthUser,
        isLoggedIn,
        setIsLoggedIn
    }

    return(
        <AuthContext.Provider value={value}>{props.children}</AuthContext.Provider>
    )
}

