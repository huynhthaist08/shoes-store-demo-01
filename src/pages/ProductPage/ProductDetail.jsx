import React from "react";
import { useParams } from "react-router-dom";
import { useProductDetail } from "@/hooks/useProductDetail";
import { Spin } from "antd";

const ProductDetail = () => {
    const { id } = useParams();

    const { data, isLoading } = useProductDetail(id);

    const product = data?.content;

    if (isLoading) {
        return (
            <div className="flex justify-center py-20">
                <Spin size="large" />
            </div>
        );
    }

    return (
        <div className="container mx-auto px-10 py-10">
            <div className="grid md:grid-cols-3 gap-10">
                <div className="border rounded-lg p-10 my-auto shadow-sm">
                    <img
                        src={product?.image}
                        alt={product?.name}
                        className="w-full h-32 object-contain"
                    />
                </div>

                <div className="space-y-5">
                    <h1 className="text-3xl font-bold">
                        Tên sản phẩm: {product?.name}
                    </h1>

                    <p className="text-2xl text-red-500 font-semibold">
                        ${product?.price}
                    </p>

                    <p className="text-gray-600">{product?.shortDescription}</p>

                    <div>
                        <h3 className="font-semibold mb-2">Size</h3>

                        <div className="flex gap-3">
                            {product?.sizes?.map((size) => (
                                <button
                                    key={size}
                                    className="border px-4 py-2 rounded hover:bg-gray-100"
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-12">
                <h2 className="text-2xl font-bold mb-4">Product Description</h2>

                <p className="text-gray-600 leading-relaxed">
                    {product?.description}
                </p>
            </div>
        </div>
    );
};

export default ProductDetail;
