"use client";

import React, { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import Loader from "@/components/common/ui/Loader";
import Button from "@/components/common/ui/input/Button";
import { BlankRow } from "@/components/common/ui/table/ListTable";
import { IoEye } from "react-icons/io5";
import { dateFormat, formatDateTime, maskEmail } from "@/utlis";
import { getAlllogs } from "@/services/logsService";


export const MyLogsList = () => {
  const defaultLimit = 10;

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
  });

  const debouncedQuery = useDebounce(params, 500);

//   const { data, isLoading, refetch } = getAlllogs(params);

//   useEffect(() => {
//     refetch();
//   }, [debouncedQuery]);


  const [data, setData] = useState(null);
const [isLoading, setIsLoading] = useState(false);

useEffect(() => {
  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const res = await getAlllogs(debouncedQuery);
      setData(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  fetchLogs();
}, [debouncedQuery]);

  const handleLoadMore = () => {
    setParams((prev) => ({
      ...prev,
      limit: prev.limit + defaultLimit,
    }));
  };

  return (
    <div className="w-full">
      {/* TABLE */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-jacarta-700">
        <table className="w-full text-sm text-left">
          
          {/* HEADER */}
          <thead className="bg-gray-100 dark:bg-jacarta-800 text-gray-700 dark:text-white">
            <tr>
              <th className="px-4 py-3">S.No</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Actions</th>
              <th className="px-4 py-3">Date</th>
              {/* <th className="px-4 py-3 text-center">Actions</th> */}
            </tr>
          </thead>

          {/* BODY */}
          <tbody className="divide-y dark:divide-jacarta-700">
            {isLoading ? (
              <tr>
                <td colSpan={5} className="text-center py-6">
                  <Loader />
                </td>
              </tr>
            ) : data?.data?.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <BlankRow />
                </td>
              </tr>
            ) : (
              data?.data?.map((item, index) => (
                <tr
                  key={item._id}
                  className="hover:bg-gray-50 dark:hover:bg-jacarta-800 transition"
                >
                  {/* S.No */}
                  <td className="px-4 py-3">
                    {index + 1}
                  </td>

                  {/* Name */}
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-medium">
                        {item?.customer?.firstname} {item?.customer?.lastname}
                      </span>
                      <span className="text-xs text-gray-500">
                        {maskEmail(item?.customer?.email)}
                      </span>
                    </div>
                  </td>

                  {/* Message */}
                  <td className="px-4 py-3">
                    {item?.message}
                  </td>

                  {/* Created At */}
                  <td className="px-4 py-3">
                    {formatDateTime(item?.createdAt)}
                  </td>

                  {/* Actions */}
                  {/* <td className="px-4 py-3 text-center">
                    {item?.action}
                  </td> */}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* LOAD MORE */}
      {data?.totalCount > params.limit && (
        <div className="flex justify-center mt-6">
          <Button onClick={handleLoadMore}>
            Load More
          </Button>
        </div>
      )}
    </div>
  );
};