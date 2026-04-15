import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import HttpService from "./httpServices";

// 🔹 Basic API Functions
const getCustomerWallet = async () => {
  const res = await HttpService.get('/customers/wallets');
  return res.data.data;
};

const getCustomerDownline = async (params) => {
  return HttpService.get(`/customers/customerdownline`, { params }).then(res => res.data);
};

const getCustomerFundTransfer = async (params) => {
  return HttpService.get(`/customers/fundtransfer/transactions`, { params }).then(res => res.data);
};

const verifyEmail = async (data) => {
  const res = await HttpService.post('/customers/VerifyEmail', data);
  return res.data?.data;
};

const verifyToken = async (data) => {
  const res = await HttpService.post('/decryption', data);
  return res.data?.data;
};

const getMyPackages = async (params) => {
  const res = await HttpService.get('/mystaking', { params });
  return res.data;
};

const getAllPackages = async () => {
  const res = await HttpService.get('/packages');
  return res.data?.data;
};

const getStakingSummery = async () => {
  const res = await HttpService.get('/stakingsummary');
  return res.data?.data;
};

export const purchaseStakingPackage = async (payload) => {
  const res = await HttpService.post('/purchase', payload);
  return res.data?.data;
};

const uploadScreenshot = async (data) => {
  const res = await HttpService.post("/customers/payment-screenshot", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

const getCustomerWalletList = async () => {
  const data = await getCustomerWallet();
  const dynamicWalletList = [
    {
      label: `Staking Wallet (${data?.stakingwallet?.toFixed(2) ?? 0})`,
      value: "staking",
      amount: data?.stakingwallet?.toFixed(2) ?? 0,
    },
    {
      label: `Affiliate Wallet (${data?.affiliatewallet?.toFixed(2) ?? 0})`,
      value: "affiliate",
      amount: data?.affiliatewallet?.toFixed(2) ?? 0,
    },
    {
      //label: `Royality Wallet (${data?.royaltywallet?.toFixed(2) ?? 0})`,
      label: `Reward Wallet (${data?.royaltywallet?.toFixed(2) ?? 0})`,
      value: "royalty",
      amount: data?.royaltywallet?.toFixed(2) ?? 0,
    },
    {
      label: `Deposit Wallet (${data?.depositwallet?.toFixed(2) ?? 0})`,
      value: "deposit",
      amount: data?.depositwallet?.toFixed(2) ?? 0,
    },
    {
      label: `USDT Wallet (${data?.USDTWalletamount?.toFixed(2) ?? 0})`,
      value: "usdt",
      amount: data?.USDTWallet?.toFixed(2) ?? 0,
    },
    {
      label: `MTHT Wallet (${data?.depositwallet?.toFixed(2) ?? 0})`,
      value: "mtht",
      amount: data?.depositwallet?.toFixed(2) ?? 0,
    },
    {
      label: `BTMETA Wallet (${data?.BTMETAWallet?.toFixed(2) ?? 0})`,
      value: "btmeta",
      amount: data?.BTMETAWallet?.toFixed(2) ?? 0,
    },
    {
      label: `HBAR Wallet (${data?.HBARWallet?.toFixed(2) ?? 0})`,
      value: "hbar",
      amount: data?.HBARWallet?.toFixed(2) ?? 0,
    },
    {
      label: `BTC Wallet (${data?.BTCWallet?.toFixed(2) ?? 0})`,
      value: "btc",
      amount: data?.BTCWallet?.toFixed(2) ?? 0,
    },
    {
      label: `ETH Wallet (${data?.ETHWallet?.toFixed(2) ?? 0})`,
      value: "eth",
      amount: data?.ETHWallet?.toFixed(2) ?? 0,
    },
    {
      label: `BNB Wallet (${data?.BNBWallet?.toFixed(2) ?? 0})`,
      value: "bnb",
      amount: data?.BNBWallet?.toFixed(2) ?? 0,
    },
    {
      label: `TRX Wallet (${data?.TRXWallet?.toFixed(2) ?? 0})`,
      value: "trx",
      amount: data?.TRXWallet?.toFixed(2) ?? 0,
    },
    {
      label: `ADA Wallet (${data?.ADAWallet?.toFixed(2) ?? 0})`,
      value: "ada",
      amount: data?.ADAWallet?.toFixed(2) ?? 0,
    },
    {
      label: `POL Wallet (${data?.POLWallet?.toFixed(2) ?? 0})`,
      value: "pol",
      amount: data?.POLWallet?.toFixed(2) ?? 0,
    },
    {
      label: `DAI Wallet (${data?.DAIWallet?.toFixed(2) ?? 0})`,
      value: "dai",
      amount: data?.DAIWallet?.toFixed(2) ?? 0,
    },
  ];
  return dynamicWalletList;
};

const getNotification = async (params) => {
  const res = await HttpService.get('/customers/notifications', { params });
  return res?.data;
};

const getSwapData = async () => {
  const res = await HttpService.get('/customers/swapsettings');
  return res?.data?.data;
};

const SwapCurrency = async ({ Amount, Type }) => {
  const res = await HttpService.post('/customers/swapcurrency', { Amount, Type });
  return res?.data?.data;
};

export const sendProfileUpdateOtp = async () => {
  await HttpService.post("customers/sendUpdateOTP");
};

export const updateCustomerProfile = async (data) => {
  await HttpService.post("/customers/updateCustomerProfileWithOTP", data);
};




// 🔹 React Query Hooks
export const useFetchNotificationList = (params) =>
  useQuery({
    queryKey: ['notification_list'],
    queryFn: async () => getNotification(params),
  });

export const useUploadScreenshot = () =>
  useMutation({
    mutationFn: uploadScreenshot,
  });

export const useFetchCustomerWallet = () =>
  useQuery({
    queryKey: ['customer_wallet'],
    queryFn: getCustomerWallet,
  });

export const useFetchSwapData = () =>
  useQuery({
    queryKey: ['customer_swap_data'],
    queryFn: getSwapData,
  });

export const useFetchCustemerWalletList = () =>
  useQuery({
    queryKey: ['customer_wallet_list'],
    queryFn: getCustomerWalletList,
  });

export const useFetchMyPackageList = (params) =>
  useQuery({
    queryKey: ['customer_packages'],
    queryFn: async () => getMyPackages(params),
  });

export const useFetchAlPackageList = () =>
  useQuery({
    queryKey: ['all_packages'],
    queryFn: getAllPackages,
  });

export const useFetchCustomerDownlineList = (params) =>
  useQuery({
    queryKey: ['customer_downline_list', params],
    queryFn: () => getCustomerDownline(params),
    enabled: !!params?.customerId,
    staleTime: 0,
  });

export const useFetchStakingSummery = () =>
  useQuery({
    queryKey: ['customer_staking_summery'],
    queryFn: getStakingSummery,
  });

export const useFetchFundTransferList = (params) =>
  useQuery({
    queryKey: ['customer_fund_transfer_list'],
    queryFn: async () => getCustomerFundTransfer(params),
  });

export const useVerifyEmail = () =>
  useMutation({
    mutationFn: verifyEmail,
    onError: (error) => {
      console.error("Error verify email:", error?.response?.data?.message || error.message);
    },
  });

export const useVerifyToken = () =>
  useMutation({
    mutationFn: verifyToken,
    onError: (error) => {
      console.error("Error verifying token:", error);
    },
  });

export const useSwapCurrency = (params) =>
  useMutation({
    mutationFn: SwapCurrency,
    onError: params.onError,
    onSuccess: params.onSuccess,
  });


const Like = async (data) => {
  const res = await HttpService.post("/favourites/add", data);
  return res.data?.data;
};

const disLike = async (data) => {
  const res = await HttpService.delete("/favourites/remove", {data} );
  return res.data?.data;
};
const getAllLike = async (id, type) => {
  const res = await HttpService.get(`/favourites/count/${id}?type=${type}`);
  return res.data;
};

// Fetch Likes Count + Status
export const useFetchLikes = (id, type) =>
  useQuery({
    queryKey: ["likes", id, type], // required for caching per type
    queryFn: () => getAllLike(id, type),
    enabled: Boolean(id && type),  // clean enable rule
  });

export const useLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: Like,
    onMutate: async ({ itemId, itemType }) => {

      await queryClient.cancelQueries(["nft_likes", itemId, itemType]);

      const previousData = queryClient.getQueryData(["nft_likes", itemId, itemType]);

      queryClient.setQueryData(["nft_likes", itemId, itemType], (old) => ({
        ...old,
        liked: true,
        count: (old?.count || 0) + 1,
      }));

      return { previousData };
    },
    onError: (_err, { itemId, itemType }, ctx) => {
      queryClient.setQueryData(["nft_likes", itemId, itemType], ctx.previousData);
    },
    onSettled: (_data, _err, { itemId, itemType }) => {
      queryClient.invalidateQueries(["nft_likes", itemId, itemType]);
    },
  });
};

// Dislike Mutation (Optimistic UI)
export const useDislike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: disLike,
    onMutate: async ({ itemId, itemType }) => {

      await queryClient.cancelQueries(["nft_likes", itemId, itemType]);

      const previousData = queryClient.getQueryData(["nft_likes", itemId, itemType]);

      queryClient.setQueryData(["nft_likes", itemId, itemType], (old) => ({
        ...old,
        liked: false,
        count: (old?.count || 1) - 1,
      }));

      return { previousData };
    },
    onError: (_err, { itemId, itemType }, ctx) => {
      queryClient.setQueryData(["nft_likes", itemId, itemType], ctx.previousData);
    },
    onSettled: (_data, _err, { itemId, itemType }) => {
      queryClient.invalidateQueries(["nft_likes", itemId, itemType]);
    },
  });
};
