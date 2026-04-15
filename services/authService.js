// authService.js
import { useQuery, useMutation } from "@tanstack/react-query";
import HttpService from "./httpServices";

// ✅ Basic Auth APIs
export const registerBasic = async (data) => {
  return HttpService.post("/signup", data).then(res => res.data);
};

export const customerRegister = async (data) => {
  return HttpService.post("/customers/register", data).then(res => res.data);
};

export const authLogin = async (data) => {
  return HttpService.post("/login", data).then(res => res.data);
};

export const forgetPassword = async (data) => {
  return HttpService.post("/forgot-password", data).then(res => res.data);
};

export const resetPassword = async (data, token) => {
  return HttpService.post(`/reset-password/${token}`, data).then(res => res.data);
};

// ✅ Customer APIs
const authProfile = async () => {
  const res = await HttpService.get(`/customers/customer`);
  return res.data;
};

const customerList = async (params) => {
  return HttpService.get(`/customers/downline`, { params }).then(res => res.data);
};

const customerActiveStaking = async (id) => {
  return HttpService.get(`/staking/active/${id}`).then(res => res.data);
};

const changePassword = async (data) => {
  await HttpService.post('/customers/updateCustomerPassword', data);
};

// ✅ React Query Hooks
export const useFetchAuthprofile = () =>
  useQuery({
    queryKey: ['auth_user'],
    queryFn: authProfile
  });

export const useFetchCustomerList = (params) =>
  useQuery({
    queryKey: ['customer_list'],
    queryFn: async () => customerList(params)
  });

export const useFetchCustomerStaking = (id) =>
  useQuery({
    queryKey: ['customer_staking', id],
    queryFn: async () => customerActiveStaking(id),
    enabled: !!id,
  });

// ✅ Mutation Hooks
export const useCustomerRegister = (params = {}) =>
  useMutation({
    mutationFn: customerRegister,
    onSuccess: params?.onSuccess,
    onError: params?.onError,
  });

export const useLogin = (params = {}) =>
  useMutation({
    mutationFn: authLogin,
    onSuccess: params?.onSuccess,
    onError: params?.onError,
  });

export const useChangePassword = (params = {}) =>
  useMutation({
    mutationFn: changePassword,
    onSuccess: params?.onSuccess,
    onError: params?.onError,
  });
