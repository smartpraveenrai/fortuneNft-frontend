// import React from 'react'
// import HomeLayout from '@/components/layouts/HomeLayout'
// import ForgetForm from '@/components/auth/Forget'

// export default function page() {
//   return (
//     <HomeLayout>
//       <ForgetForm />
//     </HomeLayout>
//   )
// }


import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import ForgetForm from "@/components/auth/Forget";
import Header3 from "@/components/headers/Header3";

export const metadata = {
  title: "Create || Fortune NFT",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <ForgetForm />
      </main>
      <Footer1 />
    </>
  );
}

