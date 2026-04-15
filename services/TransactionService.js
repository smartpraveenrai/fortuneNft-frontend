import { useMutation, useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";
import moment from "moment";

// ✅ Fetch live transactions
export const fetchTxnCustomerLiveWallet = async () => {
  return HttpService.post(`transaction/wallet-deposit`).then(res => res.data);
};

export const fetchTxnCustomerLiveWalletBNB = async () => {
  return HttpService.post(`transaction/wallet-deposit-bnb`).then(res => res.data);
};

// ✅ Get all transactions
export const getTransactionList = async () => {
  const res = await HttpService.get(`customers/transactions`);
  return res?.data?.data;
};

// ✅ Get withdrawal list
export const getMyWithdrawalList = async () => {
  const res = await HttpService.get(`withdrawals/my-withdrawals`);
  return res?.data?.data;
};

// ✅ Initiate withdrawal
const initiateWithdrawals = async (payload) => {
  const res = await HttpService.post(`withdrawals/initiate`, payload);
  return res?.data;
};

// ✅ Confirm withdrawal
export const confirmWithdrawals = async (payload) => {
  const res = await HttpService.post(`withdrawals/confirm`, payload);
  return res?.data;
};

// ✅ Confirm fund transfer OTP
export const confirmfundTransfer = async (payload) => {
  const res = await HttpService.post(`customers/confirmtransfer`, payload);
  return res?.data;
};

// ✅ Fund transfer
const fundTransfer = async (payload) => {
  const res = await HttpService.post(`customers/fundtransfer`, payload);
  return res?.data;
};

// ✅ Format transaction data for UI table
const formatTransationData = (transaction = []) => {
  const formattedData = [];
  for (let i = 0; i < transaction.length; i++) {
    const {
      _id,
      customerId,
      amount,
      createdAt,
      toName,
      toEmail,
      customerName,
      customerEmail,
    } = transaction[i];

    formattedData.push({
      mainData: [
        customerId,
        customerName,
        amount?.toString(),
        moment(createdAt)?.format("lll"),
      ],
      secondaryData: [
        { name: "Withdrawal ID", value: _id },
        { name: "Name", value: customerName ?? "" },
        { name: "Email", value: customerEmail ?? "" },
        { name: "Amount", value: amount?.toString() },
        { name: "Date", value: moment(createdAt)?.format("lll") },
      ],
      index: i + 1,
    });
  }
  return formattedData;
};

// ✅ Get all transactions (with formatted data)
const alltransaction = async (params = {}) => {
  if (params?.type === -1) {
    delete params?.type;
  }

  const res = await HttpService.get(`customers/transactions`, { params });
  const formattedData = formatTransationData(res?.data?.data ?? []);
  res.data.listTableData = formattedData;
  return res?.data;
};

// ✅ Get history report
const getAllHistory = async (params = {}) => {
  const res = await HttpService.get(`customers/dailyreport`, { params });
  return res?.data ?? [];
};


// ✅ React Query hooks
export const useFetchCustomerTransactionList = () =>
  useQuery({
    queryKey: ["customer_transaction_list"],
    queryFn: getTransactionList,
  });

export const useFetchMyWithdrawalList = () =>
  useQuery({
    queryKey: ["customer_withdrawal_list"],
    queryFn: getMyWithdrawalList,
  });

export const useFetchAllTransaction = (params) =>
  useQuery({
    queryKey: ["customer_all_transaction"],
    queryFn: async () => alltransaction(params),
  });

export const useFetchAllHistory = (params) =>
  useQuery({
    queryKey: ["customer_all_history"],
    queryFn: async () => getAllHistory(params),
  });

// ✅ Mutations
export const useInitiateWithdrawals = () =>
  useMutation({
    mutationFn: initiateWithdrawals,
    onError: (error) => {
      console.error(
        "Error initiating withdrawal:",
        error?.response?.data?.message || error.message
      );
    },
  });

export const useConfirmWithdrawal = () =>
  useMutation({
    mutationFn: confirmWithdrawals,
    onError: (error) => {
      console.error(
        "Error confirming withdrawal:",
        error?.response?.data?.message || error.message
      );
    },
  });

export const useConfirmTransfer = () =>
  useMutation({
    mutationFn: confirmfundTransfer,
    onError: (error) => {
      console.error(
        "Error confirming transfer:",
        error?.response?.data?.message || error.message
      );
    },
  });

export const useFundTransfer = () =>
  useMutation({
    mutationFn: fundTransfer,
    onError: (error) => {
      console.error(
        "Error fund transfer:",
        error?.response?.data?.message || error.message
      );
    },
  });
