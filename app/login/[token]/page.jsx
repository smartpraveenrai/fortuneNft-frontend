import React from "react";
import LoginWithToken from "@/components/auth/LoginWithToken";
import Header3 from "@/components/headers/Header3";
import Footer1 from "@/components/footer/Footer1";

export default async function SponserRegPage({ params }) {
    const { token } = await params;

    return (
        <>

            <Header3 />
            <main>
                <LoginWithToken token={token} />
            </main>
            <Footer1 />
        </>


    );
}


