"use client";
import React, { useEffect, useState } from "react";

import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
import LogoLoader from "@/components/common/ui/LogoLoader";

import Image from "next/image";
import { UPLOAD_URL } from "@/libs/api/const";
import { formatDateTime } from "@/utlis";

import { useDebounce } from "@/hooks/useDebounce";
import {
  useFetchMyPackageList,
  useFetchStakingSummery,
} from "@/services/customerService";

const MyStaking = () => {
  const LIMIT = 4;

  const [status, setStatus] = useState("active");
  const [params, setParams] = useState({
    page: 1,
    limit: LIMIT,
    status: "active",
  });

  const [allPackages, setAllPackages] = useState([]);

  const debounce = useDebounce(params, 400);

  /* ===== STAKING SUMMARY API ===== */
  const {
    data: summary,
    isLoading: summaryLoading,
    refetch: refetchSummary,
  } = useFetchStakingSummery();

  // const summaryData = summary?.data;

  /* ===== STAKING LIST API ===== */
  const {
    data: mypackage,
    isLoading,
    refetch: refetchMyPackage,
  } = useFetchMyPackageList(params);

  /* ===== HANDLERS ===== */
  const handleStatusChange = (status) => {
    setStatus(status);
    setParams({
      page: 1,
      limit: LIMIT,
      status,
    });
    setAllPackages([]);
  };

  const onLoadMore = () => {
    if (params.page < mypackage?.totalPages) {
      setParams((prev) => ({ ...prev, page: prev.page + 1 }));
    }
  };

  /* ===== EFFECTS ===== */

  // append pagination data
  useEffect(() => {
    if (mypackage?.data) {
      setAllPackages((prev) => [...prev, ...mypackage.data]);
    }
  }, [mypackage?.data]);

  // refetch list on params change
  useEffect(() => {
    refetchMyPackage();
  }, [debounce]);

  // refetch summary when tab changes
  useEffect(() => {
    refetchSummary();
  }, [status]);

  return (
    <div className="container mx-auto mt-8 px-8">
      <PageTitle title="My Staking" />

      {/* ================= STAKING SUMMARY ================= */}
      {summaryLoading ? (
        <div className="mt-8">
          <LogoLoader />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 mb-12">
          {/* ACTIVE */}
          <div className="rounded-2xl border p-6 bg-white dark:bg-jacarta-700">
            <p className="text-sm text-jacarta-400">
                <span className="text-white font-medium">
              Active Staking Amount ({summary?.totalActivecount || 0})
              </span>
            </p>
            <p className="text-2xl font-bold text-green mt-2">
              {Number(summary?.totalActiveAmount || 0).toFixed(2)} MTHT
            </p>
          </div>

          {/* EXPIRED */}
          <div className="rounded-2xl border p-6 bg-white dark:bg-jacarta-700">
            <p className="text-sm text-jacarta-400">
               <span className="text-white font-medium">
              Expired Staking Amount ({summary?.expiredStakingcount || 0})
           </span>
            </p>

            <p className="text-2xl font-bold text-red mt-2">
              {Number(summary?.expiredStakingTotal || 0).toFixed(2)} MTHT
            </p>
          </div>
        </div>
      )}

      {/* ================= TAB MENU ================= */}
      <ul className="nav nav-tabs mb-12 flex items-center justify-center border-b border-jacarta-100 dark:border-jacarta-600">
        <li>
          <button
            className={`nav-link py-3 px-6 ${
              status === "active"
                ? "text-accent"
                : "text-jacarta-400 hover:text-jacarta-700 dark:hover:text-white"
            }`}
            onClick={() => handleStatusChange("active")}
          >
            Active
          </button>
        </li>

        <li>
          <button
            className={`nav-link py-3 px-6 ${
              status === "expired"
                ? "text-accent"
                : "text-jacarta-400 hover:text-jacarta-700 dark:hover:text-white"
            }`}
            onClick={() => handleStatusChange("expired")}
          >
            Expired
          </button>
        </li>
      </ul>

      {/* ================= STAKING LIST ================= */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {isLoading && allPackages.length === 0 ? (
          <div className="col-span-4 text-center py-10">
            <LogoLoader />
          </div>
        ) : allPackages.length > 0 ? (
          allPackages.map((item, idx) => (
            <article key={idx}>
              <div className="block rounded-2.5xl border p-4 bg-white dark:bg-jacarta-700 dark:border-jacarta-700">
                <figure>
                  <Image
                    src={`${UPLOAD_URL}/${item.nftId.image}`}
                    width={230}
                    height={230}
                    className="w-full rounded-lg"
                    alt={item.nftId.name}
                  />
                </figure>

                <div className="text-accent text-lg font-semibold mt-3">
                  {item.nftId.name}
                </div>

                <div className="mt-1 text-xl font-medium">
                  {item.nftId.collectionId.name}
                </div>

                <div className="mt-3 border-b pb-2">
                  <span className="text-sm text-jacarta-400">
                    Asset Value:
                  </span>{" "}
                  <span className="text-green">
                    {Number(item.amount).toFixed(2)} MTHT
                  </span>
                </div>

                <div className="mt-2 text-sm">
                  <span className="font-medium">Activated:</span>{" "}
                  {formatDateTime(item.createdAt)}
                </div>

                <div className="mt-3 text-sm">
                  Status:{" "}
                  <span
                    className={
                      item.status === "active" ? "text-green" : "text-red"
                    }
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-4 text-center py-10 text-lg text-jacarta-400">
            🚫 No records found
          </div>
        )}
      </div>

      {/* ================= LOAD MORE ================= */}
      {allPackages.length > 0 && (
        <div className="text-center mt-10">
          <button
            onClick={onLoadMore}
            disabled={params.page >= (mypackage?.totalPages || 1)}
            className={`px-10 py-3 rounded-full text-white bg-accent ${
              params.page >= (mypackage?.totalPages || 1)
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            {params.page >= (mypackage?.totalPages || 1)
              ? "No More Records"
              : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default MyStaking;
