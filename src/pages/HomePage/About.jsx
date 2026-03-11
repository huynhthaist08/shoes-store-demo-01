import React from "react";
import about1 from "../../assets/images/about-1.avif";
import { Link } from "react-router-dom";

const About = () => {
    return (
        <div>
            <section className="w-full px-10 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                    <div>
                        <h2 className="text-4xl font-extrabold mb-4 uppercase">
                            Về chúng tôi <br />& hành trình thương hiệu
                        </h2>

                        <p className="text-gray-600 mb-6 leading-relaxed">
                            Chúng tôi tin rằng mỗi đôi giày không chỉ là sản
                            phẩm, mà còn là người bạn đồng hành trong hành trình
                            sống năng động của bạn. Từ thiết kế, chất liệu đến
                            trải nghiệm sử dụng – tất cả đều được chăm chút tỉ
                            mỉ.
                        </p>

                        <button className="px-6 py-3 border border-gray-300 rounded-lg cursor-pointer hover:shadow-md transition">
                            <Link to="/gioi-thieu">Tìm hiểu thêm</Link>
                        </button>
                    </div>

                    <div>
                        <img
                            src={about1}
                            alt="About us"
                            className="w-full h-100 object-cover rounded-xl"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
