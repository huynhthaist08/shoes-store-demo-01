import MainLayout from "@/layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import { PUBLIC_PATH } from "./path";
import HomePage from "@/pages/HomePage/HomePage";
import Product from "@/pages/ProductPage/Product";
import About from "@/pages/HomePage/About";

const element = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,

        children: [
            {
                path: PUBLIC_PATH.HOME,
                element: <HomePage />,
            },
            {
                path: PUBLIC_PATH.PRODUCT,
                element: <Product />,
            },
            {
                path: PUBLIC_PATH.ABOUT,
                element: <About />,
            },
        ],
    },
]);

export default element;

// Kiến thức
// createBrowserRouter: hàm tạo router object
