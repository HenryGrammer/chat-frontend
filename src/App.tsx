import React from "react"
import { Route, Routes } from "react-router"
import Chat from "./pages/Chat"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ProtectedRoute from "./utils/ProtectedRoute"

const App = () => {
    return (
        <React.Fragment>
            <Routes>
                <Route path="/" element={<Login />}/>
                <Route path="/register" element={<Register />}/>

                <Route element={<ProtectedRoute />}>
                    <Route path="/home" element={<Chat />} />
                </Route>
            </Routes>
        </React.Fragment>
    )
}

export default App
