import React, { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";

import Loader from "@/components/common/ui/Loader";
import Button from "@/components/common/ui/input/Button";
import { BlankRow } from "@/components/common/ui/table/ListTable";
import SearchInput from "@/components/common/ui/input/SearchInput";

import { IoArrowDownOutline, IoArrowUpOutline, IoEye } from "react-icons/io5";

import { useFetchAllTransaction } from "@/services/TransactionService";
import { dateTimeFormat } from "@/utlis";

// import { layrexlogo } from "@/config/constants";
import Image from "next/image";
import Tabs from "@/components/common/ui/tabs/Tabs";
// import Tabs from "../tabs/Tabs";

const ListCard = ({ data, index, type }) => {
  const [showDetails, setShowDetails] = useState(false);

  const handleClick = () => {
    if (type === 6) {
      setShowDetails(!showDetails);
    }
  };

  return (
    <>
      <div
        className="w-full flex items-center justify-between cursor-pointerborder dark:border-jacarta-600 border-jacarta-100 rounded-md mb-2 bg-jacarta-50 dark:bg-jacarta-700  px-4 py-2"
        onClick={handleClick}
      >
        <div className="flex items-center gap-4 text-jacarta-700 dark:text-white">
          <Image
            // src={layrexlogo ? layrexlogo : "/images/coinicon.png"}
            src={"/images/coinicon.png"}
            alt="Image"
            width={30}
            height={30}
            className="rounded-full"
          />

          <div className="flex flex-col gap-[6px]">
            <span className="text-xs overflow-hidden truncate">
              {data?._id}
            </span>
            <span className="text-[10px] truncate">
              {dateTimeFormat(data?.createdAt)}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-jacarta-700 dark:text-white">
          <span className="text-xs overflow-hidden truncate flex items-center gap-2">
            <span
              className={`flex items-center gap-1 px-1 py-0.5 rounded-sm font-bold text-[14px] ${
                data.transactiontype === "credit" ||
                data.transactiontype === "deposit"
                  ? "text-green-600"
                  : "text-rose-600"
              }`}
            >
              {data.transactiontype === "credit" ||
              data.transactiontype === "deposit"
                ? "+"
                : "-"}
              {data?.amount.toFixed(2)}{" "}
              {/* {data.typeText === "Swap"
                ? "USDT"
                : type === 7
                ? "USDT"
                : data.depositType === "usdt"
                ? "USDT"
                : "MTHT"} */}
              {(data?.depositType || "").toUpperCase()}
            </span>
          </span>
        </div>
      </div>

      {type === 6 && showDetails && (
        <div className="text-[11px] -mt-4 text-white px-4 py-2 bg-[#292930] rounded-b-md space-y-1">
          <div>
            <strong>Name</strong>: {data?.customerName}
          </div>
          <div>
            <strong>Email</strong>: {data?.customerEmail}
          </div>
          <div>
            <strong>Transaction type</strong>: {data?.transactiontype}
          </div>
        </div>
      )}
    </>
  );
};

const tabData = [
  { label: "Transaction", typeValue: -1 },
  { label: "Staking", typeValue: 0 },
  { label: "Affiliate", typeValue: 1 },
  { label: "Deposit", typeValue: 2 },
  { label: "Withdrawal", typeValue: 4 },
  // { label: "Fund Transfer", typeValue: 6 },
  { label: "Rewards", typeValue: 3 },
    { label: "Booster", typeValue: 8 },
];

export const MyTransactionList = () => {
  const defaultLimit = 10;

  const [params, setParams] = useState({
    type: -1,
    search: "",
    page: 1,
    limit: defaultLimit,
  });

  const debouncedQuery = useDebounce(params, 500);

  const handlePageChange = (limit) =>
    setParams((cur) => ({ ...cur, limit }));

  const handleSearch = (search) =>
    setParams((cur) => ({ ...cur, search }));

  const { data, isLoading, refetch: refetchList } =
    useFetchAllTransaction(params);

  const handleTypeChange = (tabIndex) =>
    setParams((cur) => ({
      ...cur,
      type: tabData[tabIndex]?.typeValue,
    }));

  useEffect(() => {
    refetchList();
  }, [debouncedQuery]);

  return (
    <div>
      <SearchInput
        label="Search"
        name="search"
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search"
        className="text-jacarta-700"
      />

      <Tabs tabs={tabData} handdetabChange={handleTypeChange} />

      <div className="space-y-4">
        <div className="w-full flex flex-col gap-2 text-gray-300">
          <div className="w-full flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-4 text-jacarta-700 dark:text-white">
              <span className="text-xs truncate">Token</span>
              <span className="text-xs truncate">ID</span>
            </div>
            <div className="flex items-center gap-4 text-jacarta-700 dark:text-white">
              <span className="text-xs truncate">Amount</span>
            </div>
          </div>

          {isLoading ? (
            <Loader />
          ) : data?.data?.length < 1 ? (
            <BlankRow />
          ) : data?.data ? (
            data.data.map((row, key) => (
              <ListCard
                key={key}
                type={params.type}
                index={key}
                data={row}
              />
            ))
          ) : null}

          {data?.totalCount > params.limit && (
            <div className="flex items-center justify-center mt-6">
              <Button
                text=""
                className="loadmore relative"
                onClick={() =>
                  handlePageChange(params.limit + defaultLimit)
                }
              >
                <span className="circle" aria-hidden="true">
                  <span className="icon arrow"></span>
                </span>
                <span className="button-text">Load More</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
