import { useQuery, useMutation } from "@tanstack/react-query";
import HttpService from "./httpServices";


const getAllNft = async (params) => {
  const res = await HttpService.get('/nft/nfts', {params});
  return res.data.data;
};


const getNftById = async (id) => {
  const res = await HttpService.get(`/nft/${id}`);
  return res.data.data;
};


// const getAllNftCollection = async (params) => {
//   const res = await HttpService.get('/collections', {params});
//   return res.data.data;
// };

const getAllNftCollection = async (params) => {
  const res = await HttpService.get("/collections", { params });
  return res.data; // ✅ return full object
};

const getNftCollectionById = async (id) => {
  const res = await HttpService.get(`/collections/${id}`);
  return res.data.data;
};


const purchase = async (data) => {
  const res = await HttpService.post("/purchase", data);
  return res.data?.data;
};

const tokenRateGet = async (params) => {
  const res = await HttpService.get(
    "/staking/tokenrate",
    { params } // ✅ GET params
  );
  return res.data.data;
};


// 🔹 React Query Hooks
// export const useFetchNftList = (params) =>
//   useQuery({
//     queryKey: ['nft_list'],
//     queryFn: async () => getAllNft(params),
//   });

export const useFetchNftList = (params) =>
  useQuery({
    queryKey: ['nft_list', params], // ✅ FIX
    queryFn: () => getAllNft(params),
    keepPreviousData: true,
  });

export const useFetchNftDetails = (id) =>
useQuery({
    queryKey: ['nft_details', id],
    queryFn: () => getNftById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
});

// export const useFetchNftCollectionList = (params) =>
//   useQuery({
//     queryKey: ['nft_coll_list'],
//     queryFn: async () => getAllNftCollection(params),
//   });

  
export const useFetchNftCollectionList = (params) =>
  useQuery({
    queryKey: ["nft_coll_list", params], // ✅ prevents cache reuse
    queryFn: () => getAllNftCollection(params),
    keepPreviousData: true,
  });


export const useFetchTokenRate = (params, enabled) =>
  useQuery({
    queryKey: ["nft_token_rate", params],
    queryFn: () => tokenRateGet(params),
    enabled,
    keepPreviousData: true,
  });



  export const useFetchNftCollectionDetails = (id) =>
useQuery({
    queryKey: ['collection_details', id],
    queryFn: () => getNftCollectionById(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000, // 5 minutes
});


export const usePurchaseNft = () =>
  useMutation({
    mutationFn: purchase,
    onError: (error) => {
      console.error("Error:", error);
    },
  });