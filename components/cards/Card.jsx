"use client";

import React from "react";
import Link from "next/link";
// import HoverTooltip from "../ui/common/HoverTooltip";
// import infoicon from "../../../public/images/xclamation.webp";
import Image from "next/image";

const Card = ({ title, reward, rewardAmount, href, tooltext, cardbg, cardimg, badgebg }) => {
  return (
    <Link href={href ?? "#"} className="dashboardcard">
      <div className=" lg:px-7 px-3 min-h-[100px] relative block content-center rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700">
        <div className="flex items-center gap-3 justify-between">

          <div className="cardtitle mb-1 text-sm font-semibold  tracking-wider text-jacarta-700 dark:text-jacarta-300 flex items-center gap-2 ">
            <div className="w-[40px] h-[40px] border border-jacarta-100 bg-white transition-shadow hover:shadow-lg dark:border-jacarta-600 dark:bg-jacarta-700 rounded-full flex items-center justify-center ">
              <Image src={cardimg} alt="cardimg" width={25} height={25} className="invert dark:filter-none opacity-80 " />
            </div>
            <div className="max-w-[65%]">

              {title}
            </div>
            {/* <br /> */}
            {/* Reward */}
          </div>

          <div className="amtnprofit  min-w-[100px] text-end">
            <div className="amount lg:text-3xl text-md font-bold text-jacarta-700 dark:text-white">
              {reward}
              <span className="sm:text-[12px] text-[10px] font-normal"> MTHT</span>

              <p className="amount text-[11px] text-end text-jacarta-700 font-normal dark:text-white">

                ${rewardAmount} USDT
              </p>
            </div>

            {/* Tooltip Section (commented out as before)
          <Link href={"/user/mystaking"} className="flex items-start absolute right-2 top-2">
            <HoverTooltip text={tooltext}>
              <Image src={infoicon} width={22} height={22} alt="" />
            </HoverTooltip>
          </Link> */}
          </div>
        </div>



        <img
          src={cardbg}
          alt=""
          className="absolute right-2 bottom-1 w-[55px] dark:invert dark:opacity-80 opacity-75"
        />
      </div>
    </Link>
  );
};

export default Card;
