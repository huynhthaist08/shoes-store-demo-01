import axiosClient from "./axiosClient";

export const authApi = {
    register: (data) => {
        return axiosClient.post("/api/Users/signup", data);
    },

    login: (data) => {
        return axiosClient.post("/api/Users/signin", data);
    },
};
