import React, { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import Loader from "@/components/common/ui/Loader";
import Button from "@/components/common/ui/input/Button";
import { BlankRow } from "@/components/common/ui/table/ListTable";
import { IoArrowDownOutline, IoArrowUpOutline, IoEye } from "react-icons/io5";
import { useFetchAllHistory } from "@/services/TransactionService";
import { dateFormat } from "@/utlis";
// import Tabs from "@/components/tabs/Tabs";
import Image from "next/image";
// import { mthtImage } from "@/config/constants";
import Tabs from "@/components/common/ui/tabs/Tabs";

const ListCard = ({ data, index, type }) => {
  return (
    <>
      <div className="w-full flex items-center justify-between cursor-pointer rounded-xl border border-jacarta-100 bg-white  transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700 px-4 py-2">
        <div className="flex items-center gap-4">
          <Image
            // src={mthtImage ? mthtImage : "/images/coinicon.png"}
            src={"/images/coinicon.png"}
            alt="Image"
            width={30}
            height={30}
            className="rounded-full"
          />

          <div className="flex flex-col gap-[6px]">
            <span className="text-[10px] truncate">{dateFormat(data?.date)}</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs truncate flex items-center gap-2">
            <span
              className={`flex items-center gap-1 px-1 py-0.5 rounded-sm font-bold text-[14px] ${
                data.transactionType === "credit"
                  ? "text-green-600"
                  : "text-rose-600"
              }`}
            >
              {data.transactionType === "credit" ? "+" : "-"}
              {data?.totalAmount.toFixed(2)} MTHT
            </span>
          </span>
        </div>
      </div>
    </>
  );
};

const tabData = [
  { label: "Staking", typeValue: "staking" },
  { label: "Affiliate", typeValue: "affiliate" },
];

export const MyHistoryList = () => {
  const defaultLimit = 10;

  const [params, setParams] = useState({
    type: "staking",
    page: 1,
    limit: 10,
  });

  const debouncedQuery = useDebounce(params, 500);

  const handlePageChange = (limit) =>
    setParams((current) => ({ ...current, limit }));

  const { data, isLoading, refetch: refetchList } = useFetchAllHistory(params);

  const handleTypeChange = (tabIndex) =>
    setParams((current) => ({
      ...current,
      type: tabData[tabIndex]?.typeValue,
    }));

  useEffect(() => {
    refetchList();
  }, [debouncedQuery]);

  return (
    <div>
      <Tabs tabs={tabData} handdetabChange={handleTypeChange} />

      <div className="space-y-4 text-jacarta-700 dark:text-white">
        <div className="w-full flex flex-col gap-2 text-gray-300">
          <div className="w-full flex items-center justify-between px-4 py-2">
            <div className="flex items-center gap-4">
              <span className="text-xs truncate">Token</span>
              <span className="text-xs truncate">Date</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-xs truncate">Amount</span>
            </div>
          </div>

          {isLoading ? (
            <Loader />
          ) : data?.data && data.data.length < 1 ? (
            <BlankRow />
          ) : data?.data ? (
            data.data.map((row, key) => (
              <ListCard type={params.type} index={key} data={row} key={key} />
            ))
          ) : null}

          {data?.totalCount && data.totalCount > params.limit ? (
            <div className="flex items-center justify-center mt-6">
              <Button
                text=""
                className="loadmore relative"
                onClick={() => handlePageChange(params.limit + defaultLimit)}
              >
                <span className="circle" aria-hidden="true">
                  <span className="icon arrow"></span>
                </span>
                <span className="button-text">Load More</span>
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
