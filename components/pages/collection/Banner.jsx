import { UPLOAD_URL } from "@/libs/api/const";
import Image from "next/image";

export default function Banner({ bannerImg }) {
  // const bannerSrc = bannerImg
  //   ? `${UPLOAD_URL}/uploads/collections/${bannerImg}`
  //   : "/img/collections/collection_banner.jpg"; // fallback image

  return (
    <div className="relative">
      {/* <Image
        src={`${UPLOAD_URL}/uploads/collections/${bannerImg}`}
        width={1920}
        height={300}
        alt="banner"
        className="h-[18.75rem] object-cover"
      /> */}
      {bannerImg && (
        <Image
          width={1920}
          height={300}
          alt="banner"
          src={
              `${UPLOAD_URL}/uploads/collections/${bannerImg}`
             
          }
          className="h-[18.75rem] object-cover"
        />
      )}
    </div>
  );
}
