"use client";

import React from "react";
import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import Banner from "@/components/pages/collection/Banner";
import Collection from "@/components/pages/collection/Collection";
import Profile from "@/components/pages/collection/Profile";
import { useFetchNftCollectionDetails } from "@/services/nftService";
import Loader from "@/components/common/ui/Loader";

export default function ClooectionSinglePage({ params }) {
    const resolvedParams = React.use(params);
    const id = resolvedParams.id;
  const { data,refetch, isLoading, error } = useFetchNftCollectionDetails(id);

  console.log("llllll-detail", data);
  
 if (isLoading) {
   return (
     <>
       <Header3 />
       <main className="pt-[5.5rem] lg:pt-24 flex justify-center items-center min-h-screen">
         <Loader />
       </main>
     </>
   );
 }

  return (
    <>
    
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <Banner bannerImg={data?.banner} />
        <Profile id={id} data={data} />
        {/* <Collection nfts={data?.nfts} refetchNfts={refetch} /> */}
        <Collection nfts={data?.nfts} refetchNfts={refetch} />
      </main>
      <Footer1 />
    </>
  );
}

