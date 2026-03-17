import { PUBLIC_PATH } from "@/routes/path";
import { Button, Dropdown, message } from "antd";
import React from "react";
import { FaBars, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const DropdownMenu = () => {
    const navigate = useNavigate();

    // Kiểm tra xem có accessToken trong localStorage không
    const isLoggedIn = !!localStorage.getItem("accessToken"); // !! true or false => isLoggedIn = true

    const handleLogout = () => {
        try {
            // Xóa accessToken khỏi localStorage
            localStorage.removeItem("accessToken");
            message.success("Đăng xuất thành công!");
            navigate(PUBLIC_PATH.HOME);
        } catch (error) {
            message.error("Đăng xuất thất bại!");
        }
    };

    const guestItems = [
        {
            key: "register",
            label: "Đăng ký",
            onClick: () => navigate(PUBLIC_PATH.SIGN_UP),
        },
        {
            key: "login",
            label: "Đăng nhập",
            onClick: () => navigate(PUBLIC_PATH.SIGN_IN),
        },
    ];

    const userItems = [
        {
            key: "profile",
            label: "Thông tin cá nhân",
            onClick: () => navigate(PUBLIC_PATH.PROFILE),
        },
        {
            key: "logout",
            label: "Đăng xuất",
            onClick: handleLogout,
        },
    ];

    return (
        <div>
            <Dropdown
                menu={{ items: isLoggedIn ? userItems : guestItems }}
                trigger={["click"]}
            >
                <Button>
                    {isLoggedIn ? (
                        <FaUserCircle size={20} />
                    ) : (
                        <FaBars size={20} />
                    )}
                </Button>
            </Dropdown>
        </div>
    );
};

export default DropdownMenu;
