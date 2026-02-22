import React from "react"
import { Route, Routes } from "react-router"
import Chat from "./pages/Chat"
import Login from "./pages/Login"
import Register from "./pages/Register"
import ProtectedRoute from "./components/ProtectedRoute"

const App = () => {
    return (
        <React.Fragment>
            <Routes>
                <Route path="/" element={<Login />}/>
                <Route path="/register" element={<Register />}/>

                <Route path="/home" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
            </Routes>
        </React.Fragment>
    )
}

export default App
