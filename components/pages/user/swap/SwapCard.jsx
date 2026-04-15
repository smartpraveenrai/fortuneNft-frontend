"use client";

import React, { useEffect, useState } from "react";
import { FaArrowDown } from "react-icons/fa";
import { BsChevronBarDown, BsCurrencyExchange } from "react-icons/bs";
import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import Image from "next/image";
import { FaChevronDown, FaCircleExclamation } from "react-icons/fa6";
import { IoWalletOutline } from "react-icons/io5";
import { useFetchSwapData, useSwapCurrency } from "@/services/customerService";
import Loader from "@/components/common/ui/Loader";
import TextInput from "@/components/common/ui/input/TextInput";
import toast from "react-hot-toast";
import SpinnerLoader from "@/components/common/Spinner";
import TextInputSwap from "@/components/common/ui/input/TextInputSwap";

const SwapCard = () => {
    const { data, isLoading, refetch } = useFetchSwapData();
    const [didSwap, setDidSwap] = useState(false);

    const [swapData, setSwapdata] = useState({
        from: {
            name: "USDT",
            image: "/images/usdt.png",
            chain: "Binance Smart Chain",
            convertedChainPrice: 0,
        },
        to: {
            name: "MTHT",
            image: "/images/mtht.png",
            chain: "Binance Smart Chain",
            convertedChainPrice: 0,
        },
        convertedPrice: 0,
        insertedPrice: 0,
    });

    const handleSwapChange = () => {
        return; // still disabled per your code
        const currentSwap = swapData;
        setSwapdata((curr) => ({
            ...curr,
            from: currentSwap.to,
            to: currentSwap.from,
        }));
        setDidSwap(true);
    };

    const convertPrices = (current, type) => {
        let convertedPrice = 0;
        let convertedChainPrice = 0;

        if (type === "MTHT") {
            const commissionRate = (data?.settings.usdtconversion ?? 0) / 100;
            convertedPrice =
                current / (data?.settings?.conversionRatio ?? 0) - commissionRate;
            convertedChainPrice =
                convertedPrice * (data?.settings?.conversionRatio ?? 0);
        } else {
            convertedPrice = current / (data?.settings?.conversionRatio ?? 0);
            convertedChainPrice =
                convertedPrice * (data?.settings?.conversionRatio ?? 0);
        }

        return { convertedPrice, convertedChainPrice };
    };

    const handleInsertPriceChange = (insertedPrice) => {
        if (insertedPrice === "") insertedPrice = "1";

        const current = parseFloat(insertedPrice);

        if (swapData.from.name === "MTHT") {
            const { convertedChainPrice, convertedPrice } = convertPrices(
                current,
                swapData.from.name
            );

            setSwapdata((curr) => ({
                ...curr,
                convertedPrice,
                insertedPrice: current,
                to: { ...swapData.to, convertedChainPrice },
                from: {
                    ...swapData.from,
                    convertedChainPrice: current * (data?.settings?.conversionRatio ?? 0),
                },
            }));
        } else {
            const { convertedChainPrice, convertedPrice } = convertPrices(
                current,
                swapData.from.name
            );

            setSwapdata((curr) => ({
                ...curr,
                convertedPrice,
                insertedPrice: current,
                to: { ...swapData.to, convertedChainPrice },
                from: { ...swapData.from, convertedChainPrice: current },
            }));
        }
    };

    const onError = (err) => {
        const message =
            err?.response?.data?.message ?? "Something went wrong please try again.";
        toast.error(message);
    };

    const onSuccess = () => {
        toast.success("Currency swapped successfully.");
    };

    const { mutate, isPending } = useSwapCurrency({ onError, onSuccess });

    const handleSwapCurrent = () => {
        if (swapData.insertedPrice > 0) {
            mutate({
                Amount: swapData.insertedPrice,
                Type: swapData?.from.name === "MTHT" ? "mtht" : "usdt",
            });
        } else {
            toast.error("Price should be greater than 0");
        }
    };

    useEffect(() => {
        refetch();
        handleInsertPriceChange(swapData.insertedPrice?.toString());
    }, []);

    useEffect(() => {
        if (didSwap) {
            handleInsertPriceChange(swapData.insertedPrice?.toString());
            setDidSwap(false);
        }
    }, [didSwap]);

    const setSelectedWalletMaxAmout = () => {
        const walletValue = Number(data?.USDTwallet) || 0;
        const usdtmaxDeposit = Number(walletValue.toFixed(2));

        if (walletValue > 0) {
            handleInsertPriceChange(usdtmaxDeposit.toString());
            setSwapdata((curr) => ({
                ...curr,
                insertedPrice: usdtmaxDeposit,
            }));
        }
    };

    return (
        <div className="container mx-auto mt-8 px-8">

            <div className="dark:text-white text-jacarta-700 flex items-center justify-center lg:p-4">
                <div className="lg:p-6 rounded-2xl w-full">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-semibold">Swap</h2>

                        <div className="flex gap-4">
                            <div className="bg-white px-2 py-2 rounded-full relative w-14">
                                <Image
                                    src="/images/bnblogo.svg"
                                    width={30}
                                    height={30}
                                    alt=""
                                    className="absolute left-0 top-0"
                                />
                                <FaChevronDown size={12} className="dark:text-jacarta-700 ml-auto " />
                            </div>

                            <div className="bg-white px-2 py-2 rounded-full relative w-14">
                                <IoWalletOutline
                                    size={25}
                                    className="absolute -left-0.5 -top-0.5 text-black bg-[#c8c8c8] rounded-full p-1"
                                />
                                <FaChevronDown size={12} className="dark:text-jacarta-700 ml-auto " />
                            </div>
                        </div>
                    </div>

                    {/* From Token */}
                    <div className="relative">
                        <p className="text-jacarta-700 dark:text-white text-sm">From</p>

                        <div className="rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700 dark:text-white text-jacarta-700 py-8 mb-4">
                            <div className="flex sm:flex-row flex-col justify-between sm:items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <Image
                                        src={swapData.from.image}
                                        alt={swapData.from.name}
                                        width={55}
                                        height={55}
                                    />

                                    <div>
                                        <span className="text-lg font-semibold">
                                            {swapData.from.name}
                                        </span>
                                        <p className="text-xs text-jacarta-700 dark:text-white/60 mt-1.5">
                                            {swapData.from.chain}
                                        </p>
                                    </div>  
                                </div>

                                <div className="text-right relative">
                                    <TextInputSwap
                                        placeholder=""
                                        label=""
                                        type="text"
                                        className="w-24"
                                        value={swapData.insertedPrice?.toString()}
                                        onChange={(e) => handleInsertPriceChange(e.target.value)}
                                    />

                                    <div className="text-black mt-0 font-normal text-[12px] text-start">
                                        Available:{" "}
                                        <span className="font-medium">
                                            {data?.USDTwallet.toFixed(2)} USDT
                                        </span>
                                    </div>

                                    <Image
                                        src="/images/tokenicon.svg"
                                        width={30}
                                        height={30}
                                        alt=""
                                        priority
                                        className="absolute lg:top-[28%] top-[25px] right-12 -translate-y-1/2"
                                    />

                                    <p className="text-xs text-jacarta-700 dark:text-white/60 mt-1.5">
                                        =${swapData.from.convertedChainPrice?.toFixed(2)}
                                    </p>

                                    <span
                                        onClick={setSelectedWalletMaxAmout}
                                        className="cursor-pointer absolute text-blue-300 right-6 lg:top-[28%] top-[25px] -translate-y-1/2 text-jacarta-700 "
                                    >
                                        Max
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Arrow */}
                        <div
                            className="flex justify-center mb-4 absolute left-1/2 -translate-x-1/2 md:top-[46.5%] top-[55%] z-10"
                            onClick={handleSwapChange}
                        >
                            <div className="bg-accent shadow-accent-volume transition-all hover:bg-accent-dark hover:rotate-180 duration-300 p-6 rounded-full cursor-pointer">
                                <svg
                                    fill="none"
                                    height="30"
                                    width="30"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M8 16H4l6 6V2H8zm6-11v17h2V8h4l-6-6z"
                                        fill="white"
                                    ></path>
                                </svg>
                            </div>
                        </div>

                        {/* To Token */}
                        <p className="text-jacarta-700 dark:text-white text-sm">To</p>
                        <div className="rounded-2.5xl border border-jacarta-100 bg-white p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-700 dark:text-white text-jacarta-700 py-8 mb-4">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <Image
                                        src={swapData.to.image}
                                        alt={swapData.to.name}
                                        width={55}
                                        height={55}
                                    />

                                    <div>
                                        <span className="text-lg font-semibold">
                                            {swapData.to.name}
                                        </span>
                                        <p className="text-xs text-jacarta-700 dark:text-white/60 mt-1.5">
                                            {swapData.to.chain}
                                        </p>
                                    </div>
                                </div>

                                <div className="text-right">
                                    <p className="text-lg font-bold">
                                        {isNaN(swapData.convertedPrice)
                                            ? "0"
                                            : swapData.convertedPrice.toFixed(2)}
                                    </p>

                                    <p className="text-xs text-jacarta-700 dark:text-white/60 mt-1.5">
                                        =
                                        {isNaN(swapData.to.convertedChainPrice)
                                            ? "0"
                                            : swapData.to.convertedChainPrice.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Info Warning */}
                    <div className="bg-accent text-white text-xs rounded-xl px-6 py-5 mb-4 flex gap-2">
                        <FaCircleExclamation size={30} className="text-white w-10" />
                        Live price feed is fetched directly from the blockchain network in
                        real-time. Proceed with caution.
                    </div>

                    {/* Swap Button */}
                    <button
                        onClick={handleSwapCurrent}
                        disabled={isPending}
                        className="w-full bg-accent hover:bg-accent-dark text-white font-semibold py-4 text-base rounded-lg hover:bg-blue-600 transition"
                    >
                        {isPending ? <SpinnerLoader /> : "Swap"}
                    </button>

                    {/* Footer Info */}
                    <div className="mt-6 text-sm dark:text-white text-jacarta-700 space-y-1">
                        {isLoading ? (
                            <Loader />
                        ) : (
                            <>
                                <p className="mb-3">
                                    Rate{" "}
                                    <span className="float-right">
                                        1 MTHT = {data?.settings?.conversionRatio ?? ""} USDT
                                    </span>
                                </p>

                                <div className="mb-3 flex items-center">
                                    Trading Fee
                                    <div className="ml-auto">
                                        <span
                                            className={`${swapData?.from.name === "MTHT" ? "" : "line-through"
                                                } ml-2`}
                                        >
                                            {swapData?.from.name === "MTHT"
                                                ? data?.settings?.usdtconversion
                                                : "0.00"}{" "}
                                            %
                                        </span>

                                        {swapData?.from.name !== "MTHT" && (
                                            <span className="bg-cyan-500 dark:text-white  px-2.5 py-1 ml-2 text-xs rounded-full">
                                                Free
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <p className="mb-3">
                                    Min. Received{" "}
                                    <span className="float-right">
                                        {data?.settings?.conversionRatio ?? ""} MTHT
                                    </span>
                                </p>

                                <p className="mb-3">
                                    Route <span className="float-right">USDT › MTHT</span>
                                </p>

                                <p className="mb-3">
                                    Price Impact <span className="float-right">0.01%</span>
                                </p>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SwapCard;
