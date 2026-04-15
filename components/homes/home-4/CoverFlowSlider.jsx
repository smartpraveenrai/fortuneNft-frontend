"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import Image from "next/image";
import Link from "next/link";
import { UPLOAD_URL } from "@/libs/api/const";
import Loader from "@/components/common/ui/Loader";

export default function CoverFlowSlider({ nft = [], onNext, onPrev, isLoading }) {
  const items = Array.isArray(nft) ? nft : [nft];


  return (
    <div className="relative px-6 pb-16 sm:px-0">
      {isLoading ? (
        <Loader />
      ) : (
        <Swiper
          breakpoints={{
            100: { slidesPerView: 1 },
            575: { slidesPerView: 3 },
            992: { slidesPerView: 5 },
          }}
          slidesPerGroupAuto
          effect="coverflow"
          grabCursor
          centeredSlides
          loop={items.length > 1}
          coverflowEffect={{
            rotate: 30,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          modules={[EffectCoverflow, Navigation]}
          navigation={{
            nextEl: ".snbn7",
            prevEl: ".snbp7",
          }}
          className="swiper coverflow-slider !py-5"
        >
          {items.map((elm, i) => (
            <SwiperSlide key={elm._id || i}>
              <article>
                <div className="block overflow-hidden rounded-2.5xl bg-white shadow-md hover:shadow-lg dark:bg-jacarta-700">
                  <figure className="relative">
                    <Link href={`/item/${elm._id}`}>
                      {elm.video ? (
                        <video
                          height={430}
                          width={379}
                          src={`${UPLOAD_URL}/${elm.video}`}
                          className="h-[430px] w-full object-cover"
                          autoPlay
                          muted
                          loop
                        />
                      ) : (
                        <Image
                          src={`${UPLOAD_URL}/${elm.image}`}
                          alt={elm.name}
                          className="h-[430px] w-full object-cover"
                          height={430}
                          width={379}
                        />
                      )}
                    </Link>
                  </figure>

                                    {/* <Link href={`/item/${elm._id}`}>
                      <video
                        className="h-[430px] w-full object-cover rounded-2.5xl"
                        src={`/videos/${["test1.mp4", "test2.mp4", "test3.mp4"][i % 3]}`}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
                    </Link> */}

                  <div className="p-6">
                    <div className="flex">
                      <Link
                        href={`/user/${elm.creator?._id}`}
                        className="shrink-0"
                      >
                        <Image
                          width={40}
                          height={40}
                          src={`${UPLOAD_URL}/${elm.image}`}
                          alt="avatar"
                          className="mr-4 h-10 w-10 rounded-full"
                        />
                      </Link>

                      <div>
                        <Link href={`/item/${elm._id}`} className="block">
                          <span className="font-display text-lg text-jacarta-700 hover:text-accent dark:text-white">
                            {elm.name}
                          </span>
                        </Link>
                        <span className="text-2xs text-accent">
                          {elm.collectionId?.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* Prev Button */}
      <div
        className="snbp7 swiper-button-prev absolute top-1/2 left-4 z-10 -mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-white-volume cursor-pointer"
        onClick={onPrev}
      >
        ◀
      </div>

      {/* Next Button */}
      <div
        className="snbn7 swiper-button-next absolute top-1/2 right-4 z-10 -mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-white-volume cursor-pointer"
        onClick={onNext}
      >
        ▶
      </div>
    </div>
  );
}
