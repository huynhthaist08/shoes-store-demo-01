import axiosClient from "./axiosClient";

export const productApi = {
    getProducts: () => {
        return axiosClient.get("/api/Product");
    },

    getProductDetail: (id) => {
        return axiosClient.get(`/api/Product/getid?id=${id}`);
    },
};
