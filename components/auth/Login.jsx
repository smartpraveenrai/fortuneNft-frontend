"use client";

import Image from "next/image";
import MetaMaskLogin from "../metamask/MetamaskInLogin";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";
import { useLogin } from "@/services/authService";
import { LuRefreshCcw } from "react-icons/lu";
import toast from "react-hot-toast";
import useCookie from "@/hooks/useCookies";
import { useRouter } from "next/navigation";
import Button from "../common/ui/input/Button";
import TextInput from "../common/ui/input/TextInput";
import { generateCaptcha } from "@/utlis";
import { useAuth } from "@/hooks/useAuth";

export const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
  captcha: z.string().min(1, "Captcha is required"),
});

export default function Login() {
  const auth = useAuth();
  const router = useRouter();
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const { setCookie } = useCookie("authToken");
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };
  const onSuccess = (result) => {
    if (result) {
      toast.success(result.message || "Login successful");
      setCookie(result.token, {
        expires: 7, // Expires in 7 days
        secure: false,
        sameSite: "strict",
      });
      // setCookie(result.token, {
      //   expires: 7,
      //   path: "/",
      //   secure: process.env.NODE_ENV === "production",
      //   sameSite: "lax",
      // });

      auth.setIsLoggedIn(true);
      // router.push("/user/profile");
      router.push("/");
    }
  };

  const onError = (err) => {
    const message =
      err?.response?.data?.message || err?.message || "Login failed";
    toast.error(message);
    refreshCaptcha();
  };

  const mutation = useLogin({ onSuccess, onError });
  const onSubmit = async (data) => {
    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    }
    mutation.mutate(data);
  };

  useEffect(() => {
    refreshCaptcha();
  }, []);

  return (
    <section className="relative  desktop:py-24 pt-[130px]">
      <div className="flex h-full px-[27px]">
        {/* Left */}


        {/* Right */}
        <div className="relative flex items-center flex-col justify-center  w-full ">
          <picture className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
            <Image
              width={1920}
              height={789}
              src="/img/gradient_light.jpg"
              alt="gradient"
              className="h-full w-full"
            />
          </picture>

          <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full text-center">
            <h1 className="mb-6 font-display text-4xl text-jacarta-700 dark:text-white">
              Sign in
            </h1>

            {/* Tab Content */}
            <div className="tab-content">

            </div>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className=" authform"
            >
              {/* NAME */}
              {/* NAME */}
              <div className="flex items-center flex-col">
                <label className="w-full  font-display text-jacarta-700 dark:text-white text-sm text-start">
                  Email<span className="text-red">*</span>
                </label>

                <div className="flex-1 w-full">
                  <TextInput
                    // label="fsdfsfsfsfsfsdfsfdsfs"
                    name="email"
                    placeholder="Enter email"
                    register={register}
                    error={errors.email}
                    authinput={false}
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div className="flex items-center flex-col relative">
                <label className="w-full  font-display text-jacarta-700 dark:text-white text-sm text-start">
                  Password<span className="text-red">*</span>
                </label>

                <div className="flex-1 w-full relative">
                  <TextInput
                    label=""
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter password"
                    register={register}
                    error={errors.password}
                    authinput={false}
                  />

                  <span
                    className="absolute top-[34px] right-3 -translate-y-1/2 cursor-pointer text-gray-500 dark:text-gray-300"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
              </div>

              {/* CAPTCHA */}
              <div className="flex items-center flex-col">
                <label className="w-full mb-2 font-display text-jacarta-700 dark:text-white text-sm text-start">
                  CAPTCHA
                </label>

                <div className="flex-1 w-full">
                  <div className="flex  items-center mb-1">
                    <strong className=" text-jacarta-700 dark:text-white">
                      {captcha.question}
                    </strong>

                    <button
                      type="button"
                      className="ml-5 text-xs text-blue-600 hover:underline"
                      onClick={refreshCaptcha}
                    >
                      <LuRefreshCcw className="text-lg ml-1 cursor-pointer text-jacarta-700 dark:text-white" />
                    </button>
                  </div>

                  <TextInput
                    label=""
                    name="captcha"
                    placeholder="Enter captcha"
                    register={register}
                    error={errors.captcha}
                    authinput={false}
                  />
                </div>
              </div>

              <div className=" w-full  items-center mb-1">
                <Button
                  text="Login"
                  type="submit"
                  className="px-6 py-2 font-normal bg-accent hover:bg-accent-dark w-full "
                  isLoading={mutation?.isPending}
                />
              </div>
            </form>

            {/* Forgot password link */}
            <div className="text-center mt-4">
              <Link href="/forget" className="text-sm text-jacarta-700 dark:text-white underline">
                Forgot your password?
              </Link>
            </div>

            <div className=" flex-2 mt-4 fl text-center rounded-lg p-5 bg-jacarta-50 dark:bg-jacarta-600">
              <p className="text-sm text-jacarta-700 dark:text-white font-medium mb-3">
                Don&apos;t have an account?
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
    </section>
  );
}
