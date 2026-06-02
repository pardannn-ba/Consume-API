import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import Profile from "../pages/Profile";
import Contact from "../pages/Contact";
import NotFound from "../pages/notFound";
import Delete from "../pages/Delete";

export default function Router() {
    const router = createBrowserRouter([
        {
            path: "*",
            element: <NotFound />
        },
        {
            path: "/",
            element: <Home />
        },
        {
            path: "/profile",
            element: <Profile />
        },
        {
            path: "/contact",
            element: <Contact />
        },
        {
            path: "/delete",
            element: <Delete />
        }
        
    ]);

    return <RouterProvider router={router} />;
}