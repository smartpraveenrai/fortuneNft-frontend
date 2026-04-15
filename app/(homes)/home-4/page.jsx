"use client";
import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import Auction from "@/components/homes/common/Auction";
import Collections from "@/components/homes/common/Collections";
import Process from "@/components/homes/common/Process";
import Featured from "@/components/homes/common/Featured";
import CoverFlowSlider from "@/components/homes/home-4/CoverFlowSlider";
import Hero from "@/components/homes/home-4/Hero";
import Partners from "@/components/common/Partners";
import { useFetchNftCollectionList, useFetchNftList } from "@/services/nftService";
import { useState } from "react";
import Invest from "@/components/homes/home-11/Invest";
import Partners2 from "@/components/homes/home-9/Partners2";
import Wallets from "@/components/pages/wallet/Wallets";

export default function HomePag4() {
  const defaultLimit = 10;

  const [params, setParams] = useState({
    page: 1,
    limit: defaultLimit,
    status: "active",
  });

  const { data: nftData, isLoading, refetch } = useFetchNftList(params);
  const { data: nftCollectionData, isLoading:isCollectionLoading, refetch:refetchCollection } = useFetchNftCollectionList(params);

  

  // const handleNext = () => {
  //   setParams((prev) => ({
  //     ...prev,
  //     page: prev.page + 1,
  //   }));
  //   setTimeout(() => refetch(), 50);
  // };

  // const handlePrev = () => {
  //   setParams((prev) => ({
  //     ...prev,
  //     page: prev.page > 1 ? prev.page - 1 : 1,
  //   }));
  //   setTimeout(() => refetch(), 50);
  // };
const handleNext = async () => {
  setBtnLoading(true);
  setParams(prev => ({ ...prev, page: prev.page + 1 }));
  await refetch();
  setBtnLoading(false);
};

const handlePrev = async () => {
  setBtnLoading(true);
  setParams(prev => ({
    ...prev,
    page: prev.page > 1 ? prev.page - 1 : 1,
  }));
  await refetch();
  setBtnLoading(false);
};
  return (
    <>
      <Header3 />
      <main>
        <Hero />

        {/* Pass functions here */}
        <CoverFlowSlider
          nft={nftData || []}
          isLoading={isLoading}
          onNext={handleNext}
          onPrev={handlePrev}
        />

        <Collections
          collection={nftCollectionData || []}
          isLoading={isLoading}
          refetchNfts={refetch}
        />
        <Auction nft={nftData || []} refetchNfts={refetch} />
        <Process />
        <Featured />
        {/* <Partners /> */}
        <Invest title={"Utility Tokens"} />
        <Partners2 />
        {/* <Invest title={"Supported Chains"} /> */}
        {/* <Invest title={"Supported Wallets"} /> */}
        <Wallets />
      </main>
      <Footer1 />
    </>
  );
}
