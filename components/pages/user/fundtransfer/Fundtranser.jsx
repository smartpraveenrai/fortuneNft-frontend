"use client";
import React, { useEffect, useState, useRef } from "react";
import Button from "@/components/common/ui/input/Button";
//import TextInput from "../ui/common/input/TextInput";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  useFetchCustomerWallet,
  useVerifyEmail,
} from "@/services/customerService";
//import SelectWalletInput from "../ui/common/input/SelectWalletInput";

import {
  useFundTransfer,
  useConfirmTransfer,
} from "@/services/TransactionService";
import toast from "react-hot-toast";
//import { MyFundTransferList } from "./FundTransferTableList";
import TextInput from "@/components/common/ui/input/TextInput";
import { MyFundTransferList } from "./FundTransferTableList";
import SelectWalletInput from "@/components/common/ui/input/SelectWalletInput";

const fundTransferSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email format"),
  amount: z.string().min(1, "Amount is required"),
  walletType: z.string().min(1, "Wallet type is required"),
});

const OtpSchema = z.object({
  otp: z.string().min(6, "OTP must be 6 digits").max(6, "OTP must be 6 digits"),
});

const Fundtransfer = () => {
  const [isVerified, setIsVerified] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);
  const fundListRef = useRef(null);

  const handleManualRefetch = () => {
    fundListRef.current?.refetchList();
  };

  const { data: wallet, refetch: refetchWallet } = useFetchCustomerWallet();
  const { mutate: verifyEmail, isPending: pendingVerifyEmail } =
    useVerifyEmail();
  const { mutate: fundtransfer, isPending: pendingFundtransfer } =
    useFundTransfer();
  const { mutate: confirmTransfer, isPending: pendingConfirmTransfer } =
    useConfirmTransfer();

