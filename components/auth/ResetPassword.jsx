"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { LuRefreshCcw } from "react-icons/lu";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { resetPassword } from "@/services/authService";
import { useRouter } from "next/navigation";
import { generateCaptcha } from "@/utlis";
import TextInput from "../common/ui/input/TextInput";
import ColumnDiv from "../common/ColumnDiv";
import Button from "../common/ui/input/Button";

// ✅ Zod schema for form validation
const validationSchema = z
  .object({
    captcha: z.string().min(1, "Captcha is required"),
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[@$!%*?&#]/, "Must contain at least one special character"),
    confirmpassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmpassword, {
    message: "Passwords do not match",
    path: ["confirmpassword"],
  });

export default function ResetForm({ tokenId }) {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  // ✅ Handle form submit
  const onSubmit = async (data) => {
    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    }

    try {
      const payload = { newPassword: data.newPassword };
      const result = await resetPassword(payload, tokenId);
      console.log("find token", tokenId);

      if (result) {
        toast.success(result.message || "Password reset successfully");
        reset();
        refreshCaptcha();
        router.push("/login");
      }
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Password reset failed";
      toast.error(message);
    }
  };

  // ✅ Refresh captcha
  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };

  useEffect(() => {
    refreshCaptcha();
  }, []);

  return (
    <div className="relative py-24">

      <div className="flex min-h-full w-full justify-center px-4">
        <div className="flex w-full flex-col items-center">
          <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
            <form className="mx-auto" onSubmit={handleSubmit(onSubmit)}>
              {/* New Password */}
              <div className="relative">
                <TextInput
                  label="New Password"
                  name="newPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  register={register}
                  error={errors.newPassword}
                />
                <span
                  className="absolute top-[38px] right-3 cursor-pointer text-gray-500"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <TextInput
                  label="Confirm Password"
                  name="confirmpassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm password"
                  register={register}
                  error={errors.confirmpassword}
                />
                <span
                  className="absolute top-[38px] right-3 cursor-pointer text-gray-500"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              {/* Captcha */}
              <ColumnDiv className="mb-4">
                <div className="flex items-center mb-1">
                  <span className="font-medium text-sm  text-jacarta-700 dark:text-white">
                    Solve Captcha: <strong>{captcha.question}</strong>
                  </span>
                  <button
                    type="button"
                    className="text-xs  text-jacarta-700 dark:text-white hover:underline ml-5"
                    onClick={refreshCaptcha}
                  >
                    <LuRefreshCcw className="text-lg ml-1 cursor-pointer" />
                  </button>
                </div>
                <TextInput
                  label="Captcha"
                  name="captcha"
                  placeholder="Enter captcha"
                  register={register}
                  error={errors.captcha}
                />
              </ColumnDiv>

              {/* Submit Button */}
              <Button
                text="Reset"
                btnStyle="btn-normal"
                type="submit"
                className="w-full px-6 py-2 font-normal bg-accent hover:bg-accent-dark  "
              />
            </form>

            <div className="mt-16 bg-jacarta-50 dark:bg-jacarta-600 text-center rounded-lg p-6">
              <p className="text-sm text-jacarta-700 dark:text-white font-semibold mb-2">
                <b> Don&apos;t have an account?</b>
              </p>
              <Link
                href="/register"
                className="inline-block bg-accent  px-5 py-2 rounded-md  text-white font-medium text-[13px] hover:bg-accent-dark transition"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
