import MainLayout from "@/layout/MainLayout";
import { createBrowserRouter } from "react-router-dom";
import { PUBLIC_PATH } from "./path";
import HomePage from "@/pages/HomePage/HomePage";
import Product from "@/pages/ProductPage/Product";
import About from "@/pages/HomePage/About";
import SignInPage from "@/pages/SignInPage/components/SignInPage";
import SignUpPage from "@/pages/SignUpPage/components/SignUpPage";
import ProductDetail from "@/pages/ProductPage/ProductDetail";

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
            {
                path: PUBLIC_PATH.SIGN_IN,
                element: <SignInPage />,
            },
            {
                path: PUBLIC_PATH.SIGN_UP,
                element: <SignUpPage />,
            },
            {
                path: PUBLIC_PATH.PRODUCT_DETAIL,
                element: <ProductDetail />,
            },
        ],
    },
]);

export default element;

// Kiến thức
// createBrowserRouter: hàm tạo router object
