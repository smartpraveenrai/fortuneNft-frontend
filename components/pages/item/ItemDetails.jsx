"use client"
import Tabs from "./Tabs";
import { allItems } from "@/data/item";
import Image from "next/image";
import Link from "next/link";
import Timer from "./Timer";
import { mthtLogo, UPLOAD_URL } from "@/libs/api/const";
import { useFetchNftDetails } from "@/services/nftService";
import Loader from "@/components/common/ui/Loader";
import PlaceBidModal from "@/components/pages/modal/PlaceBidModal";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import toast from "react-hot-toast";
import { useDislike, useFetchLikes, useLike } from "@/services/customerService";
export default function ItemDetails({ id }) {
  const { isLoggedIn } = useAuth();
  const [isToggled, setIsToggled] = useState(false);
  const { data, isLoading, error, refetch } = useFetchNftDetails(id);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: likeData, refetch: refetchLikes } = useFetchLikes(id, "nft");

  const likeMutation = useLike();
  const dislikeMutation = useDislike();

  const handleLikeToggle = (id) => {
    if (!isLoggedIn) return toast.error("Please login to like!");

    const payload = { itemId: id, itemType: "nft" };

    if (isToggled) {

      // already liked → now dislike
      dislikeMutation.mutate(payload, {
        onSuccess: () => {
          refetchLikes();
          setIsToggled(!isToggled);
        }
      });
    } else {
      // not liked → now like
      likeMutation.mutate(payload, {
        onSuccess: () => {
          refetchLikes();
          setIsToggled(!isToggled);
        }
      });
    }
  };

  const item = allItems.filter((elm) => elm.id == id)[0] || allItems[0];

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



  const [selectedItemId, setSelectedItemId] = useState(null);
  const [itemPrice, setItemPrice] = useState(null);
  const [nftName, setNftName] = useState("");

  const handlePlaceBid = (nftId, price, name) => {
    console.log("handlePlaceBid");

    if (!isLoggedIn) {
      toast.error("Please login first to place an order");
      return;
    }
    setSelectedItemId(nftId)
    setItemPrice(price)
    setNftName(name)
    setIsModalOpen(true)

  };
  return (
    <>
      {isModalOpen && (
        <PlaceBidModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          nftId={selectedItemId}
          nftPrice={itemPrice}
          nftName={nftName}
          onSuccess={() => refetch()}
        />
      )}
      <section className="relative pt-12 pb-24 lg:py-24 ">
        {isLoading ? (
          <Loader />
        ) : (
          <>
            <picture className="pointer-events-none absolute inset-0 -z-10 dark:hidden">
              <Image
                width={1920}
                height={789}
                src="/img/gradient_light.jpg"
                alt="gradient"
                className="h-full w-full"
              />
            </picture>
            <div className="container">
              {/* Item */}
              <div className="md:flex md:flex-wrap">
                {/* Image */}
                <figure className="mb-8 md:w-2/5 md:flex-shrink-0 md:flex-grow-0 md:basis-auto lg:w-1/2">
                  <Image
                    width={540}
                    height={670}
                    // src={"/img/products/item_single_large.jpg"}
                    src={`${UPLOAD_URL}/${data?.image}`}
                    alt="item"
                    className="cursor-pointer rounded-2.5xl w-[100%]"
                    data-bs-toggle="modal"
                    data-bs-target="#imageModal"
                  />

                  {/* Modal */}
                  <div
                    className="modal fade"
                    id="imageModal"
                    tabIndex="-1"
                    aria-hidden="true"
                  >
                    <div className="modal-dialog !my-0 flex h-full items-center justify-center p-4">
                      <Image
                        width={787}
                        height={984}
                        src={`${UPLOAD_URL}/${data?.image}`}
                        alt="item"
                      />
                    </div>

                    <button
                      type="button"
                      className="btn-close absolute top-6 right-6"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        className="h-6 w-6 fill-white"
                      >
                        <path fill="none" d="M0 0h24v24H0z" />
                        <path d="M12 10.586l4.95-4.95 1.414 1.414-4.95 4.95 4.95 4.95-1.414 1.414-4.95-4.95-4.95 4.95-1.414-1.414 4.95-4.95-4.95-4.95L7.05 5.636z" />
                      </svg>
                    </button>
                  </div>
                  {/* end modal */}
                </figure>

                {/* Details */}
                <div className="md:w-3/5 md:basis-auto md:pl-8 lg:w-1/2 lg:pl-[3.75rem]">
                  {/* Collection / Likes / Actions */}
                  <div className="mb-3 flex">
                    {/* Collection */}
                    <div className="flex items-center">
                      <Link
                        href={`/collections`}
                        className="mr-2 text-sm font-bold text-accent"
                      >
                        {data?.collectionId.name}
                      </Link>
                      <span
                        className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-green dark:border-jacarta-600"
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
                      </span>
                    </div>

                    {/* Likes / Actions */}
                    <div className="ml-auto flex space-x-2">
                      <div
                        onClick={() => handleLikeToggle(id)}
                        className="flex items-center space-x-2 rounded-xl border border-jacarta-100 bg-white px-4 py-2 cursor-pointer dark:border-jacarta-600 dark:bg-jacarta-700"
                      >
                        {/* Heart Icon */}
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

                        {/* Like Count */}
                        <span className="text-sm font-medium dark:text-white">
                          {likeData?.total ?? 0}
                        </span>
                      </div>

                      {/* Actions */}
                      {/* <div className="dropdown rounded-xl border border-jacarta-100 bg-white hover:bg-jacarta-100 dark:border-jacarta-600 dark:bg-jacarta-700 dark:hover:bg-jacarta-600">
                        <Link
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
                            <circle cx="2" cy="2" r="2"></circle>
                            <circle cx="8" cy="2" r="2"></circle>
                            <circle cx="14" cy="2" r="2"></circle>
                          </svg>
                        </Link>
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
                          <button
                            onClick={(e) =>
                              handleShare(e, data?.link && data?.link)
                            }
                            className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600"
                          >
                            Share
                          </button>
                          <button className="block w-full rounded-xl px-5 py-2 text-left font-display text-sm transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600">
                            Report
                          </button>
                        </div>
                      </div> */}
                    </div>
                  </div>

                  <h1 className="mb-4 font-display text-4xl font-semibold text-jacarta-700 dark:text-white">
                    {/* {item.title ? item.title : "CryptoGuysNFT"} */}
                    {data?.name ? data.name : "CryptoGuysNFT"}
                  </h1>

                  <div className="mb-8 flex items-center space-x-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <span className="-ml-1 px-2" data-tippy-content="ETH">
                        {/* <svg
                          version="1.1"
                          xmlns="http://www.w3.org/2000/svg"
                          x="0"
                          y="0"
                          viewBox="0 0 1920 1920"
                          // xml:space="preserve"
                          className="mr-1 h-4 w-4"
                        >
                          <path
                            fill="#8A92B2"
                            d="M959.8 80.7L420.1 976.3 959.8 731z"
                          ></path>
                          <path
                            fill="#62688F"
                            d="M959.8 731L420.1 976.3l539.7 319.1zm539.8 245.3L959.8 80.7V731z"
                          ></path>
                          <path
                            fill="#454A75"
                            d="M959.8 1295.4l539.8-319.1L959.8 731z"
                          ></path>
                          <path
                            fill="#8A92B2"
                            d="M420.1 1078.7l539.7 760.6v-441.7z"
                          ></path>
                          <path
                            fill="#62688F"
                            d="M959.8 1397.6v441.7l540.1-760.6z"
                          ></path>
                        </svg> */}
                        <Image
                          src={mthtLogo} // variable for image URL
                          alt="Logo"
                          width={30}
                          height={30}
                        />
                      </span>
                      <span className="text-sm font-medium tracking-tight text-green">
                        {data.price} USDT
                      </span>
                      {item.status === "purchased" && (
                        <div className="mt-7 flex items-center justify-between">
                          <span className="dark:text-jacarta-300 font-display ">
                            Purchase By
                          </span>

                          {/* Static ETH icon */}
                          <span className="text-jacarta-700 dark:text-jacarta-100">
                            {" "}
                            <span className="font-display text-accent">
                              {item.buyer}
                            </span>
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-jacarta-400 dark:text-jacarta-300">
                      Highest bid
                    </span>
                    <span className="text-sm text-jacarta-400 dark:text-jacarta-300">
                      1/1 available
                    </span>
                  </div>

                  <p className="mb-10 dark:text-jacarta-300">
                    {data?.description
                      ? data.description
                      : `
                Neque aut veniam consectetur magnam libero, natus eius numquam
                reprehenderit hic at, excepturi repudiandae magni optio odio
                doloribus? Facilisi lobortisal morbi fringilla urna amet sed
                ipsum.
                `}
                  </p>

                  {/* Creator / Owner */}
                  <div className="mb-8 flex flex-wrap">
                    {data.status === "purchased" && (
                      <div className="mr-8 mb-4 flex">
                        <figure className="mr-4 shrink-0">
                          <Link href={`#`} className="relative block">
                            <Image
                              width={48}
                              height={48}
                              src="/img/avatars/avatar_30.png"
                              alt="avatar 7"
                              className="rounded-2lg"
                              loading="lazy"
                            />
                            <div
                              className="absolute -right-3 top-[60%] flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-green dark:border-jacarta-600"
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
                          </Link>
                        </figure>

                        <div className="flex flex-col justify-center">
                          <span className="block text-sm text-jacarta-400 dark:text-white">
                            <strong> Purchase By</strong>
                          </span>
                          <Link href={`#`} className="block text-red">
                            <span className="text-sm font-bold">
                              {data.buyer}
                            </span>
                          </Link>
                        </div>
                      </div>
                    )}
                    <div className="mb-4 flex">
                      <figure className="mr-4 shrink-0">
                        <Link href={`/user/4`} className="relative block">
                          <Image
                            width={48}
                            height={48}
                            src="/img/avatars/avatar_1.webp"
                            alt="avatar 1"
                            className="rounded-2lg"
                            loading="lazy"
                          />
                          <div
                            className="absolute -right-3 top-[60%] flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-green dark:border-jacarta-600"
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
                        </Link>
                      </figure>
                      <div className="flex flex-col justify-center">
                        <span className="block text-sm text-jacarta-400 dark:text-white">
                          Owned by
                        </span>
                        <Link href={`#`} className="block text-accent">
                          <span className="text-sm font-bold">Fortune-NFT</span>
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Bid */}
                  {/* <div className="rounded-2lg border border-jacarta-100 bg-white p-8 dark:border-jacarta-600 dark:bg-jacarta-700">
                    <div className="mb-8 sm:flex sm:flex-wrap">
                      
                      <div className="sm:w-1/2 sm:pr-4 lg:pr-8">
                        <div className="block overflow-hidden text-ellipsis whitespace-nowrap">
                          <span className="text-sm text-jacarta-400 dark:text-jacarta-300">
                            Highest bid by{" "}
                          </span>
                          <Link
                            href={`/user/9`}
                            className="text-sm font-bold text-accent"
                          >
                            0x695d2ef170ce69e794707eeef9497af2de25df82
                          </Link>
                        </div>
                        <div className="mt-3 flex">
                          <figure className="mr-4 shrink-0">
                            <Link href={`/user/8`} className="relative block">
                              <Image
                                width={48}
                                height={48}
                                src="/img/avatars/avatar_4.jpg"
                                alt="avatar"
                                className="rounded-2lg"
                                loading="lazy"
                              />
                            </Link>
                          </figure>
                          <div>
                            <div className="flex items-center whitespace-nowrap">
                              <span
                                className="-ml-1 px-2"
                                data-tippy-content="ETH"
                              >
                                <svg
                                  version="1.1"
                                  xmlns="http://www.w3.org/2000/svg"
                                  x="0"
                                  y="0"
                                  viewBox="0 0 1920 1920"
                                  xml:space="preserve"
                                  className="h-5 w-5"
                                >
                                  <path
                                    fill="#8A92B2"
                                    d="M959.8 80.7L420.1 976.3 959.8 731z"
                                  ></path>
                                  <path
                                    fill="#62688F"
                                    d="M959.8 731L420.1 976.3l539.7 319.1zm539.8 245.3L959.8 80.7V731z"
                                  ></path>
                                  <path
                                    fill="#454A75"
                                    d="M959.8 1295.4l539.8-319.1L959.8 731z"
                                  ></path>
                                  <path
                                    fill="#8A92B2"
                                    d="M420.1 1078.7l539.7 760.6v-441.7z"
                                  ></path>
                                  <path
                                    fill="#62688F"
                                    d="M959.8 1397.6v441.7l540.1-760.6z"
                                  ></path>
                                </svg>
                                <Image
                                  src={mthtLogo} // variable for image URL
                                  alt="Logo"
                                  width={100}
                                  height={100}
                                />
                              </span>
                              <span className="text-lg font-medium leading-tight tracking-tight text-green">
                                {data.price} USDT
                              </span>
                            </div>
                            <span className="text-sm text-jacarta-400 dark:text-jacarta-300">
                              ~10,864.10
                            </span>
                          </div>
                        </div>
                      </div>

                     
                      <div className="mt-4 dark:border-jacarta-600 sm:mt-0 sm:w-1/2 sm:border-l sm:border-jacarta-100 sm:pl-4 lg:pl-8">
                        <span className="js-countdown-ends-label text-sm text-jacarta-400 dark:text-jacarta-300">
                          Auction ends in
                        </span>
                        <Timer />
                      </div>
                    </div>

                            <a
                          href="#"
                          data-bs-toggle="modal"
                          data-bs-target="#placeBidModal"
                          className="inline-block w-full rounded-full bg-accent py-3 px-8 text-center font-semibold text-white shadow-accent-volume transition-all hover:bg-accent-dark"
                        >
                          Place Bid
                        </a>
                  </div> */}
                  {data.status === "purchased" ? (
                    <button
                      disabled
                      className="inline-block w-full rounded-full bg-red py-3 px-8 text-center font-semibold text-white  transition-all"
                    >
                      Purchased
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        handlePlaceBid(data._id, data.price, data.name)
                      }
                      // disabled={true}
                      className="inline-block w-full rounded-full bg-accent py-3 px-8 text-center font-semibold text-white shadow-accent-volume transition-all hover:bg-accent-dark"
                    >
                      Buy NFT
                    </button>
                  )}
                  {/* end bid */}
                </div>
                {/* end details */}
              </div>

              {/* Tabs */}
              {/* <Tabs /> */}
              {/* end tabs */}
            </div>
          </>
        )}
      </section>
    </>
  );
}
