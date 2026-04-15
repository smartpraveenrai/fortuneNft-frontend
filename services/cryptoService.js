import { useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";

// 🪙 Generate Crypto Coin Logo Image URL
const generateCriptoCoinLogoImageurl = (id, sizeX) => {
  sizeX = sizeX ?? 1;
  return `https://s2.coinmarketcap.com/static/img/coins/${64 * sizeX}x${64 * sizeX}/${id}.png`;
};

// 🔹 Filter Market Data
const filtermarketdata = (marketData) => {
  const result = [];
  const data = marketData?.data ?? [];
  for (let m = 0; m < data.length; m++) {
    const { symbol, quote, id } = data[m];
    result.push({
      symbol,
      price: quote?.USD?.price,
      volume: quote?.USD?.volume_24h,
      changePercent: quote?.USD?.percent_change_24h,
      logoUrl: generateCriptoCoinLogoImageurl(id),
    });
  }
  return result;
};

// 🔹 Filter Exchange Data
const filterExchangedata = (marketData) => {
  const result = [];
  const data = marketData?.data ?? [];
  for (let m = 0; m < data.length; m++) {
    const { name, quote, id } = data[m];
    result.push({
      symbol: name,
      price: 0,
      volume: quote?.USD?.volume_24h,
      changePercent: quote?.USD?.percent_change_volume_24h,
      logoUrl: generateCriptoCoinLogoImageurl(id),
    });
  }
  return result;
};

// 🔹 Filter Wallet Data
const filterWalletdata = (marketData) => {
  const coins = marketData?.data?.coins ?? [];
  const result = [];
  for (let m = 0; m < coins.length; m++) {
    const { name, quote, id } = coins[m];
    result.push({
      symbol: name,
      price: quote?.USD?.price,
      volume: quote?.USD?.volume_24h,
      changePercent: quote?.USD?.percent_change_24h,
      logoUrl: generateCriptoCoinLogoImageurl(id),
    });
  }
  return result;
};

// 🔹 Filter Metaverse Data
const filterMetaversedata = (marketData) => {
  const coins = marketData?.data?.coins ?? [];
  const result = [];
  for (let m = 0; m < coins.length; m++) {
    const { name, quote, id } = coins[m];
    result.push({
      symbol: name,
      price: quote?.USD?.price,
      volume: quote?.USD?.volume_24h,
      changePercent: quote?.USD?.percent_change_24h,
      logoUrl: generateCriptoCoinLogoImageurl(id),
    });
  }
  return result;
};

// 🔹 Filter NFT Data
const filterNftData = (nftdata) => {
  const result = [];
  const { data } = nftdata;
  for (let i = 0; i < data.length; i++) {
    const { assets } = data[i];
    const criptonftImg = [];
    for (let a = 0; a < assets.length; a++) {
      const { id } = assets[a];
      const url = generateCriptoCoinLogoImageurl(id, 2);
      criptonftImg.push(url);
    }
    result.push(criptonftImg);
  }
  return result;
};

// 🔹 Fetch Market Data
const getMarketdata = async (limit = 50) => {
  try {
    const res = await HttpService.get("/crypto/market", { params: { limit } });
    const totalCount = res?.data?.status?.total_count ?? 0;
    const filtredData = filtermarketdata(res?.data);
    return { data: filtredData, totalCount };
  } catch (err) {
    return { data: [], totalCount: 0 };
  }
};

// 🔹 Fetch Centralized Exchange Data
const getcenterlaizeExchangedata = async (limit = 50) => {
  const res = await HttpService.get("/crypto/getcentralizedexchange", { params: { limit } });
  const totalCount = res?.data?.status?.total_count ?? 0;
  const filtredData = filterExchangedata(res?.data);
  return { data: filtredData, totalCount };
};

// 🔹 Fetch Decentralized Exchange Data
const getdecenterlaizeExchangedata = async (limit = 50) => {
  const res = await HttpService.get("/crypto/getdeCentralizedExchanges", { params: { limit } });
  const totalCount = res?.data?.status?.total_count ?? 0;
  const filtredData = filterExchangedata(res?.data);
  return { data: filtredData, totalCount };
};

// 🔹 Fetch Metaverse Data
const getMetaverseData = async (limit = 50) => {
  const res = await HttpService.get("/crypto/metaverse", { params: { limit } });
  const totalCount = res?.data?.status?.total_count ?? 0;
  const filtredData = filterMetaversedata(res?.data);
  return { data: filtredData, totalCount };
};

// 🔹 Fetch Wallet Data
const getWalletData = async (limit = 50) => {
  const res = await HttpService.get("/crypto/wallet", { params: { limit } });
  const totalCount = res?.data?.status?.total_count ?? 0;
  const filtredData = filterWalletdata(res?.data);
  return { data: filtredData, totalCount };
};

// 🔹 Fetch NFT Data
const getNftData = async (limit = 50) => {
  const res = await HttpService.get("/crypto/nft", { params: { limit } });
  return filterNftData(res?.data);
};

// 🔹 Fetch Blockchain Chain Logos
const getCryptoChainsData = async (limit = 50) => {
  const res = await HttpService.get("/crypto/market", { params: { limit } });
  const filtredResponse = [];
  const coindData = res?.data ?? {};

  if (coindData?.data) {
    const allLogos = [];
    for (let i = 0; i < coindData.data.length; i++) {
      const { id } = coindData.data[i];
      const coinLogo = generateCriptoCoinLogoImageurl(id, 2);
      allLogos.push(coinLogo);
    }
    for (let i = 0; i < allLogos.length; i += 3) {
      const chunk = allLogos.slice(i, i + 3);
      filtredResponse.push(chunk);
    }
  }
  return filtredResponse;
};

// ⚙️ React Query Hooks
export const useFetchMarketData = (limit) =>
  useQuery({
    queryKey: ["cripto_market_data", limit],
    queryFn: async () => getMarketdata(limit),
  });

export const useFetchCenterlizeExchangeData = (limit) =>
  useQuery({
    queryKey: ["cripto_centarlize_exchange_data", limit],
    queryFn: async () => getcenterlaizeExchangedata(limit),
  });

export const useFetchDcenterlizeExchangeData = (limit) =>
  useQuery({
    queryKey: ["cripto_decentarlize_exchange_data", limit],
    queryFn: async () => getdecenterlaizeExchangedata(limit),
  });

export const useFetchMetaverseData = (limit) =>
  useQuery({
    queryKey: ["cripto_metaverse_data", limit],
    queryFn: async () => getMetaverseData(limit),
  });

export const useFetchWalletData = (limit) =>
  useQuery({
    queryKey: ["cripto_wallet_data", limit],
    queryFn: async () => getWalletData(limit),
  });

export const useFetchNftData = (limit) =>
  useQuery({
    queryKey: ["cripto_nft_data", limit],
    queryFn: async () => getNftData(limit),
  });

export const useFetchBlockchainData = (limit) =>
  useQuery({
    queryKey: ["cripto_blockchains_data", limit],
    queryFn: async () => getCryptoChainsData(limit),
  });
