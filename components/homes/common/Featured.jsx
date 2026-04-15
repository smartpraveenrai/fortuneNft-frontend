"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { UPLOAD_URL } from "@/libs/api/const";
import { useFetchNftCollectionList } from "@/services/nftService";
import Loader from "@/components/common/ui/Loader";

export default function Featured() {

  // 🔥 Fetch only featured=true from API
  const { data, isLoading, refetch } = useFetchNftCollectionList({
    page: 1,
    limit: 50,
    featured: true,
  });

  // API data
  // const featuredCollections = data || [];
const featuredCollections = Array.isArray(data?.data) ? data.data : [];

  if (isLoading) return <Loader />;

  return (
    <section className="py-24">
      <div className="container">
        <h2 className="mb-8 text-center font-display text-3xl text-jacarta-700 dark:text-white">
          <span
            className="mr-1 inline-block h-6 w-6 bg-contain bg-center text-xl"
            style={{
              backgroundImage:
                "url(https://cdn.jsdelivr.net/npm/emoji-datasource-apple@7.0.2/img/apple/64/1f4a5.png)",
            }}
          ></span>
          Featured Collections
        </h2>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={30}
            slidesPerView={5}
            breakpoints={{
              100: { slidesPerView: 1 },
              420: { slidesPerView: 1 },
              565: { slidesPerView: 2 },
              1000: { slidesPerView: 3 },
              1100: { slidesPerView: 4 },
            }}
            navigation={{
              nextEl: ".snbn5",
              prevEl: ".snbp5",
            }}
            className="swiper collections-slider !py-5"
          >
            {featuredCollections.map((elm, i) => (
              <SwiperSlide key={i}>
                <article>
                  <div className="rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700">

                    {/* Banner Image */}
                    <Link href={`/collection/${elm._id}`} className="flex space-x-[0.625rem]">
                      <span className="w-[74.5%]">
                        <Image
                          width={152}
                          height={242}
                          src={`${UPLOAD_URL}/${elm.nfts[0]?.image}`}
                          alt={elm.name}
                          className="h-full w-full rounded-[0.625rem] object-cover"
                        />
                      </span>

                      {/* Side Logo */}
                      <span className="flex w-1/3 flex-col space-y-[0.625rem]">
                        {elm.nfts?.slice(1).map((nft) => (
                          <Image
                            key={nft._id}
                            width={68}
                            height={74}
                            src={`${UPLOAD_URL}/${nft.image}`}
                            alt="nft"
                            className="h-full rounded-[0.625rem] object-cover"
                          />
                        ))}
                      </span>
                    </Link>

                    {/* Name */}
                    <Link
                      href={`/collection/${elm._id}`}
                      className="mt-4 block font-display text-base text-jacarta-700 hover:text-accent dark:text-white"
                    >
                      {elm.name}
                    </Link>

                    {/* Owner & Count */}
                    {/* <div className="mt-2 flex items-center justify-between text-sm font-medium tracking-tight">
                      <div className="flex flex-wrap items-center">
                        <Link href={`/user/${elm.creator?._id}`} className="mr-2 shrink-0">
                          <Image
                            width={20}
                            height={20}
                            src={"/img/avatars/placeholder.png"}
                            alt="owner"
                            className="h-5 w-5 rounded-full"
                          />
                        </Link>

                        <span className="mr-1 dark:text-jacarta-400">by</span>

                        <Link href={`/user/${elm.creator?._id}`} className="text-accent">
                          <span>{elm.creator?.username || "Unknown"}</span>
                        </Link>
                      </div>

                      <span className="text-sm dark:text-jacarta-300">
                        {elm.nftCount} Items
                      </span>
                    </div> */}

                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Buttons */}
          <div className="snbp5 swiper-button-prev absolute top-1/2 -left-4 z-10 h-12 w-12 flex items-center justify-center rounded-full bg-white p-3 cursor-pointer shadow-white-volume">
            <svg width="24" height="24" className="fill-jacarta-700">
              <path d="M10.828 12l4.95 4.95-1.414 1.414L8 12l6.364-6.364 1.414 1.414z" />
            </svg>
          </div>

          <div className="snbn5 swiper-button-next absolute top-1/2 -right-4 z-10 h-12 w-12 flex items-center justify-center rounded-full bg-white p-3 cursor-pointer shadow-white-volume">
            <svg width="24" height="24" className="fill-jacarta-700">
              <path d="M13.172 12l-4.95-4.95 1.414-1.414L16 12l-6.364 6.364-1.414-1.414z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
