"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import React, { useEffect, useRef, useState } from "react";
// import PageTitle from "@/components/common/ui/pagetitle/PageTitle";
import { FaCopy, FaShareAlt, FaSlackHash } from "react-icons/fa";
import { copyToClipboard } from "@/utlis";
import {
  WALLET_ADDRESS,
  WALLET_OPTIONS,
  WALLET_ADDRESSES,
  QR_CODE_URL,
  WALLET_SHARE_LINK,
  SET_AMOUNT_LINK,
  BTMETA_CONTRACT_ADDRESS,
  BSC_SCAN_LINK,
} from "@/libs/api/const";
import Image from "next/image";
import FileInput from "@/components/common/ui/input/FileInput";
import Button from "@/components/common/ui/input/Button";
import toast from "react-hot-toast";
import {
  useFetchCustomerWallet,
  useUploadScreenshot,
} from "@/services/customerService";
import { IoMdInformationCircle } from "react-icons/io";
import Link from "next/link";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
import SelectInput from "@/components/common/ui/input/Select";
import { faqs3 } from "@/data/faq";

const validationSchema = z.object({
  screenshot: z
    .custom((val) => val instanceof FileList, {
      message: "File is required",
    })
    .refine((files) => files.length > 0, {
      message: "File is required",
    })
    .refine(
      (files) => {
        const file = files[0];
        return ["image/png", "image/jpg", "image/jpeg"].includes(file.type);
      },
      {
        message: "Only PNG, JPG, and JPEG files are allowed",
      }
    ),
});

