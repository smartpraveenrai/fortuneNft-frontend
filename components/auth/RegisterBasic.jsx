"use client";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerBasic } from "@/services/authService";
import toast from "react-hot-toast";
import { LuRefreshCcw } from "react-icons/lu";
import ColumnDiv from "../common/ColumnDiv";
import { ToasMessageModal } from "../common/Modal";
import Button from "../common/ui/input/Button";
import TextInput from "../common/ui/input/TextInput";
import { generateCaptcha } from "@/utlis";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const validationSchema = z.object({
  email: z.string().email("Invalid email address"),
  sponsorCode: z.string().min(6, "Sponsor code is required"),
  captcha: z.string().min(1, "Captcha is required"),
});

export default function RegisterBasicForm({ sponsorCode, isReadOnly }) {
  const [showModal, setShowModal] = useState(false);
  const [captcha, setCaptcha] = useState({ question: "", answer: 0 });
  const [loader, setLoader] = useState(false);

  const { executeRecaptcha } = useGoogleReCaptcha();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
    setValue,
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

const onSubmit = async (data) => {
  if (!executeRecaptcha) {
    toast.error("reCAPTCHA not ready");
    return;
  }

  // ✅ v3 token generate
  const recaptchaToken = await executeRecaptcha("register_basic");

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
  console.log('recaptchaToken', recaptchaToken)

  try {
    setLoader(true);

    // ✅ token backend ko bhejna
    const payload = {
      ...data,
      recaptchaToken, // 👈 send token
    };

    const result = await registerBasic(payload);

    toast.success(result?.message || "Registration successful");
    reset();
    refreshCaptcha();
    setShowModal(true);
  } catch (err) {
    toast.error(
      err?.response?.data?.message || err?.message || "Registration failed"
    );
  } finally {
    setLoader(false);
  }
};


  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
  };

  useEffect(() => {
    refreshCaptcha();
    if (sponsorCode && isReadOnly) {
      setValue("sponsorCode", sponsorCode);
    }
  }, [sponsorCode, isReadOnly, setValue]);

  return (
    <div className="relative py-24">
      <div className="flex min-h-full w-full justify-center px-[27px]">
        <div className="flex w-full flex-col items-center">
          <div className="formwrapper py-7 md:max-w-[576px] max-w-[400px] w-full">
            <div className="text-center my-4">
              <h3 className="text-2xl font-semibold mb-2">
                Welcome to Fortune NFT
              </h3>
              <span>Enter your email below</span>
            </div>

            <form className="mx-auto" onSubmit={handleSubmit(onSubmit)}>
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

              <ColumnDiv>
                <TextInput
                  label="Sponsor Code"
                  name="sponsorCode"
                  placeholder="Enter sponsor code"
                  register={register}
                  error={errors.sponsorCode}
                  authinput
                  readOnly={isReadOnly}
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

              {/* ❌ No reCAPTCHA UI in v3 */}

              <Button
                text="Register"
                btnStyle="btn-normal"
                type="submit"
                className="w-full px-6 py-2"
                isLoading={loader}
              />
            </form>
          </div>
        </div>

        <ToasMessageModal
          isOpen={showModal}
          type="success"
          onClose={() => setShowModal(!showModal)}
        />
      </div>
    </div>
  );
}
