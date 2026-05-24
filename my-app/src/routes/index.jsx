import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import Home from "../pages/Home";
import Admin from "../pages/Admin";
import Register from "../pages/Register";
import Studentlist from "../pages/StudentList";
import StateManagement from "../pages/StateManagement";

export const router = createBrowserRouter([
    
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/state",
        element: <StateManagement />,
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
    {
        path: "/admin",
        element: <Admin />,
    },
    {
        path: "/studentlist",
        element: <Studentlist />,
    },   
    

]);
