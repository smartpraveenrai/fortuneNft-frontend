"use client";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";
import { useCustomerRegister } from "@/services/authService";
import { LuRefreshCcw } from "react-icons/lu";
import { useRouter } from "next/navigation";
import useCookie from "@/hooks/useCookies";
import { useVerifyToken } from "@/services/customerService";
import PhoneInput from "react-phone-input-2";
import TextInput from "../common/ui/input/TextInput";
import ColumnDiv from "../common/ColumnDiv";
import Button from "../common/ui/input/Button";
import { generateCaptcha, isOver18YearsOld } from "@/utlis";

// Zod schema for form validation
const validationSchema = z
  .object({
    firstname: z.string().min(2, "First name must be at least 2 characters"),
    lastname: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone must be at least 10 digits"),
    sponsorCode: z.string().min(1, "Sponsor code is required"),
    walletaddress: z.string().min(1, "Wallet address is required"),
    dateofbirth: z
      .string()
      .min(1, "Date of birth is required")
      .refine((val) => isOver18YearsOld(val), {
        message: "You must be at least 18 years old",
      }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Must contain at least one uppercase letter")
      .regex(/[0-9]/, "Must contain at least one number")
      .regex(/[@$!%*?&#]/, "Must contain at least one special character"),
    confirmpassword: z.string(),
    captcha: z.string().min(1, "Captcha is required"),
    encyptcode: z.string().min(1, "Encrypt code is required"),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Passwords do not match",
    path: ["confirmpassword"],
  });

export default function Register({ tokenId }) {
  const router = useRouter();

  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { setCookie } = useCookie("authToken");
  const { mutate: verifyToken } = useVerifyToken();
  const [errorRes, setErrorRes] = useState(null);
  const [isReadOnly, setIsReadOnly] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const onSuccess = (result) => {
    toast.success("Registration successful");
    setCookie(result.token, {
      expires: 7,
      secure: false,
      sameSite: "strict",
    });
    reset();
    refreshCaptcha();
    router.push("/user/profile");
  };

  const onError = (err) => {
    const message =
      err?.response?.data?.error ||
      err?.response?.data?.message ||
      err?.message ||
      "Registration failed";
    toast.error(message);
  };

  const mutation = useCustomerRegister({ onSuccess, onError });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    setError,
    setValue,
    reset,
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      encyptcode: tokenId,
    },
  });

  const onSubmit = async (data) => {
    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    }
    const { captcha: _, ...submissionData } = data;
    mutation.mutate(submissionData);
  };

  useEffect(() => {
    setCaptcha(generateCaptcha());
    setIsVerified(true);
    console.log('jiiiiii')
  }, []);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };

  useEffect(() => {
    if (tokenId) {
      verifyToken(
        { encryptedData: tokenId },
        {
          onSuccess: (data) => {
            if (data) {
              setValue("sponsorCode", data.sponsorCode);
              setValue("email", data.email);
              setIsReadOnly(true);
              setIsVerified(true);
            }
          },
          onError: (err) => {
            const message =
              err?.response?.data?.error ||
              err?.response?.data?.message ||
              err?.message ||
              "Something went wrong!";
            setErrorRes(message);
          },
        }
      );
    }
  }, [tokenId]);

  if (errorRes) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
        <h1 className="text-2xl font-bold text-red-500 mb-4 text-red">
          Registration Link Error
        </h1>
        <p className="text-lg text-red-500 mb-6 text-red">{errorRes}</p>
      </div>
    );
  }

  return (
    <>
      {isVerified && (
        <div className="relative py-24">

          <div className="flex min-h-full w-full justify-center px-8">
            <div className="flex w-full flex-col items-center">
              <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
                <form className="mx-auto" onSubmit={handleSubmit(onSubmit)}>
                  <TextInput
                    label="First Name"
                    name="firstname"
                    placeholder="Enter first name"
                    register={register}
                    error={errors.firstname}
                    authinput
                  />
                  <TextInput
                    label="Last Name"
                    name="lastname"
                    placeholder="Enter last name"
                    register={register}
                    error={errors.lastname}
                    authinput
                  />
                  <TextInput
                    label="Email"
                    name="email"
                    placeholder="Enter email"
                    register={register}
                    error={errors.email}
                    readOnly={isReadOnly}
                    authinput
                  />

                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <PhoneInput
                        {...field}
                        country="in"
                        onChange={field.onChange}
                        inputClass="countrycodeinput !w-full !py-7 !pl-12 !pr-2"
                        containerClass="!w-full"
                        placeholder="Enter phone number"
                      />
                    )}
                  />
                  {errors.phone && (
                    <p className="text-red-500">{errors.phone.message}</p>
                  )}

                  <TextInput
                    label="Sponsor Code"
                    name="sponsorCode"
                    placeholder="Enter sponsor code"
                    register={register}
                    error={errors.sponsorCode}
                    readOnly={isReadOnly}
                    authinput
                  />
                  <TextInput
                    label="Wallet Address"
                    name="walletaddress"
                    placeholder="Enter wallet address"
                    register={register}
                    error={errors.walletaddress}
                    authinput
                  />
                  <TextInput
                    label="DOB"
                    type="date"
                    name="dateofbirth"
                    placeholder="Enter date of birth"
                    register={register}
                    error={errors.dateofbirth}
                    authinput
                  />

                  {/* Password Field */}
                  <div className="relative">
                    <TextInput
                      label="Password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      register={register}
                      error={errors.password}
                      authinput
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 right-3 cursor-pointer text-gray-100"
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
                      authinput
                    />
                    <span
                      className="absolute top-1/2 -translate-y-1/2 right-3 cursor-pointer text-gray-100"
                      onClick={() => setShowConfirm(!showConfirm)}
                    >
                      {showConfirm ? <FaEyeSlash /> : <FaEye />}
                    </span>
                  </div>

                  <ColumnDiv className="mb-4">
                    <div className="flex items-start mb-1">
                      <span className="font-medium text-sm text-white">
                        Solve Captcha: <strong>{captcha.question}</strong>
                      </span>
                      <button
                        type="button"
                        className="text-xs text-blue-600 hover:underline ml-5"
                        onClick={refreshCaptcha}
                      >
                        <LuRefreshCcw className="text-lg cursor-pointer text-white" />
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

                  <Button
                    text="Register"
                    btnStyle="btn-normal"
                    type="submit"
                    className="w-full font-normal bg-accent hover:bg-accent-dark"
                    isLoading={mutation?.isPending}
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
