import React from "react";
import { useLogin } from "../hook/useLogin";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../schema/loginSchema";
import { Button, Input, message } from "antd";
import { useNavigate } from "react-router-dom";
import { PUBLIC_PATH } from "@/routes/path";

const SignInPage = () => {
    const { mutate, isPending } = useLogin();
    const navigate = useNavigate();

    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data) => {
        mutate(data, {
            // Lưu accessToken vào localStorage
            onSuccess: (res) => {
                const accessToken = res.data.accessToken;
                localStorage.setItem("accessToken", accessToken);
                message.success("Đăng nhập thành công!");
                navigate(PUBLIC_PATH.HOME);
            },
            onError: () => {
                message.error("Đăng nhập thất bại!");
            },
        });
    };

    return (
        <div className="max-w-md mx-auto mt-20 border p-6 rounded">
            <h2 className="text-xl text-center font-bold mb-5">Login</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                        <Input {...field} placeholder="Email" />
                    )}
                />
                <p className="text-red-500">{errors?.email?.message}</p>

                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Input.Password {...field} placeholder="Password" />
                    )}
                />
                <p className="text-red-500">{errors?.password?.message}</p>

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    loading={isPending}
                >
                    Login
                </Button>
            </form>
        </div>
    );
};

export default SignInPage;
