"use client";

import React, { useRef, forwardRef, useImperativeHandle } from "react";
import * as htmlToImage from "html-to-image";
import download from "downloadjs";
import { maskEmail } from "@/utlis";
import { UPLOAD_PATH_URL } from "@/libs/api/const";

const safeFixed = (val, digits = 2) =>
  typeof val === "number" && isFinite(val) ? val.toFixed(digits) : "0.00";

const safeInt = (val) => (typeof val === "number" && isFinite(val) ? val : 0);

const ProfileCard = forwardRef(({ user }, ref) => {
  const cardRef = useRef(null);

  const waitForImages = async (node) => {
    const images = Array.from(node.querySelectorAll("img"));
    await Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            if (img.complete && img.naturalHeight !== 0) return resolve();
            img.onload = resolve;
            img.onerror = resolve;
          })
      )
    );
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  const downloadImage = async () => {
    if (!cardRef.current) return;
    try {
      await waitForImages(cardRef.current);
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: window.devicePixelRatio || 1,
        backgroundColor: "#ffffff",
      });
      download(dataUrl, "profile-card.png");
    } catch (err) {
      console.error("PNG failed, trying JPEG fallback:", err);
      try {
        const fallback = await htmlToImage.toJpeg(cardRef.current, {
          cacheBust: true,
          pixelRatio: 1,
          quality: 0.9,
          backgroundColor: "#ffffff",
        });
        download(fallback, "profile-card.jpg");
      } catch (fallbackErr) {
        console.error("Image generation failed:", fallbackErr);
        alert("Failed to generate image. Please try again.");
      }
    }
  };

  useImperativeHandle(ref, () => ({ downloadImage }));

  const profileSrc = user?.profileimage
    ? `${UPLOAD_PATH_URL}${user.profileimage}`
    : "/images/userimg.png";

  const rankSrc = user?.rankimage
    ? `${UPLOAD_PATH_URL}${user.rankimage}`
    : "/images/userimg.png";

  const fullName = `${user?.firstname ?? ""} ${user?.lastname ?? ""}`.trim() || "—";
  const email = maskEmail(user?.email ?? "");
  const rankCount = safeInt(user?.rankCount);
  const boosterStage = safeInt(user?.boosterstage);

  return (
    <div ref={cardRef} className="flex justify-center items-center">
      <div className="relative max-w-[520px] w-[580px] h-[780px] bg-[url('/images/profile-card-bg.png')] bg-no-repeat bg-contain bg-center rounded-xl shadow-lg overflow-hidden">
        <div className="rounded-[10px]">
          {/* Profile & Rank Images */}
          <div className="flex gap-4 items-center pt-16 pb-8 mx-8">
            <div className="rounded-full bg-gray-300">
              <img
                src={profileSrc}
                alt="Profile"
                width={172}
                className="rounded-full object-cover absolute left-[50.25%] -translate-x-1/2 top-[82px]"
                crossOrigin="anonymous"
                loading="eager"
                decoding="sync"
              />
              <img
                src={rankSrc}
                alt="Rank"
                width={80}
                className="rounded-full object-cover absolute right-[28%] translate-x-1/2 top-[130px]"
                crossOrigin="anonymous"
                loading="eager"
                decoding="sync"
              />
            </div>

            {/* Name & Email */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[300px] text-center userinfo">
              <div className="mt-2 text-lg font-extrabold text-white">{fullName}</div>
              <div className="text-sm text-gray-500 blur-xs">{email}</div>
            </div>

            {/* Stars & Badges */}
            <div className="starsnbadges absolute right-[50%] translate-x-1/2 top-[380px]">
              <div className="flex justify-center ml-[8px]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img
                    key={i}
                    src={i < rankCount ? "/images/star.png" : "/images/star-faded.png"}
                    alt="star"
                    width={25}
                    className="rounded-full object-cover mr-[8px]"
                    crossOrigin="anonymous"
                    loading="eager"
                    decoding="sync"
                  />
                ))}
              </div>
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <img
                    key={i}
                    src={i < boosterStage ? "/images/badge-colored.png" : "/images/badge-faded.png"}
                    alt="badge"
                    width={i === 0 ? 40 : 32}
                    className="rounded-full object-cover mr-[1px]"
                    crossOrigin="anonymous"
                    loading="eager"
                    decoding="sync"
                  />
                ))}
              </div>
            </div>

            {/* Today's Reward */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[475px] text-center text-[#ba74c6] affliateinfo-today text-3xl font-thin font-pdf">
              {safeFixed(user?.todayAffiliateReward)}
              <span className="text-md">MTHT</span>
            </div>

            {/* Stats */}
            <div className="absolute left-[50%] -translate-x-1/2 top-[560px]">
              <div className="text-2xl font-thin font-pdf text-white mb-1">
                <div className="text-xs -mb-1 opacity-30">Total Community</div>
                {safeInt(user?.communityusers)}
              </div>
              <div className="affliateinfo-today text-2xl font-thin font-pdf text-white mb-1">
                <div className="text-xs -mb-1 opacity-30">Total Rewards</div>
                {safeFixed(user?.totalreward)}
                <span className="text-md">MTHT</span>
              </div>
              <div className="affliateinfo-today text-2xl font-thin font-pdf text-white">
                <div className="text-xs -mb-1 opacity-30">Total Community Holdings</div>
                {safeFixed(user?.totalholding)}
                <span className="text-md">MTHT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

ProfileCard.displayName = "ProfileCard";
export default ProfileCard;