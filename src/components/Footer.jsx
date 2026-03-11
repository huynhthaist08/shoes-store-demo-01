import { PUBLIC_PATH } from "@/routes/path";
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="shadow-[0_-8px_24px_rgba(0,0,0,0.08)]">
            <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Logo */}
                <div>
                    <h2 className="text-xl font-semibold mb-2">Shoe Reps</h2>
                    <p className="text-sm text-gray-500">
                        Nền tảng mua sắm giày chất lượng cao, giá tốt dành cho
                        mọi người
                    </p>
                </div>

                {/* Navigation */}
                <div>
                    <h3 className="font-semibold mb-2">Liên kết</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                        <li>
                            <Link
                                to={PUBLIC_PATH.HOME}
                                className="hover:text-black"
                            >
                                Trang chủ
                            </Link>
                        </li>

                        <li>
                            <Link
                                to={PUBLIC_PATH.PRODUCT}
                                className="hover:text-black"
                            >
                                Sản phẩm
                            </Link>
                        </li>
                        <li>
                            <Link
                                to={PUBLIC_PATH.ABOUT}
                                className="hover:text-black"
                            >
                                Giới thiệu
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Social */}
                <div>
                    <h3 className="font-semibold mb-2">Theo dõi chúng tôi </h3>
                    <div className="flex items-center gap-4 text-gray-600">
                        <a href="#" className="hover:text-blue-600">
                            <FaFacebookF />
                        </a>
                        <a href="#" className="hover:text-pink-500">
                            <FaInstagram />
                        </a>
                        <a href="#" className="text-gray-900">
                            <FaGithub />
                        </a>
                    </div>
                </div>
            </div>
            {/* Bottom */}
            <div className="border-t border-gray-300 text-center text-sm text-gray-500 py-4">
                © {new Date().getFullYear()} Shoe Reps. All rights reserved. By
                ThaiHuynh
            </div>
        </footer>
    );
};

export default Footer;
