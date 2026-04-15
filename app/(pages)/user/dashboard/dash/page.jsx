
"use client";
import React, { useEffect, useState } from "react";

// Correct UI imports
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
import Button from "@/components/common/ui/input/Button";
import Loader from "@/components/common/ui/Loader";
import Card from "@/components/cards/Card";
import GameCard from "@/components/cards/GameCard";

// Services
import { useFetchCustomerWallet } from "@/services/customerService";
import { useFetchBanner } from "@/services/blogService";
import { useRouter } from "next/navigation";

// Icons
import { GoEye, GoEyeClosed } from "react-icons/go";

// Images
import dashbgimg from "public/images/dashmainbg.png";
import cardbg2 from "public/images/toadyaffiliatebg.svg";
import cardbg1 from "public/images/todaystakingbg.svg";
import cardbg3 from "public/images/totalaffiliatebg.svg";
import cardbg4 from "public/images/totalstakingbg.svg";

import Image from "next/image";
import Link from "next/link";

import BannerCarousel from "@/components/common/ui/BannerCarousel";
import { AppMenus, SocialMenus } from "@/app/config/constants";

export default function UserDashboard() {
  const [showMainBalance, setShowMainBalance] = useState(true);
  const router = useRouter();

  const { data, isLoading, refetch } = useFetchCustomerWallet();
  const {
    data: banner,
    isLoading: isLoadingBanner,
    refetch: refetchBanner,
  } = useFetchBanner();

  const miniBanners = Array.isArray(banner)
    ? banner.filter((bannerimg) => bannerimg.type === "minibanner")
    : [];

  const LeftBanners = miniBanners
    .filter((banner) => banner.position === "left")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((banner) => banner.image);

  const RightBanners = miniBanners
    .filter((banner) => banner.position === "right")
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((banner) => banner.image);

  useEffect(() => {
    refetch();
    refetchBanner();
  }, [refetch]);

  return (
    <div className="px-4">
      {isLoading ? (
        <Loader />
      ) : (
        <div className="container mx-auto mt-4 p-6">
          <PageTitle title="Dashboard" />

          {/* MAIN BALANCE — updated styles */}
          <div
            className="grid grid-cols-2 my-7 sm:px-5 px-0 py-7 rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700"
            style={{
              backgroundImage: `url(${dashbgimg.src})`,
              backgroundRepeat: "no-repeat",
              backgroundPosition: "100% 20px",
              backgroundSize: "155px",
            }}
          >
            <div className="mainbalance">
              <h2 className="md:text-2xl text-[11px] sm:font-semibold mb-2 flex items-center gap-2 text-jacarta-700 dark:text-white">
                Total Assets (USDT)
                <span
                  className="cursor-pointer"
                  onClick={() => setShowMainBalance(!showMainBalance)}
                >
                  {showMainBalance ? (
                    <GoEyeClosed size={13} />
                  ) : (
                    <GoEye size={13} />
                  )}
                </span>
              </h2>

              <p className="md:text-2xl text-[20px] font-semibold text-accent mb-0">
                {showMainBalance ? data?.mainbalance?.toFixed(2) ?? 0 : "X.XX"}{" "}
                <span className="text-[16px]"> MTHT </span>
              </p>

              <p className="text-[12px] text-jacarta-500 dark:text-jacarta-300 font-semibold">
                $
                {showMainBalance
                  ? data?.mainbalanceamount?.toFixed(1) ?? 0
                  : "X.XX"}
              </p>
            </div>

            <div className="depositwrewardrapper text-end flex justify-end items-center mt-2">
              <Button
                text="Deposit"
                className="flex bg-accent shadow-accent-volume transition-all hover:bg-accent-dark items-center gap-2 font-semibold rounded-full px-6 text-sm"
                // onClick={() => router.push("/user/deposit")}
                onClick={() => router.push("#")}
              />
            </div>
          </div>

          {/* CARDS (Original logic + styling from second file) */}
          <div className="grid grid-cols-2 md:gap-2 gap-y-3 custom-bg-pair">
            <Card
              title="Today Staking"
              reward={data?.todayStakingReward?.toFixed(2) ?? 0}
              href="/user/staking"
              rewardAmount={data?.todayStakingRewardamount?.toFixed(2) ?? 0}
              tooltext="Today Staking"
              cardbg={cardbg1.src}
            />
 
            <Card
              title="Today Affiliate"
              reward={data?.todayAffiliateReward?.toFixed(2) ?? 0}
              rewardAmount={data?.todayAffiliateRewardamount?.toFixed(2) ?? 0}
              tooltext="Today Affiliate"
              cardbg={cardbg2.src}
            />

            <Card
              title="Total Affiliate"
              reward={data?.alltimeaffiliate?.toFixed(2) ?? 0}
              rewardAmount={data?.alltimeaffiliateamount?.toFixed(2) ?? 0}
              tooltext="Total Affiliate"
              cardbg={cardbg3.src}
            />

            <Card
              title="Total Staking"
              reward={data?.alltimestaking?.toFixed(2) ?? 0}
              rewardAmount={data?.alltimestakingamount?.toFixed(2) ?? 0}
              tooltext="Total Staking"
              cardbg={cardbg4.src}
            />
          </div>

          {/* MENUS */}
          <div className="px-4 sm:my-7 my-5">
            <div className="text-white grid grid-cols-3 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
              {AppMenus?.primary?.map((item, key) => (
                <Link href={item.href} key={key} className="text-center mb-3">
                  <div className="flex flex-col items-center">
                    <div className="relative sm:mb-0 mb-1 rounded-xl sm:p-8 p-5">
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        className="rounded-md object-contain md:max-w-[40px] max-w-[30px] mx-auto"
                      />
                    </div>
                    <div className="md:text-sm text-[14px] font-normal leading-tight text-center max-w-[75%] mx-auto text-jacarta-700 dark:text-white">
                      {item.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* MINI BANNERS */}
          <div className="grid grid-cols-2 gap-4 mt-4 md:px-3">
            <div className="relative w-full h-[200px] rounded-lg overflow-hidden">
              <BannerCarousel notbanner disableRounded images={LeftBanners} />
            </div>
            <div className="relative w-full h-[200px] rounded-lg overflow-hidden">
              <BannerCarousel notbanner disableRounded images={RightBanners} />
            </div>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex flex-wrap mt-6 md:px-2.5">
            {SocialMenus?.map((menu, key) => (
              <GameCard
                key={key}
                href={menu.href}
                title={menu.title}
                icon={menu.icons}
              />
            ))}
          </div>

          {/* SECONDARY MENUS */}
          <div className="px-4 sm:my-7 my-5">
            <div className="text-white grid grid-cols-3 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
              {AppMenus?.secondary?.map((item, key) => (
                <Link href={item.href} key={key} className="text-center mb-3">
                  <div className="flex flex-col items-center">
                    <div className="relative sm:mb-0 mb-1 rounded-xl sm:p-8 p-5">
                      <Image
                        src={item.src}
                        alt={item.name}
                        fill
                        className="rounded-md object-contain md:max-w-[40px] max-w-[30px] mx-auto"
                      />
                    </div>
                    <div className="md:text-sm text-[14px] font-normal leading-tight text-center max-w-[75%] mx-auto text-jacarta-700 dark:text-white">
                      {item.name}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
