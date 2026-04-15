'use client';
import Image from 'next/image';
import React from 'react';

export default function WalletCard({
  title,
  subTitle,
  amount,
  unit = 'USDT',
  imgsrc,
  gradient = 'bg-[linear-gradient(135deg,_#3f62c0,_#5377d7)]',
  wallet
}) {
  const defaultImg = "/img/crypto-trading/bnb.png";
  return (
    <div
      className={`walletcardwrapper flex items-center rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-600 dark:bg-jacarta-700  items-center gap-4 min-h-[85px]`}
    >
      <div className="content-center ">
       {
  imgsrc?.light && imgsrc?.dark ? (
    <>
      {/* Light Image */}
      <Image
        src={imgsrc.light}
        width={30}
        height={30}
        alt="light-img"
        className="block dark:hidden"
      />

      {/* Dark Image */}
      <Image
        src={imgsrc.dark}
        width={30}
        height={30}
        alt="dark-img"
        className="hidden dark:block"
      />
    </>
  ) : (
    // Default (for all other cards)
    <Image
      src={imgsrc}
      width={30}
      height={30}
      alt="img"
    />
  )
}
      </div>

      <div className="flex w-full items-center justify-between">
        <h4 className="text-[16px] font-medium text-jacarta-700 dark:text-white leading-[1.3]">
          {title}
          <p className="text-[12px] ">{subTitle || 'Binance Smart Chain'}</p>
        </h4>

        <div className="text-end flex flex-col gap-0">
          <h2 className="md:text-lg text-[18px] text-accent font-semibold mb-0 ">
            {wallet?.toFixed(2) ?? 0}
            {/* <span className="text-sm">{unit}</span> */}
          </h2>
          <h2 className="sm:text-sm text-[12px] font-medium text-slate-300 -mt-1">
            ${amount ? amount.toFixed(2) : "0.00"} USDT
          </h2>
        </div>
      </div>
    </div>
  );
}
