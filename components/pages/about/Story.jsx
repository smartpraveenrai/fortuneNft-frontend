/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";

export default function Story() {
  return (
    <section className="relative py-24 dark:bg-jacarta-800">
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
        <div className="lg:flex lg:justify-between">
          <div className="lg:w-[55%]">
            <div className="relative">
              <svg
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto mt-8 w-[80%] rotate-[8deg]"
              >
                <defs>
                  <clipPath id="clipping" clipPathUnits="userSpaceOnUse">
                    <path
                      d="
                    M 0, 100
                    C 0, 17.000000000000004 17.000000000000004, 0 100, 0
                    S 200, 17.000000000000004 200, 100
                        183, 200 100, 200
                        0, 183 0, 100
                "
                      fill="#9446ED"
                    ></path>
                  </clipPath>
                </defs>
                <g clipPath="url(#clipping)">
                  <image
                    href="/images/story.jpg"
                    width="200"
                    height="200"
                    clipPath="url(#clipping)"
                  />
                </g>
              </svg>
              <Image
                width={740}
                height={602}
                src="/images/3D_elements.png"
                alt="image"
                className="absolute top-0 animate-fly"
              />
            </div>
          </div>

          <div className="py-20 lg:w-[45%] lg:pl-16">
            <h2 className="mb-6 font-display text-2xl text-jacarta-700 dark:text-white">
              Get Experience. We're A Results Driven Team.
            </h2>
            <p className="mb-8 text-lg leading-normal dark:text-jacarta-300">
              As the development and marketing team behind FortuneNFT.world, we
              are committed to building a robust, user-friendly, and
              future-ready NFT ecosystem. Our development team focuses on
              seamless blockchain integration, multi-chain compatibility, and
              scalable smart contract architecture to ensure secure and
              efficient NFT transactions. Meanwhile, our marketing team is
              driven by the mission to educate, engage, and expand our global
              community, positioning FortuneNFT as a trusted platform for
              buying, selling, staking, and bidding NFTs. Together, we are
              working to bridge real-world utility with digital ownership,
              making NFTs more accessible, valuable, and rewarding for creators,
              collectors, and investors alike.
            </p>
            <p className="mb-10 dark:text-jacarta-300">
              We are increasingly excited about the potential of FortuneNFT,
              especially in immersive platforms like The Sandbox and
              Decentraland. These metaverse environments, led by visionaries
              like Sébastien Borget (The Sandbox) and Esteban Ordano
              (Decentraland), are transforming how users interact with digital
              spaces — enabling them to build, own, and monetize experiences in
              a decentralized world.We explore new revenue models and ownership
              mechanics, FortuneNFT’s integration possibilities with platforms
              like The Sandbox and Decentraland open up unique opportunities for
              parking slots, land ownership, staking mechanisms, and interactive
              collectibles that generate income in-game and on-chain. With
              metaverse adoption accelerating and major funding flowing into the
              space — such as The Sandbox’s $93M raise led by SoftBank — the
              role of utility-driven NFTs like those from FortuneNFT is becoming
              increasingly vital. They are not just digital assets; they are
              functional tools that unlock value in virtual economies,
              redefining what it means to own and earn in the metaverse.
            </p>
            <div className="flex space-x-4 sm:space-x-10">
              <div className="flex space-x-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  className="h-8 w-8 shrink-0 fill-accent"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-.997-4L6.76 11.757l1.414-1.414 2.829 2.829 5.656-5.657 1.415 1.414L11.003 16z" />
                </svg>
                <div>
                  <span className="block font-display text-xl text-jacarta-700 dark:text-white">
                    11,2k+
                  </span>
                  <span className="text-jacarta-700 dark:text-jacarta-300">
                    Products launched
                  </span>
                </div>
              </div>
              <div className="flex space-x-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  className="h-8 w-8 shrink-0 fill-accent"
                >
                  <path fill="none" d="M0 0h24v24H0z" />
                  <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-.997-4L6.76 11.757l1.414-1.414 2.829 2.829 5.656-5.657 1.415 1.414L11.003 16z" />
                </svg>
                <div>
                  <span className="block font-display text-xl text-jacarta-700 dark:text-white">
                    99,7%
                  </span>
                  <span className="text-jacarta-700 dark:text-jacarta-300">
                    Satisfaction Rate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
