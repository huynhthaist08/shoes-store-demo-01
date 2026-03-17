import axios from "axios";

const axiosClient = axios.create({
    baseURL: "https://apistore.cybersoft.edu.vn",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosClient;
