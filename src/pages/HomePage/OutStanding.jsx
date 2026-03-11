import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Pagination, Spin } from "antd";

const Outstanding = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const pageSize = 5;

    const { data, isFetching } = useQuery({
        queryKey: ["products"],
        queryFn: () =>
            axios.get("https://apistore.cybersoft.edu.vn/api/Product"),
    });

    // Lấy tối đa 10 sản phẩm từ API, nếu chưa có data -> trả về mảng rỗng
    const products = data?.data?.content?.slice(0, 10) || [];
    // Tính vị trí trang
    const startIndex = (currentPage - 1) * pageSize;
    // Cắt mảng theo trang
    const currentProducts = products.slice(startIndex, startIndex + pageSize);

    return (
        <div className="py-5 px-10">
            <h2 className="text-2xl text-center font-extrabold uppercase mb-8">
                Sản phẩm nổi bật
            </h2>

            {isFetching ? (
                <div className="flex justify-center">
                    <Spin size="large" />
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                        {currentProducts.map((shoe) => (
                            <div
                                key={shoe.id}
                                className="border border-gray-300 shadow-sm p-3 rounded-md hover:shadow-md transition"
                            >
                                <img
                                    src={shoe.image}
                                    alt={shoe.name}
                                    className="w-full h-35 object-cover rounded p-5"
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
                        ))}
                    </div>

                    <div className="flex justify-center mt-8">
                        <Pagination
                            current={currentPage}
                            pageSize={pageSize}
                            total={products.length}
                            onChange={(page) => setCurrentPage(page)}
                            size="small"
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default Outstanding;
