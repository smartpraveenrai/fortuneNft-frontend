'use client';
import Image from "next/image";
import { useRef } from "react";
import { MdDownload } from "react-icons/md";

export default function Banner() {

    const downloadCardRef = useRef(null);

    const handleDownload = async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));

    try {
      if (downloadCardRef.current) {
        await downloadCardRef.current.downloadImage();
      }
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div className="relative">
      <Image
        width={1920}
        height={300}
        src="/img/user/banner.jpg"
        alt="banner"
        className="h-[18.75rem] object-cover"
      />
       {/* <div
          onClick={handleDownload}
          className="cursor-pointer bg-jacarta-50 dark:bg-jacarta-700 hover:bg-jacarta-50 dark:bg-jacarta-700/90 transition-all duration-200 rounded-lg px-3.5 py-2.5 flex items-center gap-2 text-black justify-center bio text-md text-center my-5 max-w-[320px] mx-auto absolute right-3 -top-1 z-9"
        >
          <MdDownload size={24} className="text-yellow-500" />
        </div> */}
    </div>
  );
}
