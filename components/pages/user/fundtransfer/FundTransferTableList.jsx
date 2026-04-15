import React, {
  useEffect,
  forwardRef,
  useImperativeHandle,
  useState,
} from "react";
import { useDebounce } from "@/hooks/useDebounce";
import Button from "@/components/common/ui/input/Button";
import { IoEye } from "react-icons/io5";
import Loader from "@/components/common/Loader";
import SearchInput from "@/components/common/ui/input/SearchInput";
import { BlankRow } from "@/components/common/ui/table/ListTable";
import { useFetchFundTransferList } from "@/services/customerService";
import { dateTimeFormat } from "@/utlis";
const ListCard = ({ data, index }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <>
      <div
        className="w-full flex items-center justify-between cursor-pointer border border-white/10 rounded-md mb-2 bg-white/5 text-white px-4 py-2"
        onClick={() => setShowDetails(!showDetails)}
      >
        <div className="flex items-center gap-4">
          <span className="text-xs truncate">{index + 1}</span>
          <div className="flex flex-col gap-[6px]">
            <span className="text-xs overflow-hidden truncate text-ellipsis">
              {data?.email}
            </span>
            <span className="text-[10px] truncate">
              {dateTimeFormat(data?.createdAt)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-xs overflow-hidden truncate flex items-center gap-2">
            {data?.amount}
            <IoEye />
          </span>
        </div>
      </div>
      {showDetails && (
        <div className="text-[11px] -mt-4 text-slate-950 px-4 py-2 bg-[#bdcadf] rounded-b-md space-y-1">
          <div>
            <strong>Name</strong>: {data?.name}
          </div>
          <div>
            <strong>Wallet Type</strong>: {data?.wallet}
          </div>
        </div>
      )}
    </>
  );
};

export const MyFundTransferList = forwardRef((_, ref) => {
  const defaultLimit = 10;
  const [params, setParams] = useState({
    search: "",
    page: 1,
    limit: defaultLimit,
  });

  const debouncedQuery = useDebounce(params, 500);
  const { data, isLoading, refetch } = useFetchFundTransferList(params);

  const handleLimitChange = (limit) =>
    setParams((current) => ({ ...current, limit }));
  const handleSearchChange = (search) =>
    setParams((current) => ({ ...current, search }));

  useEffect(() => {
    refetch();
  }, [debouncedQuery]);

  useImperativeHandle(ref, () => ({
    refetchList: () => {
      refetch();
    },
  }));

  return (
    <div>
      <SearchInput
        label="Search"
        name="search"
        onChange={(e) => handleSearchChange(e.target.value)}
        placeholder="Search"
      />

      <div className="w-full flex flex-col gap-2 mt-6 text-gray-300">
        <div className="w-full flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-4">
            <span className="text-xs truncate">#</span>
            <span className="text-xs truncate">Email</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs truncate">Amount</span>
          </div>
        </div>

        {isLoading ? (
          <Loader />
        ) : data?.data?.length === 0 ? (
          <BlankRow />
        ) : (
          data?.data?.map((row, key) => (
            <ListCard index={key} data={row} key={key} />
          ))
        )}

        {data?.totalCount && data.totalCount > params.limit && (
          <div className="flex items-center justify-center mt-6">
            <Button
              text=""
              className="loadmore relative"
              onClick={() => handleLimitChange(params.limit + defaultLimit)}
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
  );
});

// ✅ Add display name to fix ESLint warning
MyFundTransferList.displayName = "MyFundTransferList";
