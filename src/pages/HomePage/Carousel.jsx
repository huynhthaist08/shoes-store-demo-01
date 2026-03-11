import { Carousel } from "antd";
import React, { useRef } from "react";
import carousel1 from "../../assets/images/carousel-1.avif";
import carousel2 from "../../assets/images/carousel-2.avif";
import carousel3 from "../../assets/images/carousel-3.avif";
import carousel4 from "../../assets/images/carousel-4.avif";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { Link } from "react-router-dom";
import { PUBLIC_PATH } from "@/routes/path";

const CarouselBanner = () => {
    const carouselRef = useRef(null);

    return (
        <section className="w-full px-10 py-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="relative">
                    <Carousel autoplay ref={carouselRef}>
                        <div>
                            <img
                                src={carousel1}
                                alt="Carousel image"
                                className="w-full h-100 object-cover rounded-xl"
                            />
                        </div>
                        <div>
                            <img
                                src={carousel2}
                                alt="Carousel image"
                                className="w-full h-100 object-cover rounded-xl"
                            />
                        </div>
                        <div>
                            <img
                                src={carousel3}
                                alt="Carousel image"
                                className="w-full h-100 object-cover rounded-xl"
                            />
                        </div>
                        <div>
                            <img
                                src={carousel4}
                                alt="Carousel image"
                                className="w-full h-100 object-cover rounded-xl"
                            />
                        </div>
                    </Carousel>

                    <button
                        onClick={() => carouselRef.current.prev()}
                        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full shadow"
                    >
                        <FaAngleLeft />
                    </button>

                    <button
                        onClick={() => carouselRef.current.next()}
                        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-black p-2 rounded-full shadow"
                    >
                        <FaAngleRight />
                    </button>
                </div>

                <div>
                    <h2 className="text-4xl font-extrabold mb-4 uppercase">
                        Khám phá những đôi giày <br />
                        phù hợp với bạn
                    </h2>

                    <p className="text-gray-600 mb-6">
                        Chúng tôi mang đến những mẫu giày thời trang, thoải mái
                        và phù hợp với phong cách của bạn.
                    </p>

                    <button className="px-6 py-3 border border-gray-300 rounded-lg cursor-pointer hover:shadow-md transition">
                        <Link to={PUBLIC_PATH.PRODUCT}>Khám phá ngay</Link>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CarouselBanner;
