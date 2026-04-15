import { useQuery } from "@tanstack/react-query";
import HttpService from "./httpServices";

// 🔹 Get all blogs
const getBlogList = async (params) => {
  const res = await HttpService.get('/pages/blogs', { params });
  return res?.data;
};

// 🔹 Get single blog by slug
export const getBlogByParam = async (slug) => {
  const res = await HttpService.get(`/pages/news/${slug}`);
  return res?.data?.blog;
};

// 🔹 Get all banners
export const getBanners = async () => {
  const res = await HttpService.get(`/pages/banners`);
  return res?.data?.banners;
};

// 🔹 Get latest announcement
export const getAnnoucement = async () => {
  const res = await HttpService.get(`/pages/announcements`);
  return res?.data?.announcements?.[0];
};

// 🔹 React Query Hooks
export const useFetchBlogList = (params) =>
  useQuery({
    queryKey: ['blog_lists'],
    queryFn: async () => getBlogList(params),
  });

export const useFetchBanner = () =>
  useQuery({
    queryKey: ['banner-list'],
    queryFn: async () => getBanners(),
  });

export const useFetchAnnoucement = () =>
  useQuery({
    queryKey: ['annoucement'],
    queryFn: async () => getAnnoucement(),
  });

export const useFetchBlogDetails = (slug) =>
  useQuery({
    queryKey: ['blog_details', slug],
    queryFn: () => getBlogByParam(slug),
    enabled: !!slug,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
