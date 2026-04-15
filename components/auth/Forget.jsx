"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { LuRefreshCcw } from "react-icons/lu";
import { forgetPassword } from "@/services/authService";
import { generateCaptcha } from "@/utlis";
import ColumnDiv from "../common/ColumnDiv";
import TextInput from "../common/ui/input/TextInput";
import Button from "../common/ui/input/Button";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

// ✅ Zod schema
const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  captcha: z.string().min(1, "Captcha is required"),
});

export default function ForgetForm() {
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [isLoading, setIsLoading] = useState(false);

  const { executeRecaptcha } = useGoogleReCaptcha();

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

  const onSubmit = async (data) => {
    if (!executeRecaptcha) {
      toast.error("reCAPTCHA not ready");
      return;
    }

    // 🔐 Generate reCAPTCHA v3 token
    const recaptchaToken = await executeRecaptcha("forgot_password");

    if (!recaptchaToken) {
      toast.error("reCAPTCHA verification failed");
      return;
    }

    if (parseInt(data.captcha) !== captcha.answer) {
      setError("captcha", {
        type: "manual",
        message: "Captcha is incorrect",
      });
      return;
    }

    try {
      setIsLoading(true);

      // ✅ send token to backend
      const payload = {
        ...data,
        recaptchaToken,
      };

      const result = await forgetPassword(payload);

      if (result) {
        toast.success(result.message || "Reset email sent successfully");
      }

      reset();
      refreshCaptcha();
    } catch (err) {
      toast.error(
        err?.response?.data?.message || err?.message || "Request failed"
      );
      refreshCaptcha();
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshCaptcha();
  }, []);

  return (
    <div className="relative py-24">
      <div className="flex min-h-full w-full justify-center px-8">
        <div className="flex w-full flex-col items-center mt-16">
          <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
            <h2 className="text-2xl mb-3 font-medium text-center">
              Forgot Password
            </h2>

            <form className="mx-auto authform" onSubmit={handleSubmit(onSubmit)}>
              <ColumnDiv>
                <TextInput
                  label="Email"
                  name="email"
                  placeholder="Enter email"
                  register={register}
                  error={errors.email}
                  authinput
                />
              </ColumnDiv>

              <ColumnDiv className="mb-4">
                <div className="flex items-center mb-1">
                  <span className="font-medium text-sm">
                    Solve Captcha: <strong>{captcha.question}</strong>
                  </span>
                  <button
                    type="button"
                    className="ml-4"
                    onClick={refreshCaptcha}
                  >
                    <LuRefreshCcw className="text-lg cursor-pointer" />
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

              {/* ❌ No UI for reCAPTCHA v3 */}

              <Button
                text="Send Reset Link"
                btnStyle="btn-normal"
                type="submit"
                className="w-full px-6 py-2 bg-accent hover:bg-accent-dark"
                isLoading={isLoading}
              />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
