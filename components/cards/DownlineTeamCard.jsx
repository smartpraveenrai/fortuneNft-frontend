'use client';

import React, { useState } from 'react';
import { useFetchCustomerStaking } from '@/services/authService';
import Image from 'next/image';
import Link from 'next/link';
import { getRankDetails } from '@/utlis';
import { UPLOAD_URL } from '@/libs/api/const';

const DownlineTeamCard = ({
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

  // Fetch only when details are open
  const { data: stakingData } = useFetchCustomerStaking(
    showDetails ? customerId : undefined
  );
  //console.log("customerid", customerId)
  const rankDetails = rank ? getRankDetails(rank) : null;

  const toggleDetails = () => {
    setShowDetails(!showDetails);
  };

  return (
    <div className="border dark:border-jacarta-600 border-jacarta-100 rounded-md mb-2 bg-jacarta-50 dark:bg-jacarta-700 ">
      <div className="grid grid-cols-2 px-4 py-2 cursor-pointer">
        <div>
          <span className="inline-block w-6 h-6 bg-white rounded-full content-center text-[#08155e] font-bold text-[14px] text-center mr-3">
            {count}
          </span>

          <span className="text-[12px] font-bold" onClick={toggleDetails}>
            {name}
          </span>
        </div>

        <div className="text-end">
          <Link href={`/user/downline/${customerId}`}>
            <span className="bg-accent text-white  rounded-full font-bold text-[12px] px-3 py-1">
              View Team
            </span>
          </Link>

          <span className="text-[12px] px-3 py-1 rounded-sm font-bold">
            Level: {level}
          </span>
        </div>
      </div>

      {showDetails && (
        <div className="relative pt-3 text-[10px] px-4 py-2 space-y-1 border dark:border-jacarta-600 border-jacarta-100 rounded-md bg-jacarta-50 dark:bg-jacarta-700 text-jacarta-700 dark:text-white">
          <div className="relative flex justify-between items-center">
            <div className="space-y-1">
              <div className="space-y-1 text-sm font-bold">
                <div>
                  Total Staking:{' '}
                  {stakingData ? stakingData.data.totalActiveAmount : 0} MTHT
                </div>
              </div>

              {rank && (
                <div className="absolute right-4 top-2 text-center">
                  {rankimage && (
                    <Image
                      className="mx-auto"
                      src={`${UPLOAD_URL}/uploads/${rankimage}`}
                      alt={rank}
                      height={35}
                      width={35}
                    />
                  )}
                  {/* <div>{rank}</div> */}
                </div>
              )}


              <div>Email: {email}</div>
              <div>Phone: {phone}</div>
              <div>Sponsor: {sponsor}</div>

              <div className="absolute right-0 bottom-1 bg-accent text-white rounded-full px-2 py-0.5">
                Join Date: {joinDate}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DownlineTeamCard;
