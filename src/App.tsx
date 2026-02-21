import React from "react"
import { Route, Routes } from "react-router"
import Chat from "./pages/Chat"
import Login from "./pages/Login"
import Register from "./pages/Register"

const App = () => {
    return (
        <React.Fragment>
            <Routes>
                <Route path="/" element={<Login />}/>
                <Route path="/register" element={<Register />}/>

                <Route>
                    <Route path="/chat" element={<Chat />} />
                </Route>
            </Routes>
        </React.Fragment>
    )
}

export default App
