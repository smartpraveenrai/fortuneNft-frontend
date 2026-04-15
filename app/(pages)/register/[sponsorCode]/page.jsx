
import React from 'react';
import RegisterBasicForm from '@/components/auth/RegisterBasic';
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";

export default async function SponserRegPage(props) {
  const params = await props.params;
  const { sponsorCode } = params;

  return (
      <>
     <Header1 />
    <main>
        <RegisterBasicForm sponsorCode={sponsorCode} isReadOnly={true} />
    </main>
     <Footer1 />
     </>
  );
}

