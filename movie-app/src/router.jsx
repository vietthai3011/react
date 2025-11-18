import HomePage from "./pages/HomePage";
import MovieDetail from "./pages/MovieDetail";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        element: <HomePage />,
    },
    { path: "/movie/:id", element: <MovieDetail /> },
]);

export default router;
