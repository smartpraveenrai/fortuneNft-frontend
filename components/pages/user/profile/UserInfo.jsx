import Image from "next/image";
// import aiavatar from "/public/img/user_placeholdeer.png";
import { FaCopy } from "react-icons/fa";
import { BASE_URL, NEXT_APP_BASE_URL, UPLOAD_PATH_URL } from "@/libs/api/const";
import moment from "moment";
import { copyToClipboard, maskEmail, maskWallet } from "@/utlis";
// import Avatar from "../ui/common/Avtar";
import { FiEdit2 } from "react-icons/fi";
import { MdOutlineHandshake, MdDownload } from "react-icons/md";
import Link from "next/link";
import { FaRegCopy } from "react-icons/fa6";
import ProfileChart from "./ProfileChart";
import { getRankDetails } from "@/utlis";
import ProfileCard from "./ProfileCard";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import Avatar from "@/components/common/ui/Avatar";
import CopyToClipboard from "@/utlis/AddClipboard";
import tippy from "tippy.js";

export const UserInfo = (props) => {
  const { data, totalDownline, userWallet } = props;

  const downloadCardRef = useRef(null);

  const rankDetails = data?.rank ? getRankDetails(data.rank) : null;

  const handleDownload = async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));

    try {
      if (downloadCardRef.current) {
        await downloadCardRef.current.downloadImage();
      }
    } catch (error) {
      console.error("Download failed:", error);
    }
  };
  const [loved, setLoved] = useState();

  useEffect(() => {
    tippy("[data-tippy-content]");
    new CopyToClipboard();
  }, []);

  console.log("UserInfo data:", userWallet);


  return (
    <div className="container mx-auto ">
      {/* <div
        className="bg-no-repeat bg-cover bg-center min-h-[250px] relative"
        style={{ backgroundImage: "url(/images/profilebg.png)" }}
      >
        <div
          onClick={handleDownload}
          className="cursor-pointer bg-jacarta-50 dark:bg-jacarta-700 hover:bg-jacarta-50 dark:bg-jacarta-700/90 transition-all duration-200 rounded-lg px-3.5 py-2.5 flex items-center gap-2 text-black justify-center bio text-md text-center my-5 max-w-[320px] mx-auto absolute right-3 -top-1"
        >
          <MdDownload size={24} className="text-yellow-500" />
        </div>
      </div> */}

      <div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <figure className="relative">
          <Link
            href="/user/editprofile"
            className="bg-jacarta-50 dark:bg-jacarta-600 flex items-center justify-center rounded-full w-9 h-9 absolute top-[1%] left-[48%] translate-x-[100%] z-10"
          >
            <FiEdit2 className=" dark:text-jacarta-300 cursor-pointer text-xl" />
          </Link>
          <Image
            width={138}
            height={138}
            src={`${UPLOAD_PATH_URL}${data.profileimage}`}
            alt="collection avatar"
            className="rounded-xl border-[5px] border-white dark:border-jacarta-600"
          />
          <div
            onClick={handleDownload}
            className="cursor-pointer bg-jacarta-50 dark:bg-accent hover:bg-jacarta-50  dark:hover:bg-accent-lighter  transition-all duration-200 rounded-lg px-1.5 py-1 flex items-center gap-2 text-black justify-center bio text-md text-center my-5 max-w-[320px] mx-auto absolute -right-2  -bottom-6"
          >
            <MdDownload size={16} className="text-white hover:text-jacarta-500" />
          </div>
          {/* <div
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
          </div> */}
        </figure>
      </div>


      <div className="container">
        <div className="text-center">
          <h2 className="mb-2 font-display text-4xl font-medium text-jacarta-700 dark:text-white">
            <strong>
              {data?.firstName} {data?.lastName}
            </strong>
          </h2>
          <div className=" text-center  inline-flex w-auto mx-auto rounded-full border border-jacarta-100 bg-white py-1.5 px-4 dark:border-jacarta-600 dark:bg-jacarta-700">
            <span className="text-jacarta-400">
              {/* Useremail@email.com */}
              {data?.emailAddress}
            </span>
          </div>

          {data?.rank && data?.rankimage && (
            <div className="rank w-[160px] flex items-center justify-end gap-x-5 max-w-[160px] mx-auto px-4 py-3 mt-2 rounded-full relative">
              {/* // <div className="badgeicon absolute -top-9 left-0 w-[125px] h-[125px] text-center"> */}
              <Image
                src={`${UPLOAD_PATH_URL}/uploads/${data.rankimage}`}
                alt={data.rankimage}
                height={500}
                width={500}
              />
              {/* // </div> */}

            </div>
          )}

          <div style={{ position: "absolute", left: "-9999px" }}>

            <ProfileCard
              ref={downloadCardRef}
              user={userWallet}
            />
          </div>

          {/* <div className="mb-0 inline-flex items-center justify-center rounded-full border border-jacarta-100 bg-jacarta-50 dark:bg-jacarta-700 py-2 px-4 dark:border-jacarta-600 dark:bg-jacarta-700 max-w-[20rem] w-full">

              <button
                className="flex items-center  gap-1.5 justify-center js-copy-clipboard max-w-[15rem] w-full select-none overflow-hidden text-ellipsis whitespace-nowrap dark:text-jacarta-200"
                data-tippy-content="Copy"
              >

                <MdOutlineHandshake size={26} />
                Sponsor :
                <span className="font-semibold">
                  {data?.sponsorfirstname} {data?.sponsorlastname}
                </span>
              </button>
            </div> */}
        </div>
      </div>

      <div className="row" style={{ padding: "20px" }}>
        <div className="col-12 w-full">
          <div className="max-w-[600px] mx-auto relative text-slate-200 -mt-30 overflow-x-hidden">
            {/* Hidden Download Card */}

            {/* Wallet + Referral */}
            <div className="grid grid-cols-2 items-center gap-x-3.5 mb-16 mt-4 mx-auto">
              <div className="relative bg-jacarta-50 dark:bg-jacarta-700 px-3 py-5 flex items-center border dark:border-jacarta-600 border-jacarta-100 rounded-lg">
                <div className="wallethead min-w-[135px] absolute -top-3 left-1/2 -translate-x-1/2 text-[12px] sm:text-sm text-center font-bold bg-jacarta-50 dark:bg-jacarta-700 py-1 px-2 rounded text-jacarta-700 dark:text-white dark:border-jacarta-500 border-jacarta-100 border">
                  Wallet Address
                </div>

                <div className="text-jacarta-700 dark:text-white overflow-hidden text-[14px] sm:text-md font-medium truncate mx-auto">
                  {maskWallet(data?.walletAddress ?? "")}
                </div>

                <div className="bg-jacarta-50 dark:bg-jacarta-700 border dark:border-jacarta-500 border-jacarta-100 p-2 rounded-full text-black absolute -bottom-[14px] left-1/2 -translate-x-1/2 cursor-pointer">
                  <FaRegCopy
                    className="text-jacarta-700 dark:text-white"
                    size={18}
                    onClick={() => copyToClipboard(data?.walletAddress ?? "")}
                  />
                </div>
              </div>

              <div className="relative">
                <div className="copy-text flex items-center relative  bg-[rgba(255,255,255,0.05)]">
                  <div className="label min-w-[135px] sm:text-sm text-[12px] border  dark:border-jacarta-500 border-jacarta-100 font-bold absolute -top-3 left-1/2 -translate-x-1/2 bg-jacarta-50 dark:bg-jacarta-700 py-1 px-2 rounded text-center text-jacarta-700 dark:text-white">
                    Refer & Earn
                  </div>

                  <input
                    type="text"
                    className="bg-jacarta-50 dark:bg-jacarta-700 dark:border-jacarta-600 border-jacarta-100 flex-1 px-3 py-5 rounded-lg text-[14px] sm:text-md text-jacarta-700 dark:text-white truncate font-medium"
                    value={`${NEXT_APP_BASE_URL}/register/${data?.customerCode}`}
                    readOnly
                  />

                  <button
                    onClick={() =>
                      copyToClipboard(
                        `${NEXT_APP_BASE_URL}/register/${data?.customerCode}`
                      )
                    }
                    className="bg-jacarta-50 dark:bg-jacarta-700 border dark:border-jacarta-500 border-jacarta-100 p-2 rounded-full text-jacarta-700 dark:text-white absolute -bottom-[14px] left-1/2 -translate-x-1/2 cursor-pointer"
                  >
                    <FaRegCopy size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Community Stats */}
            <div className="bottom dark:text-jacarta-300 bg-jacarta-50 dark:bg-jacarta-700 mt-[125px] px-[10px] py-4.5 border-b-2 dark:border-jacarta-600 border-jacarta-100 mx-auto relative">
              <div className="grid grid-cols-3">
                <div className="text-center">
                  <h4 className="text-2xl text-accent mb-2">
                    <strong>{totalDownline}</strong>
                  </h4>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Community
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Users
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-2xl text-accent mb-2">
                    <strong>{data?.directusers ?? 0}</strong>
                  </h4>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Direct
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Users
                  </div>
                </div>

                <div className="text-center">
                  <h4 className="text-2xl text-accent mb-2">
                    <strong>{data?.leveleligibility || 1}</strong>
                  </h4>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Level
                  </div>
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Eligibility
                  </div>
                </div>

                <div className="text-center absolute -top-[3.9rem] left-1/2 -translate-x-1/2 w-[275px] bg-jacarta-100 dark:bg-jacarta-600 rounded-t-[8px] pt-2 pb-1">
                  <div className="text-[12px] sm:text-[14px] font-medium">
                    Total Community Staking
                  </div>
                  <h4 className="text-lg text-accent">
                    <strong>
                      {data?.totalcommunitystaking?.toFixed(2) || 0} MTHT
                    </strong>
                  </h4>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="dark:text-jacarta-300 py-8 px-4 flex flex-col items-center">
              {data.legs.length > 0 && (
                <div className="rounded-full flex items-center justify-center text-sm w-full">
                  <ProfileChart
                    data={data.legs}
                    // powerLeg={{
                    //   tokens: data.powerLeg?.tokens || "0",
                    //   amount: data.powerLeg?.amount || "0",
                    // }}
                    // otherLegsInfo={{
                    //   tokens: data.otherLegsInfo?.totalTokens || "0",
                    //   amount: data.otherLegsInfo?.totalAmount || "0",
                    // }}
                    powerLeg={{
                      tokens: Number(data.powerLeg?.tokens ?? 0),
                      amount: Number(data.powerLeg?.amount ?? 0),
                    }}
                    otherLegsInfo={{
                      tokens: Number(data.otherLegsInfo?.totalTokens ?? 0),
                      amount: Number(data.otherLegsInfo?.totalAmount ?? 0),
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
