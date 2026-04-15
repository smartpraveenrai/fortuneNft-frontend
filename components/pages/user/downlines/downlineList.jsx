"use client";
import React, { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

// Corrected UI/Common Imports
import Loader from "@/components/common/ui/Loader";
import Button from "@/components/common/ui/input/Button";

// import DownlineTeamCard from "../cards/DownlineTeamCard";
import ProfileChart from "../profile/ProfileChart";

import { dateTimeFormat } from "@/utlis";
import { useFetchCustomerDownlineList } from "@/services/customerService";
import { useFetchAuthprofile, useFetchCustomerList } from "@/services/authService";
import DownlineTeamCard from "@/components/cards/DownlineTeamCard";
// import DownlineTeamCard from "@/components/cards/DownlineTeamCard";

export default function DownlineList({ custId }) {

  const [params, setParams] = useState({
    name: "",
    email: "",
    level: "",
    customerId: custId,
    page: 1,
    limit: 10,
  });

  const debouncedQuery = useDebounce(params, 500);

  const {
    data: teamDownList,
    isLoading: isLoadingTeamList,
    refetch: refetchDownTeamList,
  } = useFetchCustomerDownlineList(debouncedQuery);

  const handleSearch = (name) =>
    setParams((current) => ({ ...current, name }));

  const handleLevelChange = (level) =>
    setParams((current) => ({ ...current, level }));

  const handleLoadMore = (limit) =>
    setParams((current) => ({ ...current, limit }));

  useEffect(() => {
    refetchDownTeamList();
  }, [debouncedQuery]);

  return (
    <div className="container mx-auto mt-6 p-5">
      <div className="row mb-4">
        <div className="col-12 mb-3">
          <h3 className="text-xl font-semibold text-slate-200">My Community</h3>
          {/* <small className="text-gray-300">The Talent Powering Our Success</small> */}
        </div>
      </div>

      {/* Summary Boxes */}
      <div className="bottom dark:text-jacarta-300 bg-jacarta-50 dark:bg-jacarta-700 mt-[125px] px-[10px] py-4.5 border-b-2 dark:border-jacarta-600 border-jacarta-100 mx-auto relative">
        <div className="grid grid-cols-3">
          <div className="text-center">
            <h4 className="text-2xl text-accent mb-2">
              <strong>{teamDownList?.totalCount}</strong>
            </h4>
            <div className="text-sm font-medium ">Community</div>
            <div className="text-sm font-medium ">Users</div>
          </div>

          <div className="text-center">
            <h4 className="text-2xl text-accent mb-2">
              <strong>{teamDownList?.directusers ?? "0"}</strong>
            </h4>
            <div className="text-sm font-medium ">Direct</div>
            <div className="text-sm font-medium ">Users</div>
          </div>

          <div className="text-center">
            <h4 className="text-2xl text-accent mb-2">
              <strong>{teamDownList?.leveleligibility || 1}</strong>
            </h4>
            <div className="text-sm font-medium ">Level</div>
            <div className="text-sm font-medium ">Eligibility</div>
          </div>

          <div className="text-center absolute -top-[3.9rem] left-1/2 -translate-x-1/2 w-[275px] bg-jacarta-100 dark:bg-jacarta-600 rounded-t-[8px] pt-2 pb-1">
            <div className="text-sm font-medium ">
              Total Community Staking
            </div>
            <h4 className="text-lg text-accent">
              <strong>
                {teamDownList?.totalcommunitystaking?.toFixed(2) || 0} MTHT
              </strong>
            </h4>
          </div>
        </div>
      </div>

      {/* Profile Chart */}
      {teamDownList?.legs?.length > 0 && (
        <div className="rounded-full flex items-center justify-center text-sm w-full mt-4">
          <ProfileChart
            data={teamDownList.legs}
            powerLeg={{
              tokens: teamDownList.powerLeg?.tokens || 0,
              amount: teamDownList.powerLeg?.amount || 0,
            }}
            otherLegsInfo={{
              tokens: teamDownList.otherLegsInfo?.totalTokens || 0,
              amount: teamDownList.otherLegsInfo?.totalAmount || 0,
            }}
          />
        </div>
      )}

      {/* Search + Level Filter */}
      <div className="row mb-4 flex sm:items-center gap-4 mt-6">
        <div className="col-8 basis-2/3">
          <input
            type="text"
            name="name"
            className="form-control text-white w-full border border-gray-300 rounded px-3 py-2.5 text-sm"
            placeholder="Search by name, email, phone number etc"
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        <div className="col-4 basis-1/3">
          <select
            name="level"
            className="form-control text-jacarta-700 dark:text-white bg-jacarta-50 dark:bg-jacarta-600 w-full border border-gray-600 rounded px-3 py-2.5 text-sm"
            onChange={(e) => handleLevelChange(e.target.value)}
          >
            <option value="" disabled>Select Level (1–15)</option>
            <option value="">All</option>

            {[...Array(15)].map((_, i) => (
              <option key={i} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Downline List */}
      <div>
        {isLoadingTeamList ? (
          <Loader />
        ) : teamDownList?.data?.length > 0 ? (
          teamDownList.data.map((dt, key) => (
            <DownlineTeamCard
              key={key}
              count={key + 1}
              customerId={dt.customerId}
              name={`${dt.firstName} ${dt.lastName}`}
              level={dt.level}
              email={dt.emailAddress}
              phone={dt.phoneNumber}
              sponsor={dt.sponsor?.firstName}
              rank={dt.rank}
               rankimage={dt.rankimage}
              joinDate={dateTimeFormat(dt.joinDate)}
            />
          ))
        ) : (
          <p className="text-center text-white py-4">No Team Found</p>
        )}
      </div>

      {/* Load More */}
      {teamDownList?.totalCount > params.limit && (
        <div className="text-center relative">
          <Button
            text=""
            className="loadmorebtn loadmore relative"
            disableStyle
            onClick={() => handleLoadMore(params.limit + 10)}
          >
            <span className="circle" aria-hidden="true">
              <span className="icon arrow"></span>
            </span>
            <span className="bg-accent shadow-accent-volume transition-all hover:bg-accent-dark items-center gap-2 font-semibold rounded-full px-6 py-2.5 text-sm">Load More</span>
          </Button>
        </div>
      )}
    </div>
  );
}
