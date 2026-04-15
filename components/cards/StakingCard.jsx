import Image from "next/image";
import React from "react";
 //import { Logo, mthtImage } from "@/config/constants";

const StakingCard = ({ logoUrl, status, amount, date, time }) => {
  return (
    <div className="block rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700 dark:text-white text-jacarta-700  pr-2  relative">
      <div className="flex items-center justify-between mt-3 mb-1">
        <div className="stakename gap-.5 leading-4">
          <p className="text-[12px]">Total active</p>
          <p className="text-[12px]">Staking Amount</p>
        </div>

        <div className="text-end">
          {/* <div className="stakename flex items-center gap-2">
            <Image
              src={logoUrl && logoUrl != "" ? logoUrl : mthtImage}
              width={40}
              height={40}
              alt="img"
              priority
            />
            <span className="text-lg text-white">MTHT</span>
          </div> */}
          <div
            className={`status p-0.5 px-4 text-[9px] ${
              status === "expired" ? "bg-[#d13e5f] " : "bg-accent "
            } rounded-full mb-2 w-fit ms-auto absolute top-1 right-2 capitalize text-white`}
          >
            {status}
          </div>
          <div className="stakingamt text-md font-medium tracking-wider leading-4">
            {Number(amount || 0).toFixed(2)}
          </div>
          <div className="datentime flex items-center gap-8 absolute bottom-0.5 right-2.5 text-gray-300">
            <div className="text-[9px] date">{date}</div>
            <div className="text-[9px] time">{time}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const StakingPackageCard = (props) => {
  return (
    <div className="bg-[#29292f] text-white p-4 pr-1 rounded-md relative">
      <div className="flex items-center justify-between mt-3 mb-1">
        <div className="stakename flex items-center gap-2">
          <h6>Total active</h6>
          <h6>Staking Amount</h6>

          <span className="text-lg text-white">{props.packageName}</span>
        </div>

        <div className="text-end">
          <div
            onClick={
              props.handdePurchnage
                ? () => props.handdePurchnage(props._id)
                : () => {}
            }
            className="status p-0.5 px-4 text-xs bg-teal-500 rounded-full mb-2 w-fit ms-auto absolute top-1 right-4 cursor-pointer"
          >
            Purchase
          </div>

          <div className="stakingamt text-2xl font-medium tracking-wider">
            {props.depositAmount}
          </div>

          <div className="datentime flex items-center gap-10 absolute bottom-0.5 right-5">
            <div className="text-xs">
              Daily reward {props.dailyReward}
            </div>
            <div className="text-xs">
              Maximum reward expiryDays {props.maximumRewardExpiryDays}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StakingCard;
