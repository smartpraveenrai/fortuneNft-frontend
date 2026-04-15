"use client";

import React, { useEffect, useState } from "react";
import { FaPaste } from "react-icons/fa";

// ⭐ Updated imports as per your structure
import Button from "@/components/common/ui/input/Button";
import Loader from "@/components/common/ui/Loader";
import Card from "@/components/cards/Card";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";

import TextInput from "@/components/common/ui/input/TextInput";
import SelectInput from "@/components/common/ui/input/Select";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import {
  useInitiateWithdrawals,
  useConfirmWithdrawal,
} from "@/services/TransactionService";

import { useFetchCustemerWalletList } from "@/services/customerService";
import { useFetchAuthprofile } from "@/services/authService";

import { maskWallet } from "@/utlis";
import Image from "next/image";
import { MyWithdwralRequestList2 } from "./MyWithdrawl";
// import { MyWithdwralRequestList2 } from "@/components/withdraw/MyWithdrawl";

// =========================
// Validation Schemas
// =========================
const WithdrawSchema = z.object({
  walletType: z.string().min(1, "Wallet type is required"),
  amount: z.string().min(1, "Amount is required"),
  walletAddress: z.string().optional(),
});

const OtpSchema = z.object({
  otp: z.string().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits"),
});

// =========================
// Component
// =========================
const Withdrawl = () => {
  const [currentWalletAmount, setCurrentWalletAmount] = useState("0");
  const [showOtp, setShowOtp] = useState(false);

  const { data: walletList, refetch: refetchWallet } =
    useFetchCustemerWalletList();

  const filteredWalletList =
    walletList?.filter(
      (wallet) =>
        ![
          "deposit",
          "mtht",
          "usdt",
          "mtht",
          "btmeta",
          "usdt",
          "hbar",
          "btc",
          "eth",
          "bnb",
          "trx",
          "ada",
          "pol",
          "dai",
        ].includes(wallet.value)
    ) ?? [];

  const { mutate: initiateWithdrawal, isPending: initiateWithdrawalPending } =
    useInitiateWithdrawals();

  const { mutate: confirmWithdrawal, isPending: confirmWithdrawalPending } =
    useConfirmWithdrawal();

  const {
    register: withdrawRegister,
    handleSubmit: handleWithdrawSubmit,
    reset: resetWithdrawForm,
    control,
    watch,
    setValue,
    formState: { errors: withdrawErrors },
  } = useForm({
    resolver: zodResolver(WithdrawSchema),
  });

  const withdrawValues = watch();

  const {
    register: otpRegister,
    handleSubmit: handleOtpSubmit,
    reset: resetOtpForm,
    formState: { errors: otpErrors },
  } = useForm({
    resolver: zodResolver(OtpSchema),
  });

  // Submit Withdrawal Form
  const onSubmitWithdraw = (data) => {
    initiateWithdrawal(
      { ...data, walletAddress: data?.walletAddress ?? "" },
      {
        onSuccess: (response) => {
          toast.success(response.message || "OTP sent successfully");
          setShowOtp(true);
          resetWithdrawForm();
        },
        onError: (err) => {
          const message =
            err?.response?.data?.error ||
            err?.response?.data?.message ||
            err?.message ||
            "Withdrawal initiation failed";
          toast.error(message);
        },
      }
    );
  };

  // Submit OTP
  const onSubmitOtp = (data) => {
    confirmWithdrawal(data, {
      onSuccess: (response) => {
        toast.success(response.message || "Withdrawal successful");
        setShowOtp(false);
        resetWithdrawForm();
        resetOtpForm();
      },
      onError: (err) => {
        const message =
          err?.response?.data?.error ||
          err?.response?.data?.message ||
          err?.message ||
          "Withdrawal confirmation failed";
        toast.error(message);
      },
    });
  };

  // Set Available Wallet Amount
  useEffect(() => {
    const selected = filteredWalletList.find(
      (item) => item?.value === withdrawValues?.walletType
    );
    if (selected) setCurrentWalletAmount(selected.amount);
  }, [withdrawValues, filteredWalletList]);

  const setMaxAmount = () => {
    setValue("amount", currentWalletAmount.toString());
  };

  // Fetch user profile
  const { data: userData, isLoading, refetch } = useFetchAuthprofile();

  useEffect(() => {
    refetch();
    refetchWallet();
  }, []);

  return (
    <div className="container mx-auto mt-8 px-8">
    <div className="withdraw py-6 lg:px-8">
      <PageTitle title="Withdrawal" />

      {/* Wallet Address Display */}
      <div className="relative bg-white  dark:bg-jacarta-700 border border-jacarta-100 dark:border-jacarta-700 px-3 py-5 flex items-center  rounded-lg mt-10">
        <div className="wallethead border border-jacarta-100 dark:border-jacarta-700  min-w-[135px] absolute -top-3.5 left-1/2 -translate-x-1/2 bg-white py-1 px-2 text-[12px] text-center sm:text-sm rounded text-[#08155e] font-bold">
          Wallet Address
        </div>

        <div className="text-jacarta-700 dark:text-white overflow-hidden text-[14px] sm:text-md font-medium truncate mx-auto">
          {isLoading ? (
            "XXX.X"
          ) : (
            <>
              <span className="hidden md:inline">
                {userData?.data?.walletAddress ?? "XX.XX"}
              </span>
              <span className="md:hidden">
                {maskWallet(userData?.data?.walletAddress)}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* FORM */}
        <div className="w-full">
          {!showOtp ? (
            <form
              onSubmit={handleWithdrawSubmit(onSubmitWithdraw)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                <SelectInput
                  name="walletType"
                  label="Select wallet"
                  options={filteredWalletList}
                  control={control}
                  error={withdrawErrors.walletType}
                  register={withdrawRegister}
                />

                <div className="relative">
                  <TextInput
                    name="amount"
                    label="Enter Amount"
                    placeholder="Token Amount"
                    register={withdrawRegister}
                    error={withdrawErrors.amount}
                  />

                  <div className="dark:text-white text-jacarta-700  -mt-3 mb-3 text-[12px]">
                    Available:
                    <span className="font-medium"> {currentWalletAmount} MTHT </span>
                  </div>

                  <Image
                              src="/img/nftdark.png"
                              width={30}
                              height={30}
                              alt="Company Logo"
                              priority
                              className="absolute lg:top-[47%] top-[50%] right-12 -translate-y-1/2 hidden dark:block"
                            />
                            <Image
                              src="/img/nftlight.png"
                              width={30}
                              height={30}
                              alt="Company Logo"
                              priority
                              className="absolute lg:top-[47%] top-[50%] right-12 -translate-y-1/2 block dark:hidden"
                            />

                  <span
                    onClick={setMaxAmount}
                    className="cursor-pointer absolute text-accent right-3 top-[47%] -translate-y-1/2"
                  >
                    Max
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                text="Withdrawal"
                className="w-full bg-gradient-to-r from-[#362F74] to-[#392258] text-white p-3 rounded-md"
                isLoading={initiateWithdrawalPending}
              />
            </form>
          ) : (
            // OTP FORM
            <form onSubmit={handleOtpSubmit(onSubmitOtp)} className="space-y-6 mt-6">
              <TextInput
                label="Enter OTP"
                type="text"
                name="otp"
                placeholder="Enter 6-digit OTP"
                register={otpRegister}
                error={otpErrors.otp}
              />

              <Button
                type="submit"
                text="Confirm Withdrawal"
                className="w-full bg-gradient-to-r from-[#362F74] to-[#392258] text-white p-3 rounded-md"
                isLoading={confirmWithdrawalPending}
              />

              <Button
                type="button"
                text="Cancel"
                className="w-full bg-gray-500 text-white p-3 rounded-md"
                onClick={() => setShowOtp(false)}
              />
            </form>
          )}
        </div>
      </div>

      <MyWithdwralRequestList2 />
    </div>
    </div>
  );
};

export default Withdrawl;
