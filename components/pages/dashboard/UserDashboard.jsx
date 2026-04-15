"use client";
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import Banner from "@/components/pages/user/Banner";
import Collcetions from "@/components/pages/user/Collcetions";
import Profile from "@/components/pages/user/ProfileOuter";

// Images
import dashbgimg from "public/images/dashmainbg.png";
import cardbg2 from "public/images/toadyaffiliatebg.svg";
import cardbg1 from "public/images/todaystakingbg.svg";
import cardbg3 from "public/images/totalaffiliatebg.svg";
import cardbg4 from "public/images/totalstakingbg.svg";
import { useState } from "react";

// Correct UI imports
import Button from "@/components/common/ui/input/Button";
import Card from "@/components/cards/Card";

// Icons
import { GoEye, GoEyeClosed } from "react-icons/go";

// Services
import { useFetchCustomerWallet } from "@/services/customerService";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { AppMenus } from "@/app/config/constants";
import Link from "next/link";
import { useFetchAuthprofile } from "@/services/authService";
import Socials from "@/components/footer/Socials";
import { UPLOAD_PATH_URL } from "@/libs/api/const";



export default function UserPage() {

  const [showMainBalance, setShowMainBalance] = useState(true);
  const router = useRouter();

  const { data: userData, isauthLoading, refetchauth } = useFetchAuthprofile();
  console.log("check data", userData);

  const { data, isLoading, refetch } = useFetchCustomerWallet();


  return (
    <>
      {/* <Header3 /> */}
      <Banner />
      {/* <Profile /> */}
      <div className="conatiner relative">
        <div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <figure className="relative">
            {userData?.data?.profileimage && (
              <Image
                width={138}
                height={138}
                src={`${UPLOAD_PATH_URL}${userData?.data?.profileimage}`}
                alt="profile"
                className="rounded-xl border-[5px] border-white dark:border-jacarta-600"
              />
            )}
            <div
              className="absolute -right-3 bottom-0 flex h-6 w-6 items-center justify-center rounded-full border-2 dark:border-jacarta-600 border-jacarta-100 bg-green dark:border-jacarta-600"
              data-tippy-content="Verified Collection"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                className="h-[.875rem] w-[.875rem] fill-white"
              >
                <path fill="none" d="M0 0h24v24H0z"></path>
                <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path>
              </svg>
            </div>
          </figure>
        </div>
      </div>

      <div className="container mt-16 px-8">
        {/* MAIN BALANCE — updated styles */}
        <div className="grid  my-7 sm:px-5 px-0 py-7 rounded-2.5xl ">
          <h2 className="mb-2 font-display text-4xl font-medium text-jacarta-700 dark:text-white text-center">
            <strong>
              {/* SAD DUCKS */}
              {userData?.data?.firstName} {userData?.data?.lastName}
            </strong>
          </h2>
          <div className=" text-center mb-16 w-auto mx-auto rounded-full border border-jacarta-100 bg-white py-1.5 px-4 dark:border-jacarta-600 dark:bg-jacarta-700">
            <span className="text-jacarta-400">
              {/* Useremail@email.com */}
              {userData?.data?.emailAddress}
            </span>
          </div>
          <div className="mainbalance">
            <h2 className="md:text-2xl justify-center text-[14px] sm:font-semibold  flex items-center gap-2 text-jacarta-700 dark:text-jacarta-300">
              Total Assets (USDT)
              <span
                className="cursor-pointer"
                onClick={() => setShowMainBalance(!showMainBalance)}
              >
                {showMainBalance ? (
                  <GoEye size={13} />
                ) : (
                  <GoEyeClosed size={13} />
                )}
              </span>
            </h2>

            <p className="md:text-2xl text-5xl text-center font-semibold text-accent mb-0">
              {showMainBalance ? data?.mainbalance?.toFixed(2) ?? 0 : "X.XX"}{" "}
              <span className="text-[16px]"> MTHT </span>
            </p>

            <p className="text-[14px] text-center text-jacarta-500 dark:text-jacarta-300 font-semibold">
              $
              {showMainBalance
                ? data?.mainbalanceamount?.toFixed(1) ?? 0
                : "X.XX"}
            </p>
          </div>
        </div>

        {/* MENUS */}
        <div className="px-4 sm:my-7 my-5">
          <div className="text-white grid grid-cols-5 lg:grid-cols-6 sm:gap-4 gap-x-4 sm:py-4 rounded-xl mb-7">
            {AppMenus?.primary?.map((item, key) => (
              <Link href={item.href} key={key} className="text-center mb-3">
                <div className="flex flex-col items-center">
                  <div className="relative sm:mb-0 mb-1 rounded-xl sm:p-8 p-6 border border-jacarta-100 bg-white transition-shadow hover:shadow-lg dark:border-jacarta-600 dark:bg-jacarta-700 hover:bg-accent dark:hover:bg-accent group">
                    <Image
                      src={item.src}
                      alt={item.name}
                      fill
                      className="rounded-md object-contain md:max-w-[35px] max-w-[25px] mx-auto invert dark:filter-none  group-hover:filter-none"
                    />
                  </div>
                  <div className="md:text-sm mt-1  text-[11px] text-center font-semibold leading-tight mx-auto text-jacarta-700 dark:text-white">
                    {item.name}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CARDS (Original logic + styling from second file) */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-2 gap-y-3 custom-bg-pair">
          <Card
            title="Daily NFT Yield"
            reward={data?.todayStakingReward?.toFixed(2) ?? 0}
            href="/user/staking"
            rewardAmount={data?.todayStakingRewardamount?.toFixed(2) ?? 0}
            // tooltext="Today Staking"
            cardimg={"/images/stakeicon.svg"}
            // cardbg={cardbg1.src}
          />

          <Card
            title="Daily Community NFT Yield"
            reward={data?.todayAffiliateReward?.toFixed(2) ?? 0}
            rewardAmount={data?.todayAffiliateRewardamount?.toFixed(2) ?? 0}
            cardimg={"/images/communityreward.svg"}
            // tooltext="Today Affiliate"
            // cardbg={cardbg2.src}
          />

          <Card
            title="Lifetime NFT Reward"
            reward={data?.alltimestaking?.toFixed(2) ?? 0}
            rewardAmount={data?.alltimestakingamount?.toFixed(2) ?? 0}
            cardimg={"/images/nftreward.svg"}
            // tooltext="Total Affiliate"
            // cardbg={cardbg3.src}
          />

          <Card
            title="Lifetime Community NFT Reward"
            reward={data?.alltimeaffiliate?.toFixed(2) ?? 0}
            rewardAmount={data?.alltimeaffiliateamount?.toFixed(2) ?? 0}
            cardimg={"/images/nftcommunityreward.svg"}
            tooltext="Total Staking"
            // cardbg={cardbg4.src}
          />
        </div>
      </div>
      <div className="flex items-center justify-center my-12">
        <div className="inline-flex mx-auto space-x-5 justify-center dark:border-jacarta-300 border-jacarta-400 p-3 px-6 border rounded-full">
          {/* <Socials /> */}

          <Link href={"#"}>
            <svg
              id="fi_5968958"
              className="h-5 w-5 fill-jacarta-300 group-hover:fill-accent dark:group-hover:fill-white"
              enable-background="new 0 0 1226.37 1226.37"
              viewBox="0 0 1226.37 1226.37"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="m727.348 519.284 446.727-519.284h-105.86l-387.893 450.887-309.809-450.887h-357.328l468.492 681.821-468.492 544.549h105.866l409.625-476.152 327.181 476.152h357.328l-485.863-707.086zm-144.998 168.544-47.468-67.894-377.686-540.24h162.604l304.797 435.991 47.468 67.894 396.2 566.721h-162.604l-323.311-462.446z"></path>
            </svg>
          </Link>

          <Link href={"#"}>
            <svg
              viewBox="0 -62 524 524"
              fill="#fff"
              className="h-5 w-5 fill-jacarta-300 group-hover:fill-accent dark:group-hover:fill-white"
              xmlns="http://www.w3.org/2000/svg"
              id="fi_1077046"
            >
              <path d="m334.808594 170.992188-113.113282-61.890626c-6.503906-3.558593-14.191406-3.425781-20.566406.351563-6.378906 3.78125-10.183594 10.460937-10.183594 17.875v122.71875c0 7.378906 3.78125 14.046875 10.117188 17.832031 3.308594 1.976563 6.976562 2.96875 10.652344 2.96875 3.367187 0 6.742187-.832031 9.847656-2.503906l113.117188-60.824219c6.714843-3.613281 10.90625-10.59375 10.9375-18.222656.027343-7.628906-4.113282-14.640625-10.808594-18.304687zm-113.859375 63.617187v-91.71875l84.539062 46.257813zm0 0"></path>
              <path d="m508.234375 91.527344-.023437-.234375c-.433594-4.121094-4.75-40.777344-22.570313-59.421875-20.597656-21.929688-43.949219-24.59375-55.179687-25.871094-.929688-.105469-1.78125-.203125-2.542969-.304688l-.894531-.09375c-67.6875-4.921874-169.910157-5.5937495-170.933594-5.59765575l-.089844-.00390625-.089844.00390625c-1.023437.00390625-103.246094.67578175-171.542968 5.59765575l-.902344.09375c-.726563.097657-1.527344.1875-2.398438.289063-11.101562 1.28125-34.203125 3.949219-54.859375 26.671875-16.972656 18.445312-21.878906 54.316406-22.382812 58.347656l-.058594.523438c-.152344 1.714844-3.765625 42.539062-3.765625 83.523437v38.3125c0 40.984375 3.613281 81.808594 3.765625 83.527344l.027344.257813c.433593 4.054687 4.746093 40.039062 22.484375 58.691406 19.367187 21.195312 43.855468 24 57.027344 25.507812 2.082031.238282 3.875.441406 5.097656.65625l1.183594.164063c39.082031 3.71875 161.617187 5.550781 166.8125 5.625l.15625.003906.15625-.003906c1.023437-.003907 103.242187-.675781 170.929687-5.597657l.894531-.09375c.855469-.113281 1.816406-.214843 2.871094-.324218 11.039062-1.171875 34.015625-3.605469 54.386719-26.019532 16.972656-18.449218 21.882812-54.320312 22.382812-58.347656l.058594-.523437c.152344-1.71875 3.769531-42.539063 3.769531-83.523438v-38.3125c-.003906-40.984375-3.617187-81.804687-3.769531-83.523437zm-26.238281 121.835937c0 37.933594-3.3125 77-3.625 80.585938-1.273438 9.878906-6.449219 32.574219-14.71875 41.5625-12.75 14.027343-25.847656 15.417969-35.410156 16.429687-1.15625.121094-2.226563.238282-3.195313.359375-65.46875 4.734375-163.832031 5.460938-168.363281 5.488281-5.082032-.074218-125.824219-1.921874-163.714844-5.441406-1.941406-.316406-4.039062-.558594-6.25-.808594-11.214844-1.285156-26.566406-3.042968-38.371094-16.027343l-.277344-.296875c-8.125-8.464844-13.152343-29.6875-14.429687-41.148438-.238281-2.710937-3.636719-42.238281-3.636719-80.703125v-38.3125c0-37.890625 3.304688-76.914062 3.625-80.574219 1.519532-11.636718 6.792969-32.957031 14.71875-41.574218 13.140625-14.453125 26.996094-16.054688 36.160156-17.113282.875-.101562 1.691407-.195312 2.445313-.292968 66.421875-4.757813 165.492187-5.464844 169.046875-5.492188 3.554688.023438 102.589844.734375 168.421875 5.492188.808594.101562 1.691406.203125 2.640625.3125 9.425781 1.074218 23.671875 2.699218 36.746094 16.644531l.121094.128906c8.125 8.464844 13.152343 30.058594 14.429687 41.75.226563 2.558594 3.636719 42.171875 3.636719 80.71875zm0 0"></path>
            </svg>
          </Link>

          <Link href={"#"}>
            <svg
              id="fi_2582606"
              fill="#fff"
              className="h-5 w-5 fill-jacarta-300 group-hover:fill-accent dark:group-hover:fill-white"
              enable-background="new 0 0 511.981 511.981"
              height="512"
              viewBox="0 0 511.981 511.981"
              width="512"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="m504.143 55.033c-6.249-7.672-15.628-11.898-26.412-11.898-5.818 0-11.982 1.218-18.32 3.619l-433.455 164.23c-23.047 8.734-26.149 21.881-25.947 28.94.201 7.024 4.012 19.878 27.21 27.298l91.925 33.687 48.447 110.897c4.87 15.338 15.046 26.098 28.034 29.588 2.994.805 6.051 1.201 9.13 1.201 10.548 0 21.348-4.645 30.675-13.405l40.138-37.71 97.935 67.408c8.82 6.518 18.417 9.96 27.775 9.959 18.994-.001 34.143-13.905 38.594-35.423l70.891-342.863c2.913-14.091.562-26.708-6.62-35.528zm-354.534 240.671 125.091-67.081-87.18 79.969c-3.104 2.847-4.833 6.858-4.838 11.038-.006.154-.025.304-.026.458l-.301 50.572zm65.281 111.62c-.925.869-1.852 1.633-2.768 2.298l.367-61.561 37.791 26.012zm266.494-322.838-70.89 342.862c-.715 3.457-3.045 11.499-9.218 11.499-2.883 0-6.459-1.484-10.069-4.18-.155-.116-.312-.228-.471-.337l-107.969-74.315c-.015-.01-.03-.02-.044-.03l-61.044-42.017 161.255-147.916c5.572-5.111 6.469-13.57 2.092-19.736-4.376-6.166-12.658-8.11-19.321-4.537l-236.544 126.85-91.927-33.687c-.067-.025-.134-.049-.202-.073l433.009-164.061c3.649-1.383 6.196-1.673 7.69-1.673.741 0 2.531.082 3.149.842.793.973 1.791 4.282.504 10.509z"></path>
            </svg>
          </Link>

          <Link href={"#"}>
            <svg
              id="fi_3661391"
              enable-background="new 0 0 20 20"
              height="512"
              viewBox="0 0 20 20"
              width="512"
              fill="#fff"
              className="h-5 w-5 fill-jacarta-300 group-hover:fill-accent dark:group-hover:fill-white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g>
                <path d="m15 0h-10c-2.8 0-5 2.2-5 5v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5v-10c0-2.8-2.2-5-5-5zm3 15c0 1.7-1.3 3-3 3h-10c-1.7 0-3-1.3-3-3v-10c0-1.7 1.3-3 3-3h10c1.7 0 3 1.3 3 3z"></path>
                <path d="m10 5c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"></path>
                <circle cx="15" cy="5" r="1"></circle>
              </g>
            </svg>
          </Link>
        </div>
      </div>
    </>
  );
}