import React from "react";
import { useRegister } from "../hook/useRegister";
import { useForm, Controller } from "react-hook-form";
import { registerSchema } from "../schema/registerSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input, message, Select } from "antd";
import { useNavigate } from "react-router-dom";
import { PUBLIC_PATH } from "@/routes/path";

const SignUpPage = () => {
    const { mutate, isPending } = useRegister();

    const navigate = useNavigate();

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = (data) => {
        mutate(
            {
                email: data.email,
                password: data.password,
                name: data.name,
                phone: data.phone,
                gender: data.gender,
            },
            {
                onSuccess: () => {
                    message.success("Đăng ký thành công!");
                    reset();
                    setTimeout(() => {
                        navigate(PUBLIC_PATH.SIGN_IN);
                    }, 1000);
                },

                onError: () => {
                    message.error("Đăng ký thất bại");
                },
            },
        );
    };

    return (
        <div className="max-w-md mx-auto mt-20 border p-6 rounded">
            <h2 className="text-xl text-center font-bold mb-5">Đăng ký</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                {/* Name */}
                <Controller
                    name="name" // tên field
                    control={control}
                    render={({ field }) => (
                        <Input {...field} placeholder="Name" /> // spread field -> input tự nhận: value, update value, trigger validation
                    )}
                />
                <p className="text-red-500">{errors.name?.message}</p>

                {/* Email */}
                <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                        <Input {...field} placeholder="Email" />
                    )}
                />
                <p className="text-red-500">{errors.email?.message}</p>

                {/* Password */}
                <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                        <Input.Password {...field} placeholder="Password" />
                    )}
                />
                <p className="text-red-500">{errors.password?.message}</p>

                {/* Confirm Password */}
                <Controller
                    name="confirmPassword"
                    control={control}
                    render={({ field }) => (
                        <Input.Password
                            {...field}
                            placeholder="Confirm Password"
                        />
                    )}
                />
                <p className="text-red-500">
                    {errors.confirmPassword?.message}
                </p>

                {/* Phone */}
                <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                        <Input {...field} placeholder="Phone" />
                    )}
                />
                <p className="text-red-500">{errors.phone?.message}</p>

                {/* Gender */}
                <Controller
                    name="gender"
                    control={control}
                    render={({ field }) => (
                        <Select
                            {...field}
                            placeholder="Gender"
                            options={[
                                { label: "Male", value: true },
                                { label: "Female", value: false },
                            ]}
                        />
                    )}
                />
                <p className="text-red-500">{errors.gender?.message}</p>

                <Button
                    type="primary"
                    htmlType="submit"
                    block
                    loading={isPending}
                    style={{ marginTop: 20 }}
                >
                    Register
                </Button>
            </form>
        </div>
    );
};

export default SignUpPage;
