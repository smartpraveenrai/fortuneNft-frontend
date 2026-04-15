"use client";

import { useState, useEffect } from "react";
import { useFetchCustemerWalletList } from "@/services/customerService";
import { usePurchaseNft, useFetchTokenRate } from "@/services/nftService";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import Image from "next/image";
import Link from "next/link";

import SelectInput from "@/components/common/ui/input/Select";
import Checkbox from "@/components/common/ui/input/CheckBox";
import Button from "@/components/common/ui/input/Button";


// ------------------ VALIDATION ------------------
const validationSchema = z.object({
  walletType: z.string().min(1, "Please select a wallet"),
  terms: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the Terms and Conditions",
    }),
  }),
});


// ------------------ MODAL COMPONENT ------------------
export default function PlaceBidModal({
  isOpen,
  onClose,
  nftId,
  nftPrice,
  nftName,
  onSuccess,
}) {
  const [show, setShow] = useState(false);
  const [loader, setLoader] = useState(false);
  const [currentWalletAmount, setCurrentWalletAmount] = useState("0");
  const [mthtValue, setMthtValue] = useState(null);


  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  const allValues = watch();

const walletType = watch("walletType");

const { data: tokenRateData, isLoading: mthtLoading } = useFetchTokenRate(
  {
    nftId,
    walletType,
  },
  Boolean(walletType && nftId)
);


  // Fetch wallets
  const { data: walletList, refetch: refetchWalletList } =
    useFetchCustemerWalletList();
  const { mutateAsync: purchaseNft } = usePurchaseNft();

  const filteredWalletList =
    walletList?.filter(
      (wallet) => !["mtht"].includes(wallet.value)
    ) || [];

  // Fetch wallet balance based on selected wallet
  const updateWalletAmount = () => {
    const selectedWallet = filteredWalletList.find(
      (item) => item.value === allValues.walletType
    );
    if (selectedWallet) {
      setCurrentWalletAmount(selectedWallet.amount);
    }
  };


  useEffect(() => {
    updateWalletAmount();
  }, [allValues.walletType]);

  useEffect(() => {
    refetchWalletList();
  }, []);


  // Open animation
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setShow(true), 10);
    } else {
      setShow(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Close with fade animation
  const handleClose = () => {
    setShow(false);
    setTimeout(() => {
      reset();
      onClose();
    }, 250);
  };

  // Submit Purchase
  const onSubmit = async () => {
    try {
      if (!nftId) return toast.error("No NFT selected!");

      setLoader(true);

      await purchaseNft({
        nftId,
        walletType: allValues.walletType,
      });

      toast.success("NFT purchased successfully!");
      onSuccess && onSuccess(); 
      if (onSuccess) onSuccess();
      handleClose();
      setLoader(false);
    } catch (err) {
      console.log(err, "err");
      toast.error(err?.response?.data?.message || "Purchase failed!");
      setLoader(false);
    }
  };

 const disablePurchase = loader || !allValues.walletType || !allValues.terms;


  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-[9999] transition-all duration-300 ${
        show ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-jacarta-700/80 backdrop-blur-sm"
        onClick={handleClose}
      />

      {/* ModalBox */}
      <div
        className={`relative bg-white dark:bg-jacarta-700 w-full max-w-lg rounded-2xl shadow-2xl p-6 transform transition-all duration-300 ${
          show ? "scale-100 translate-y-0" : "scale-90 translate-y-10"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between pb-4 border-b border-jacarta-100 dark:border-jacarta-600">
          <h2 className="text-xl font-bold text-jacarta-700 dark:text-white">
            {nftName}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* NFT PRICE */}
        <div className="mt-4 mb-4 p-4 bg-jacarta-50 dark:bg-jacarta-600 rounded-lg">
          <p className="text-sm text-jacarta-600 dark:text-jacarta-200">
            NFT Price
          </p>
          <p className="text-2xl font-bold text-accent">{nftPrice} USDT</p>
        </div>
        {mthtLoading ? (
          <p className="text-sm text-gray-400">Calculating Amount</p>
        ) : (
          tokenRateData?.nftMthValue && (
            <p className="text-sm text-jacarta-600 dark:text-jacarta-200">
              MTHT Price:{" "}
              <strong>{Number(tokenRateData?.nftMthValue).toFixed(2)} </strong>
              {/* {walletType?.toUpperCase()} */}
            </p>
          )
        )}

        {/* FORM */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            {/* WALLET SELECT */}
            <SelectInput
              name="walletType"
              label="Choose Wallet"
              options={filteredWalletList}
              register={register}
              error={errors.walletType}
            />

            {/* Wallet Balance */}
            {tokenRateData?.amount && (
              <p className="text-sm text-accent">
                Amount:{" "}
                <strong>{Number(tokenRateData?.amount).toFixed(2)}</strong>{" "}
                {tokenRateData?.walletType?.toUpperCase()}
              </p>
            )}

         
          </div>

          {/* TERMS CHECKBOX */}
          <div className="mt-4">
            <Checkbox
              name="terms"
              register={register}
              error={errors.terms}
              label={
                <span className="text-sm text-jacarta-700 dark:text-white">
                  I agree to the{" "}
                  <Link
                    href="/terms-and-conditions"
                    target="_blank"
                    className="text-accent underline"
                  >
                    Terms & Conditions
                  </Link>
                </span>
              }
            />
          </div>

          {/* FOOTER BUTTON */}
          <div className="mt-6 w-full flex justify-center">
            <Button
              text="Buy NFT"
              type="submit"
              isLoading={loader}
              disabled={disablePurchase}
              className={`w-full py-3 text-center text-white font-semibold rounded-xl ${
                disablePurchase
                  ? "bg-jacarta-300 cursor-not-allowed"
                  : "bg-accent hover:bg-accent-dark shadow-lg"
              }`}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
