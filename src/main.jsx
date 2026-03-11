import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import element from "./routes/element";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
        <RouterProvider router={element} />,
    </QueryClientProvider>,
);

// Kiến thức:
// 1. BrowserRouter: cung cấp router context cho toàn app, tất cả component bên trong mới dùng router được
// 2. RouterProvider: component kích hoạt router system, được tạo từ createBrowserRouter
