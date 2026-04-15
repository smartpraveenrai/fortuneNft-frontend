import { useMutation, useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";
import moment from "moment";

// 🧾 Format transaction data
const formatTransationData = (transaction) => {
  const formatedData = [];
  for (let i = 0; i < transaction.length; i++) {
    const { _id, wallet, email, amount, name, createdAt } = transaction[i];
    formatedData.push({
      mainData: [email ?? "--", amount?.toString()],
      secondaryData: [
        { name: "Withdrawal ID", value: _id ?? "" },
        { name: "Name", value: name ?? "" },
        { name: "Email", value: email ?? "" },
        { name: "Wallet", value: wallet ?? "" },
        { name: "Amount", value: amount?.toString() },
        { name: "Date", value: moment(createdAt)?.format("lll") },
      ],
      index: i + 1,
    });
  }
  return formatedData;
};

// 🔹 Get Fund Transfer List
const getCustomerFundTransfer = async (params) => {
  const res = await HttpService.get(`/customers/fundtransfer/transactions`, {
    params,
  });
  const formatedData = formatTransationData(res?.data?.data);
  res.data.listTableData = formatedData;
  return res?.data;
};

// 🔹 Verify Email
const verifyEmail = async (data) => {
  const res = await HttpService.post("/customers/VerifyEmail", data);
  return res.data?.data;
};

// 🔹 Confirm Fund Transfer
export const confirmfundTransfer = async (payload) => {
  const res = await HttpService.post(`customers/confirmtransfer`, payload);
  return res?.data;
};

// 🔹 Fund Transfer
const fundTransfer = async (payload) => {
  const res = await HttpService.post(`customers/fundtransfer`, payload);
  return res?.data;
};

// 🔹 React Query Hooks
export const useFetchFundTransferList = (params) => {
  return useQuery({
    queryKey: ["customer_fund_transfer_list"],
    queryFn: async () => getCustomerFundTransfer(params),
  });
};

export const useVerifyEmail = (params) =>
  useMutation({
    mutationFn: verifyEmail,
    onError: params?.onError,
    onSuccess: params?.onSuccess,
  });

export const useFundTransfer = (params) =>
  useMutation({
    mutationFn: fundTransfer,
    onError: params?.onError,
    onSuccess: params?.onSuccess,
  });

export const useConfirmTransfer = (params) =>
  useMutation({
    mutationFn: confirmfundTransfer,
    onError: params?.onError,
    onSuccess: params?.onSuccess,
  });
