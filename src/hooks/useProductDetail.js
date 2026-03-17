import { productApi } from "@/api/productApi";
import { useQuery } from "@tanstack/react-query";

export const useProductDetail = (id) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: async () => {
            const res = await productApi.getProductDetail(id);
            return res.data;
        },
    });
};
