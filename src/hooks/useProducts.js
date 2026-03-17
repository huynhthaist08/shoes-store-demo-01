import { productApi } from "@/api/productApi";
import { useQuery } from "@tanstack/react-query";

export const useProducts = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: async () => {
            const res = await productApi.getProducts();
            return res.data;
        },
    });
};
