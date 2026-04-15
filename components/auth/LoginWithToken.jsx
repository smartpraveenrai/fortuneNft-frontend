"use client";
import React, { useEffect } from "react";
import useCookie from "@/hooks/useCookies";
import { useRouter } from "next/navigation";
import Loader from "../common/Loader";

export default function LoginWithToken({ token }) {
  const router = useRouter();
  const { setCookie } = useCookie("authToken");

  useEffect(() => {
    const handleSetToken = () => {
      setCookie(token, {
        expires: 7,
        secure: false,
        sameSite: "strict",
      });
      router.push("/user/dashboard");
    };

    handleSetToken();
  }, [setCookie, token, router]);

  return <Loader />;
}
