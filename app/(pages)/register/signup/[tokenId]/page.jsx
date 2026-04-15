import Register from "@/components/auth/Register";
import React from "react";
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";

export default async function Page(props) {
  const params = await props.params;
  const { tokenId } = params;

  return (
    <>
    <main>
      <Header1 />
        <Register tokenId={tokenId} />
      <Footer1 />
    </main>
        </>

  );
}