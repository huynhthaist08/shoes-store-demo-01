import { authApi } from "@/api/authApi";
import { useMutation } from "@tanstack/react-query";

export const useRegister = () => {
    return useMutation({
        mutationFn: authApi.register,
    });
};
