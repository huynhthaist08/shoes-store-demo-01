import React, { useState } from "react";
import { Pagination, Spin } from "antd";
import { useProducts } from "@/hooks/useProducts";
import { Link } from "react-router-dom";

const Outstanding = () => {
    const [page, setPage] = useState(1);
    const pageSize = 5;

    // Lấy toàn bộ products
    const { data, isLoading } = useProducts();
    const products = data?.content || [];

    // Chỉ lấy 10 sản phẩm nổi bật
    const outstandingProducts = products.slice(0, 10);

    // Pagination frontend
    const startIndex = (page - 1) * pageSize;
    const currentProducts = outstandingProducts.slice(
        startIndex,
        startIndex + pageSize,
    );

    return (
        <div className="py-5 px-10">
            <h2 className="text-2xl text-center font-extrabold uppercase mb-8">
                Sản phẩm nổi bật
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

                    <div className="flex justify-center mt-8">
                        <Pagination
                            current={page}
                            pageSize={pageSize}
                            total={outstandingProducts.length}
                            onChange={(page) => setPage(page)}
                            size="small"
                            showSizeChanger={false}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default Outstanding;
