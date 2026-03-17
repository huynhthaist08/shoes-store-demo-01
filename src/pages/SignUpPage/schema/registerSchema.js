import { z } from "zod";

export const registerSchema = z
    .object({
        email: z.string().email("Email không hợp lệ"),
        password: z.string().min(6, "Mật khẩu ít nhất 6 ký tự"),
        confirmPassword: z.string(),
        name: z.string().min(2, "Tên phải ít nhất 2 ký tự"),
        gender: z.boolean(),
        phone: z.string().min(8, "Số điện thoại không hợp lệ"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Mật khẩu không hợp lệ",
        path: ["confirmPassword"],
    });
