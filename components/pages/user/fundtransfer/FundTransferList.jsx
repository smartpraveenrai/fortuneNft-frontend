import React, { useState, useEffect } from "react";
import moment from "moment";
import Table from "@/components/ui/common/table";
import SearchInput from "../ui/common/input/SearchInput";
import { useDebounce } from "@/hooks/useDebounce";
import { useFetchFundTransferList } from "@/services/funndtransferService";

const Column = [
  {
    field: "#",
    cell: (row, index) => <p>{index + 1}</p>,
  },
  {
    field: "Email",
    cell: (row) => <p>{row?.email ?? "Not provided"}</p>,
  },
  {
    field: "Wallet",
    cell: (row) => row?.wallet,
  },
  {
    field: "Amount",
    cell: (row) => row?.amount,
  },
  {
    field: "Date",
    cell: (row) => moment(row?.createdAt).format("lll"),
  },
];

const tabData = [
  {
    label: `Today's Transaction`,
    content: <div>Today Transactions</div>,
    typeValue: -1,
  },
  {
    label: "Staking",
    content: <div>Today Transactions</div>,
    typeValue: 0,
  },
];

export const FundTransferList = () => {
  const [params, setParams] = useState({
    search: "",
    page: 1,
    limit: 10,
  });

  const debouncedQuery = useDebounce(params, 500);

  const {
    data: fundCustomerData,
    isLoading: isLoadingFund,
    refetch: refetchFundTransferData,
  } = useFetchFundTransferList(params);

  const handlePageChange = (page) =>
    setParams((current) => ({ ...current, page }));
  const handleSearch = (search) =>
    setParams((current) => ({ ...current, search }));

  useEffect(() => {
    refetchFundTransferData();
  }, [debouncedQuery]);

  return (
    <div className="md:mb-6 mb-3 text-white rounded-xl md:p-6 py-6 px-3">
      <div className="mb-6">
        <h4 className="text-xl font-semibold">
          Transfer List
          <br />
        </h4>
      </div>

      <SearchInput
        label="Search User"
        name="search"
        onChange={(e) => handleSearch(e.target.value)}
        placeholder="Search by name or email"
      />

      <div className="space-y-4">
        <Table
          columns={Column}
          data={fundCustomerData?.data ?? []}
          isLoading={isLoadingFund}
          pagination={{
            page: params.page,
            perPage: params.limit,
            totalCount: fundCustomerData?.totalCount ?? 0,
            handlePageChange: handlePageChange,
          }}
        />
      </div>
    </div>
  );
};
