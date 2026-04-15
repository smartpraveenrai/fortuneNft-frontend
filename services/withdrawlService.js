import { useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";
import moment from "moment";

// ✅ Format wallet transaction data for list table
const formatDataForListTable = (walletdata = []) => {
  const formattedData = [];
  for (let i = 0; i < walletdata.length; i++) {
    const {
      _id,
      walletAddress,
      walletType,
      requestamount,
      status,
      requestDate,
    } = walletdata[i];

    formattedData.push({
      index: i + 1,
      mainData: [_id, requestamount?.toString()],
      secondaryData: [
        { name: "Withdrawal ID", value: _id },
        { name: "Wallet Type", value: walletType },
        { name: "Request amount", value: requestamount?.toString() },
        { name: "Withdrawal fee", value: "" },
        { name: "Wallet Address", value: walletAddress },
        { name: "Status", value: status },
        { name: "Date", value: moment(requestDate).format("lll") },
      ],
    });
  }
  return formattedData;
};

// ✅ Fetch withdrawal list
const getWithdwralList = async (params = {}) => {
  const res = await HttpService.get("/withdrawals/my-withdrawals", { params });
  const formattedData = formatDataForListTable(res?.data?.data ?? []);
  res.data.formatedData = formattedData;
  return res?.data;
};

// ✅ React Query hook
export const useFetchMyWithdwralRequest = (params = {}) =>
  useQuery({
    queryKey: ["mt_Withdwral_request", params?.page],
    queryFn: async () => getWithdwralList(params),
  });
