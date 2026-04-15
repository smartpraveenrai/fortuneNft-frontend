/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useEffect, useState } from "react";
import Socials from "./Socials";
import tippy from "tippy.js";
import Image from "next/image";
import { allCollections } from "@/data/collections";
import Link from "next/link";
import { UPLOAD_URL } from "@/libs/api/const";
import { FaShare } from "react-icons/fa6";
import { useDislike, useFetchLikes, useLike } from "@/services/customerService";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";
export default function Profile({ id, data }) {
  const { isLoggedIn } = useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const [loved, setLoved] = useState();
  const [item, setItem] = useState(allCollections[0]);
  const { data: likeData, refetch: refetchLikes } = useFetchLikes(id, "collection");

  const likeMutation = useLike();
  const dislikeMutation = useDislike();
  const handleLikeToggle = (id) => {
    if (!isLoggedIn) return toast.error("Please login to like!");

    const payload = { itemId: id, itemType: "collection" };

    if (isToggled) {
      // already liked → now dislike
      dislikeMutation.mutate(payload, {
        onSuccess: () => {
          refetchLikes();
          setIsToggled(!isToggled);
        },
      });
    } else {
      // not liked → now like
      likeMutation.mutate(payload, {
        onSuccess: () => {
          refetchLikes();
          setIsToggled(!isToggled);
        },
      });
    }
  };

  // const logo = data
  //   ? `${UPLOAD_URL}/uploads/collections/${data.logo}`
  //   : "/img/collections/collection_avatar.jpg"; // fallback image

  const handleShare = (e, link) => {
    e.preventDefault();

    // Get the URL to share (current page URL or provided link)
    const urlToShare =
      link || (typeof window !== "undefined" ? window.location.href : "");

    // Create WhatsApp share URL
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      urlToShare
    )}`;

    // For mobile devices - try Web Share API first
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator
        .share({
          title: "Check this out",
          text: "Thought you might like this:",
          url: urlToShare,
        })
        .catch(() => {
          // Fallback to WhatsApp URL if Web Share fails
          window.open(whatsappUrl, "_blank");
        });
    } else {
      // For desktop browsers - direct WhatsApp link
      window.open(whatsappUrl, "_blank");
    }
  };


  useEffect(() => {
    const filteredItem = allCollections.filter((elm) => elm.id == id)[0];
    if (filteredItem) {
      setItem(filteredItem);
    }
    tippy("[data-tippy-content]");
  }, []);

  return (
    <section className="relative bg-light-base pb-12 pt-28 dark:bg-jacarta-800">
      <div className="absolute left-1/2 top-0 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <figure className="relative">
          {data?.logo && (
            <Image
              width={138}
              height={138}
              src={

                `${UPLOAD_URL}/uploads/collections/${data?.logo}`

              }
              alt="collection avatar"
              className="rounded-xl border-[5px] border-white dark:border-jacarta-600"
            />
          )}


          <div
            className="absolute -right-3 bottom-0 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-green dark:border-jacarta-600"
            data-tippy-content="Verified Collection"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              className="h-[.875rem] w-[.875rem] fill-white"
            >
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path>
            </svg>
          </div>
        </figure>
      </div>

      <div className="container">
        <div className="text-center">
          <h2 className="mb-2 font-display text-4xl font-medium text-jacarta-700 dark:text-white">
            {data?.name ? data.name : "NFT Funny Cat"}
          </h2>
          {/* <div className="mb-8">
            <span className="text-sm font-bold text-jacarta-400">
              Created by{" "}
            </span>
            <Link
              href={`/user/${item.id}`}
              className="text-sm font-bold text-accent"
            >
              051_Hart
            </Link>
          </div> */}

          <div className="mb-8 inline-flex flex-wrap items-center justify-center rounded-xl border border-jacarta-100 bg-white dark:border-jacarta-600 dark:bg-jacarta-800">
            <a
              href="#"
              className="w-1/2 rounded-l-xl border-r border-jacarta-100 py-4 hover:shadow-md dark:border-jacarta-600 sm:w-32"
            >
              <div className="mb-1 text-base font-bold text-jacarta-700 dark:text-white">
                {data?.nftCount}
              </div>
              <div className="text-2xs font-medium tracking-tight dark:text-jacarta-400">
                Items
              </div>
            </a>
            <a
              href="#"
              className="w-1/2 border-jacarta-100 py-4 hover:shadow-md dark:border-jacarta-600 sm:w-32 sm:border-r"
            >
              <div className="mb-1 text-base font-bold text-jacarta-700 dark:text-white">
                {data?.owners}
              </div>
              <div className="text-2xs font-medium tracking-tight dark:text-jacarta-400">
                Owners
              </div>
            </a>
            <a
              href="#"
              className="w-1/2 border-r border-jacarta-100 py-4 hover:shadow-md dark:border-jacarta-600 sm:w-32"
            >
              <div className="mb-1 flex items-center justify-center gap-x-1.5 text-base font-medium text-jacarta-700 dark:text-white">
                <span
                  className="-mt-px inline-block"
                  data-tippy-content="USDT"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                  >
                    <circle cx="12" cy="12" r="12" fill="#26A17B" />
                    <path
                      d="M6 7h12v2H13v8h-2V9H6z"
                      fill="#ffffff"
                    />
                  </svg>
                </span>

                <span className="font-bold">{data?.floorPrice}</span>
              </div>

              <div className="text-2xs font-medium tracking-tight dark:text-jacarta-400">
                Floor Price
              </div>
            </a>

            <a
              href="#"
              className="w-1/2 rounded-r-xl border-jacarta-100 py-4 hover:shadow-md sm:w-32"
            >
              <div className="mb-1 flex items-center justify-center gap-x-1.5 text-base font-medium text-jacarta-700 dark:text-white">
                <span
                  className="-mt-px inline-block"
                  data-tippy-content="USDT"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                  >
                    <circle cx="12" cy="12" r="12" fill="#26A17B" />
                    <path
                      d="M6 7h12v2H13v8h-2V9H6z"
                      fill="#ffffff"
                    />
                  </svg>
                </span>

                <span className="font-bold">{data?.tradevolume}</span>
              </div>

              <div className="text-2xs font-medium tracking-tight dark:text-jacarta-400">
                Volume Traded
              </div>
            </a>

          </div>

          <p className="mx-auto max-w-xl text-lg dark:text-jacarta-300">
            {data?.description}
          </p>

          <div className="mt-6 flex items-center justify-center space-x-2.5">
            <div className="rounded-xl border border-jacarta-100 bg-white hover:bg-jacarta-100 dark:border-jacarta-600 dark:bg-jacarta-700 dark:hover:bg-jacarta-600">
              <div
                onClick={() => handleLikeToggle(id)}
                className={`js-likes relative inline-flex h-10 w-10 cursor-pointer items-center justify-center text-sm before:absolute before:h-4 before:w-4 before:bg-[url('../img/heart-fill.svg')] before:bg-cover before:bg-center before:bg-no-repeat before:opacity-0 ${loved ? "js-likes--active" : ""
                  }`}
                role="button"
                data-tippy-content="Favorite"
              >
                {likeData?.total ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    className="h-5 w-5 fill-red transition-all"
                  >
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
      2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 
      4.5 2.09C13.09 3.81 14.76 3 16.5 3 
      19.58 3 22 5.42 22 8.5c0 3.78-3.4 
      6.86-8.55 11.54L12 21.35z"
                    ></path>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="22"
                    height="22"
                    className="h-5 w-5 fill-jacarta-500 hover:fill-red transition-all dark:fill-jacarta-200"
                  >
                    <path fill="none" d="M0 0H24V24H0z"></path>
                    <path
                      d="M12.001 4.529c2.349-2.109 5.979-2.039 8.242.228 
      2.262 2.268 2.34 5.88.236 8.236l-8.48 8.492-8.478-8.492c-2.104-2.356-2.025-5.974.236-8.236 
      2.265-2.264 5.888-2.34 8.244-.228zm6.826 1.641c-1.5-1.502-3.92-1.563-5.49-.153l-1.335 
      1.198-1.336-1.197c-1.575-1.412-3.99-1.35-5.494.154-1.49 1.49-1.565 
      3.875-.192 5.451L12 18.654l7.02-7.03c1.374-1.577 
      1.299-3.959-.193-5.454z"
                    ></path>
                  </svg>
                )}
                {/* <span className="text-sm font-medium dark:text-white">
                  {likeData?.total ?? 0}
                </span> */}
              </div>
            </div>
            <div className="dropdown rounded-xl border border-jacarta-100 bg-white hover:bg-jacarta-100 dark:border-jacarta-600 dark:bg-jacarta-700 dark:hover:bg-jacarta-600">
              <Link
                href="#"
                className="dropdown-toggle inline-flex h-10 w-10 items-center justify-center text-sm"
                role="button"
                id="collectionShare"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-tippy-content="Share"
                onClick={(e) => handleShare(e, data?.link && data?.link)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  className="h-4 w-4 fill-jacarta-500 dark:fill-jacarta-200"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M13.576 17.271l-5.11-2.787a3.5 3.5 0 1 1 0-4.968l5.11-2.787a3.5 3.5 0 1 1 .958 1.755l-5.11 2.787a3.514 3.514 0 0 1 0 1.458l5.11 2.787a3.5 3.5 0 1 1-.958 1.755z" />
                </svg>
              </Link>
              <div
                className="dropdown-menu dropdown-menu-end z-10 hidden min-w-[200px] whitespace-nowrap rounded-xl bg-white py-4 px-2 text-left shadow-xl dark:bg-jacarta-800"
                aria-labelledby="collectionShare"
              >
                {/* <Socials /> */}
              </div>
              {/* <Link
                href="#"
                onClick={(e) => handleShare(e, data?.link && data?.link)}
                rel="noopener noreferrer"
                aria-label="Share on WhatsApp"
                className="flex items-center"
                data-tippy-content="Share"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  className="h-4 w-4 fill-jacarta-500 dark:fill-jacarta-200"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M13.576 17.271l-5.11-2.787a3.5 3.5 0 1 1 0-4.968l5.11-2.787a3.5 3.5 0 1 1 .958 1.755l-5.11 2.787a3.514 3.514 0 0 1 0 1.458l5.11 2.787a3.5 3.5 0 1 1-.958 1.755z" />
                </svg>
              </Link> */}
            </div>
            {/* <div className="dropdown rounded-xl border border-jacarta-100 bg-white hover:bg-jacarta-100 dark:border-jacarta-600 dark:bg-jacarta-700 dark:hover:bg-jacarta-600">
              <a
                href="#"
                className="dropdown-toggle inline-flex h-10 w-10 items-center justify-center text-sm"
                role="button"
                id="collectionActions"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <svg
                  width="16"
                  height="4"
                  viewBox="0 0 16 4"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="fill-jacarta-500 dark:fill-jacarta-200"
                >
                  <circle cx="2" cy="2" r="2" />
                  <circle cx="8" cy="2" r="2" />
                  <circle cx="14" cy="2" r="2" />
                </svg>
              </a>
              <div
                className="dropdown-menu dropdown-menu-end z-10 hidden min-w-[200px] whitespace-nowrap rounded-xl bg-white py-4 px-2 text-left shadow-xl dark:bg-jacarta-800"
                aria-labelledby="collectionActions"
              >
                <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                  New bid
                </button>
                <hr className="my-2 mx-4 h-px border-0 bg-jacarta-100 dark:bg-jacarta-600" />
                <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                  Refresh Metadata
                </button>
                <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                  Share
                </button>
                <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                  Report
                </button>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
