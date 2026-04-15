import { useMutation, useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";



export const getAlllogs = async (params = {}) => {
  const res = await HttpService.get(`customers/audit-logs`, { params });
  return res?.data ?? [];
};

// export const useLogsHistory = (params) =>
//   useQuery({
//     queryKey: ["customer_all_history", params],
//     queryFn: async () => getAlllogs(params),
//   });


