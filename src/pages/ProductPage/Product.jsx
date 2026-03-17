import { useProducts } from "@/hooks/useProducts";
import { Pagination, Spin } from "antd";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Product = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 20; // số sản phẩm mỗi trang

    const { data, isLoading } = useProducts();

    // dữ liệu sản phẩm
    const products = data?.content || [];

    // pagination
    const startIndex = (currentPage - 1) * pageSize;
    const currentProducts = products.slice(startIndex, startIndex + pageSize);

    return (
        <div className="px-10 py-5">
            <h2 className="text-2xl text-center font-extrabold uppercase mb-8">
                Tất cả sản phẩm
            </h2>

            {isLoading ? (
                <div className="flex justify-center">
                    <Spin size="large" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {currentProducts.map((shoe) => (
                            <Link to={`/chi-tiet-san-pham/${shoe.id}`}>
                                <div
                                    key={shoe.id}
                                    className="border border-gray-300 shadow-sm p-3 rounded-md hover:shadow-md transition cursor-pointer"
                                >
                                    <img
                                        src={shoe.image}
                                        alt={shoe.name}
                                        className="w-full h-35 object-cover rounded"
                                    />

                                    <div className="mt-2 space-y-1">
                                        <p className="text-sm font-medium line-clamp-2">
                                            {shoe.name}
                                        </p>

                                        <p className="text-red-500 text-sm font-semibold">
                                            ${shoe.price}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    <div className="flex justify-center mt-10">
                        <Pagination
                            current={currentPage}
                            pageSize={pageSize}
                            total={products.length}
                            onChange={(page) => setCurrentPage(page)}
                            showSizeChanger={false}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default Product;
