
// import React from 'react';
// import ResetForm from '@/components/auth/ResetPassword';
// import HomeLayout from '@/components/layouts/HomeLayout';

// export default async function ResetPasswordPage(props: {
//   params: Promise<{ token: string }>;
// }) {
//   const params = await props.params;
//   const { token } = params;


//   return (
//     <main>
//        <HomeLayout>
//       <ResetForm tokenId={token} />
//     </HomeLayout>
//     </main>
//   );
// }

// import React from 'react';
// import ResetForm from '@/components/auth/ResetPassword';
// import HomeLayout from '@/components/layouts/HomeLayout';

// export default function ResetPasswordPage({ params }) {
//   const { token } = params;

//   return (
//     <main>
//       <HomeLayout>
//         <ResetForm tokenId={token} />
//       </HomeLayout>
//     </main>
//   );
// }


import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import ResetForm from "@/components/auth/ResetPassword";
import Header3 from "@/components/headers/Header3";

export const metadata = {
  title: "Create || Fortune NFT",
};

export default async function ResetPasswordPage({ params }) {
  const { token } = await params;
  return (
    <>
      <Header3 />
      <main>
        <ResetForm tokenId={token} />
      </main>
      <Footer1 />
    </>
  );
}
