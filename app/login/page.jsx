"use client";

import { Suspense } from "react";
import Login from "@/components/auth/Login";
import Header3 from "@/components/headers/Header3";
import Footer1 from "@/components/footer/Footer1";

export default function LoginPage() {
  return (

    <Suspense fallback={<div>Loading...</div>}>
      <Header3 />
      <main>
        <Login />
      </main>
      <Footer1 />
    </Suspense>
  );
}