const dynamicWalletList = [
  {
    label: "Deposit Wallet",
    value: "depositwallet",
    amount: Number(wallet?.depositwallet ?? 0).toFixed(2),
  },
  {
    label: "Affiliate Wallet",
    value: "affiliatewallet",
    amount: Number(wallet?.affiliatewallet ?? 0).toFixed(2),
  },
  {
    label: "Staking Wallet",
    value: "stakingwallet",
    amount: Number(wallet?.stakingwallet ?? 0).toFixed(2),
  },
  {
    label: "MTHT Wallet",
    value: "MTHTWallet",
    amount: Number(wallet?.MTHTWallet ?? 0).toFixed(2),
  },
  {
    label: "BTMETA Wallet",
    value: "BTMETAWallet",
    amount: Number(wallet?.BTMETAWallet ?? 0).toFixed(2),
  },
  {
    label: "USDT Wallet",
    value: "USDTWallet",
    amount: Number(wallet?.USDTWallet ?? 0).toFixed(2),
  },
  {
    label: "HBAR Wallet",
    value: "HBARWallet",
    amount: Number(wallet?.HBARWallet ?? 0).toFixed(2),
  },
  {
    label: "BTC Wallet",
    value: "BTCWallet",
    amount: Number(wallet?.BTCWallet ?? 0).toFixed(2),
  },
  {
    label: "ETH Wallet",
    value: "ETHWallet",
    amount: Number(wallet?.ETHWallet ?? 0).toFixed(2),
  },
  {
    label: "BNB Wallet",
    value: "BNBWallet",
    amount: Number(wallet?.BNBWallet ?? 0).toFixed(2),
  },
  {
    label: "TRX Wallet",
    value: "TRXWallet",
    amount: Number(wallet?.TRXWallet ?? 0).toFixed(2),
  },
  {
    label: "ADA Wallet",
    value: "ADAWallet",
    amount: Number(wallet?.ADAWallet ?? 0).toFixed(2),
  },
  {
    label: "POL Wallet",
    value: "POLWallet",
    amount: Number(wallet?.POLWallet ?? 0).toFixed(2),
  },
  {
    label: "DAI Wallet",
    value: "DAIWallet",
    amount: Number(wallet?.DAIWallet ?? 0).toFixed(2),
  },
];


  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(fundTransferSchema),
  });

  const {
    register: otpRegister,
    handleSubmit: handleOtpSubmit,
    reset: resetOtp,
    formState: { errors: otpErrors },
  } = useForm({
    resolver: zodResolver(OtpSchema),
  });

  const onEmailVerify = () => {
    const email = getValues("email");
    if (!email) return toast.error("Please enter email");
    verifyEmail(
      { email },
      {
        onSuccess: (res) => {
          toast.success(res?.message || "Email verified successfully");
          setEmailVerified(true);
        },
        onError: (err) => {
          toast.error(err?.response?.data?.message || "Verification failed");
        },
      }
    );
  };

  const onSendOtp = () => {
    const formData = { ...getValues(), isVerified: true };
    if (!emailVerified) return toast.error("Email not verified");

    fundtransfer(formData, {
      onSuccess: (res) => {
        toast.success(res.message || "OTP sent successfully");
        setShowOtp(true);
      },
      onError: (err) => {
        toast.error(
          err?.response?.data?.error ||
            err?.response?.data?.message ||
            err?.message ||
            "Failed to send OTP"
        );
      },
    });
  };

  const onOtpConfirm = (data) => {
    confirmTransfer(data, {
      onSuccess: (res) => {
        toast.success(res?.message || "Transfer completed successfully");
        setIsVerified(true);
        setShowOtp(false);
        setEmailVerified(false);
        resetOtp();
        handleManualRefetch();
      },
      onError: (err) => {
        toast.error(err?.response?.data?.message || "Invalid OTP");
      },
    });
  };

  useEffect(() => {
    refetchWallet();
  }, []);

  return (
    <div className="container mx-auto mt-8 px-8">
      <div className="md:grid">
        <div className="md:mb-0 mb-3 text-white rounded-xl md:p-6 md:py-6 px-3">
          <h3 className="text-xl font-semibold">Fund Transfer</h3>
          <div className="mb-6">
            <h4 className="text-xl font-semibold">
              <br />
              <div className="pt-2 text-sm font-normal">
                Total Balance:{" "}
                <span className="font-semibold">
                  {wallet?.mainbalance?.toFixed(2)}
                </span>{" "}
                <span>MTHT</span>
              </div>
            </h4>
          </div>

          <div className="space-y-4">
            <div className="lg:flex gap-3 items-end">
              <div className="basis-2/3">
                <TextInput
                  label="To Email"
                  type="email"
                  name="email"
                  register={register}
                  error={errors.email}
                  className="w-full flex-grow rounded-l-md border border-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Recipient's Email"
                />
              </div>
              <div className="basis-1/3">
                <Button
                  type="button"
                  text="Verify"
                  onClick={onEmailVerify}
                  className="w-full h-14 rounded-r-md bg-blue-600 text-white px-4 py-2 text-sm hover:bg-blue-700 mb-4"
                  isLoading={pendingVerifyEmail}
                />
              </div>
            </div>

            {emailVerified && (
              <>
                <div>
                  <TextInput
                    label="Amount"
                    type="number"
                    name="amount"
                    register={register}
                    error={errors.amount}
                    className="w-full text-slate-900 flex-grow rounded-md border border-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter amount"
                  />
                </div>

                <div className="flex w-full">
                  <div className="md:col-span-1 flex-grow">
                    <SelectWalletInput
                      name="walletType"
                      label="Select Wallet"
                      options={dynamicWalletList}
                      register={register}
                      error={errors.walletType}
                      className="text-slate-800"
                    />
                  </div>
                </div>

                {!showOtp && (
                  <Button
                    type="button"
                    text="Send OTP"
                    onClick={onSendOtp}
                    className="w-full h-16 rounded-md bg-green-600 text-white px-4 py-2 text-sm hover:bg-green-700"
                    isLoading={pendingFundtransfer}
                  />
                )}

                {showOtp && (
                  <>
                    <div>
                      <TextInput
                        label="OTP"
                        type="text"
                        name="otp"
                        register={otpRegister}
                        error={otpErrors.otp}
                        className="w-full flex-grow rounded-md border border-gray-400 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter OTP"
                      />
                    </div>
                    <Button
                      type="button"
                      text="Confirm Transfer"
                      onClick={handleOtpSubmit(onOtpConfirm)}
                      className="w-full rounded-md bg-blue-600 text-white px-4 py-2 text-sm hover:bg-blue-700"
                      isLoading={pendingConfirmTransfer}
                    />
                  </>
                )}
              </>
            )}
          </div>
          <MyFundTransferList ref={fundListRef} />
        </div>
      </div>
    </div>
  );
};

export default Fundtransfer;
