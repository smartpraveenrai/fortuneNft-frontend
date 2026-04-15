import { useQuery, useMutation } from "@tanstack/react-query";
import HttpService from "./httpServices";

// 🔹 Send Help Request
const sendHelpRequest = async (data) => {
  if (data?.screenshot) {
    const formdata = new FormData();
    formdata.append("category", data?.category);
    formdata.append("subcategory", data?.subcategory);
    formdata.append("message", data?.message);
    formdata.append("screenshot", data?.screenshot);
    await HttpService.post("/customers/createhelprequest", formdata);
  } else {
    await HttpService.post("/customers/createhelprequest", data);
  }
};

// 🔹 Reply to Ticket
const replyTicket = async ({ ticketId, body }) => {
  const res = await HttpService.post(`/customers/reply/${ticketId}`, body);
  return res?.data?.data;
};

// 🔹 Get Help Request List
const getHelpRequestList = async (params) => {
  const res = await HttpService.get("/customers/listhelprequests", { params });
  return res.data;
};

// 🔹 Get Ticket Details
const getTicketDetails = async (ticketId) => {
  const res = await HttpService.get(`/customers/ticket/${ticketId}`);
  return res.data;
};

// ************************************ React Query Hooks **********************************

// 🧾 Fetch Help Request List
export const useFetchHelpRequestList = (params) =>
  useQuery({
    queryKey: ["help_request_list"],
    queryFn: async () => getHelpRequestList(params),
  });

// ✉️ Send Help Request
export const useSendHelpRequest = (params) =>
  useMutation({
    mutationFn: sendHelpRequest,
    onSuccess: params?.onSuccess,
    onError: params?.onError,
  });

// 💬 Reply Ticket
export const useReplyTicket = () =>
  useMutation({
    mutationFn: replyTicket,
    onSuccess: (data) => {},
    onError: (error) => {
      console.error(
        "Error verify token:",
        error?.response?.data?.message || error.message
      );
    },
    onSettled: () => {},
  });

// 🧾 Fetch Ticket Details
export const useFetchTicketDetails = (ticketId) =>
  useQuery({
    queryKey: ["tickets-detail", ticketId],
    queryFn: () => getTicketDetails(ticketId),
    enabled: !!ticketId,
    staleTime: 0,
  });