const Deposit = () => {
  const [resetKey, setResetKey] = useState(0);
  // const {
  //   data: wallet,
  //   isLoading: isLoadingWallet,
  //   refetch: refetchWallet,
  // } = useFetchCustomerWallet();
  const { mutateAsync: uploadScreenshot } = useUploadScreenshot();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      screenshot: undefined,
    },
  });

  const onSubmit = async (data) => {
    const files = data.screenshot;
    if (!files || files.length === 0) {
      toast.error("No file selected");
      return;
    }

    const file = files[0];
    const formData = new FormData();
    formData.append("screenshot", file);

    try {
      const result = await uploadScreenshot(formData);
      toast.success(result.message || "Upload successful");
      reset();
      setResetKey((prev) => prev + 1);
    } catch (err) {
      const message =
        err?.response?.data?.message || err?.message || "Upload failed";
      toast.error(message);
    }
  };

  // const handleShare = (e, link) => {
  //   e.preventDefault();
  //   link = BSC_SCAN_LINK
  //   const urlToOpen = link || (typeof window !== 'undefined' ? window.location.href : '');
  //   if (urlToOpen) {
  //     window.open(urlToOpen, '_blank');
  //   }
  // };

  const handleShare = (e, walletAddress) => {
    e.preventDefault();
    const urlToOpen = `${BSC_SCAN_LINK}/${walletAddress}`;
    window.open(urlToOpen, "_blank");
  };

  // useEffect(() => {
  //   refetchWallet();
  // }, []);

  const spanRef = useRef(null);

  const handleCopy = async () => {
    const text = spanRef.current?.textContent;
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard!");
    } catch {
      toast.error("Failed to copy!");
    }
  };

  const [selectedWallet, setSelectedWallet] = useState(WALLET_ADDRESSES.bnb);

  return (
    <div className="container mx-auto mt-8 px-4">
      <div className="grid gap-x-8">
        <div className="text-slate-200 p-6 pt-0 rounded-md">
          <PageTitle title="Deposit" />

          <div className="text-slate-200 py-6 rounded-md ">

            <div className="accordion mx-auto max-w-[35rem]" id="accordionFAQ">
              {WALLET_OPTIONS.map((elm, i) => (
                <div
                  key={i}
                  className="accordion-item mb-5 overflow-hidden rounded-lg border border-jacarta-100 dark:border-jacarta-700"
                >
                  <h2
                    className="accordion-header"
                    id={`faq-heading-${elm.key}`}
                  >
                    <button
                      className={`accordion-button collapsed relative flex w-full items-center justify-between bg-white px-4 py-3 text-left font-display text-sm text-jacarta-700 dark:bg-jacarta-700 dark:text-white`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq-${elm.key}`}
                      aria-expanded={true}
                      aria-controls={`faq-${elm.key}`}
                      onClick={() =>
                        setSelectedWallet(WALLET_ADDRESSES[elm.key])
                      }
                    >
                      <div className="flex gap-4 items-center">
                        <Image
                          src={elm.walletimg?.light || elm.walletimg}
                          width={30}
                          height={30}
                          alt="img"
                          className="border border-jacarta-100 dark:border-jacarta-500 rounded-full p-1 block dark:hidden"
                        />
                        <Image
                          src={elm.walletimg?.dark || elm.walletimg}
                          width={30}
                          height={30}
                          alt="img"
                          className="border border-jacarta-100 dark:border-jacarta-500 rounded-full p-1 dark:block hidden"
                        />
                        <p className="uppercase">
                          {elm.key}
                          <br />
                          <span className="text-[10px] font-normal">
                            {elm.label}
                          </span>
                        </p>
                      </div>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        width="24"
                        height="24"
                        className="accordion-arrow h-4 w-4 shrink-0 fill-jacarta-700 transition-transform dark:fill-white"
                      >
                        <path fill="none" d="M0 0h24v24H0z"></path>
                        <path d="M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z"></path>
                      </svg>
                    </button>
                  </h2>
                  <div
                    id={`faq-${elm.key}`}
                    className={`accordion-collapse collapse ${i === 0 ? "show" : ""}`}
                    aria-labelledby={`faq-heading-${elm.key}`}
                    data-bs-parent="#accordionFAQ"
                  >
                    <div className="accordion-body border-t border-jacarta-100 bg-white p-4 dark:border-jacarta-600 dark:bg-jacarta-700">
                      <Image
                        src={`${QR_CODE_URL}/?data=${selectedWallet}`}
                        alt="QR Code"
                        height={175}
                        width={175}
                        className="mx-auto border border-white p-2 border-dashed bg-white rounded-lg"
                      />

                      <div className="flex flex-col justify-between">
                        {/* <p className="text-center font-semibold text-jacarta-700 dark:text-white">
                          Wallet Address
                        </p> */}

                        <div className="flex items-center gap-2 mb-5 mt-2">
                          <h3 className="break-all text-center text-sm max-w-[300px] mx-auto font-semibold text-jacarta-700 dark:text-jacarta-300">
                            {selectedWallet}
                          </h3>
                        </div>

                        {/* Copy / History / Transactions Buttons */}
                        <div className="w-full flex justify-center my-3 sm:gap-10 gap-3">
                          <div className="text-center ">
                            <button
                              onClick={() =>
                                copyToClipboard(selectedWallet ?? "")
                              }
                              className="block rounded-xl border border-jacarta-100 bg-jacarta-50 p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-900 text-jacarta-700 dark:text-white"
                            >
                              <FaCopy className="text-slate-700 text-[20px]" />
                            </button>
                            <div className="text-[12px] mt-1 text-jacarta-700 dark:text-white">
                              Copy
                            </div>
                          </div>

                          {/* <div className="text-center ">
                            <Link
                              onClick={(e) => handleShare(e, selectedWallet)}
                              href="#"
                            >
                              <button className="block rounded-xl border border-jacarta-100 bg-jacarta-50 p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-900 text-jacarta-700 dark:text-white">
                                <FaSlackHash className="text-slate-700 text-[20px]" />
                              </button>
                              <div className="text-[12px] mt-1 text-jacarta-700 dark:text-white">
                                History
                              </div>
                            </Link>
                          </div>

                          <div className="text-center ">
                            <Link
                              onClick={(e) => handleShare(e, selectedWallet)}
                              href="#"
                            >
                              <button className="block rounded-xl border border-jacarta-100 bg-jacarta-50 p-[1.1875rem] transition-shadow hover:shadow-lg dark:border-jacarta-700 dark:bg-jacarta-900 text-jacarta-700 dark:text-white">
                                <FaShareAlt className="text-slate-700 text-[20px]" />
                              </button>
                              <div className="text-[12px] mt-1 text-jacarta-700 dark:text-white">
                                Transactions
                              </div>
                            </Link>
                          </div> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deposit;
