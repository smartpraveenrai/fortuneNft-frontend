"use client";
import { useState } from "react";
// import { getRankDetails } from "@/utils";
import { useFetchCustomerStaking } from "@/services/authService";
import Link from "next/link";
import Image from "next/image";
import { getRankDetails } from "@/utlis";
import { UPLOAD_URL } from "@/libs/api/const";

const TeamdetailCard = ({
  customerId,
  count,
  name,
  level,
  email,
  phone,
  sponsor,
  joinDate,
  rank,
  rankimage
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const {
    data: stakingData,
    isLoading,
    isError,
  } = useFetchCustomerStaking(showDetails ? customerId : undefined);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  // const rankDetails = rank ? getRankDetails(rank) : null;

  return (
    <div className="border dark:border-jacarta-600 border-jacarta-100 rounded-md mb-2 bg-jacarta-50 dark:bg-jacarta-700 ">
      <div className="grid grid-cols-2 px-4 py-2 cursor-pointer">
        <div>
          <span className="inline-block w-6 h-6 bg-white rounded-full content-center dark:text-jacarta-300 font-bold text-[14px] text-center mr-3">
            {count}
          </span>

          <span className="text-[12px] dark:text-jacarta-300 font-bold" onClick={toggleDetails}>
            {name}
          </span>
        </div>

        <div className="text-end">
          <Link href={`/user/downline/${customerId}`}>
            <span className="bg-accent text-white rounded-full font-bold text-[12px] px-3 py-1">
              View Team
            </span>
          </Link>

          <span className="text-[12px] px-3 py-1 rounded-sm font-bold dark:text-jacarta-300">
            Level {level}
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="relative pt-3 text-[10px] px-4 py-2 space-y-1 border dark:border-jacarta-600 border-jacarta-100 rounded-md bg-jacarta-50 dark:bg-jacarta-700 text-jacarta-700 dark:text-white">
          <div className="text-sm font-bold my-2">
            Total Staking:{" "}
            {stakingData ? stakingData.data.totalActiveAmount : 0.0}
          </div>

          <div>Email : {email}</div>
          <div>Phone : {phone}</div>
          <div>Sponsor : {sponsor}</div>

          {rank && (
            <div className="absolute right-4 top-3 text-center">
              {rankimage && (
                <Image
                  className="mx-auto"
                  src={`${UPLOAD_URL}/uploads/${rankimage}`}
                  alt={rank}
                  height={35}
                  width={35}
                />
              )}
              <div>{rank}</div>
            </div>
          )}




          <div className="absolute right-4 bottom-3.5 bg-accent text-white rounded-full px-2 py-.5">
            Join Date: {joinDate}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamdetailCard;
