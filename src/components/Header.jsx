import { APP_CONFIG } from "@/config/appConfig";
import { PUBLIC_PATH } from "@/routes/path";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/images/logo.png";
import DropdownMenu from "./DropdownMenu";

const navItems = [
    { title: "Trang chủ", path: PUBLIC_PATH.HOME },
    { title: "Sản phẩm", path: PUBLIC_PATH.PRODUCT },
    { title: "Giới thiệu", path: PUBLIC_PATH.ABOUT },
];

const Header = () => {
    return (
        <div className="shadow">
            <header
                className="container mx-auto flex items-center justify-between"
                style={{ height: APP_CONFIG.headerHeight }}
            >
                <Link>
                    <img
                        src={logo}
                        alt="Logo"
                        className="w-25 h-25 object-contain"
                    />
                </Link>

                {/* Navigation */}
                <nav className="flex items-center gap-4 [&>a]:text-md [&>a]:p-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            className={({ isActive }) =>
                                isActive
                                    ? "font-semibold border-b"
                                    : "hover:text-gray-500"
                            }
                            to={item.path}
                        >
                            {item.title}
                        </NavLink>
                    ))}
                </nav>

                {/* Dropdown */}
                <DropdownMenu />
            </header>
        </div>
    );
};

export default Header;
