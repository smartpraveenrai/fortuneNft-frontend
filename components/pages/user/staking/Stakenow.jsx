'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';

// ✅ Corrected UI imports based on your project structure preference
import TextInput from '@/components/common/ui/input/TextInput';
// import Checkbox from '@/components/common/ui/input/Checkbox';
import SelectInput from '@/components/common/ui/input/Select';
import Button from '@/components/common/ui/input/Button';

import { useFetchCustemerWalletList } from "@/services/customerService";
import { purchaseStakingPackage } from '@/services/customerService';
import toast from 'react-hot-toast';
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from 'next/link';
import Checkbox from '@/components/common/ui/input/CheckBox';

const validationSchema = z.object({
  walletType: z.string().min(1, 'Plase select wallet'),
  amount: z.string().min(1, 'Please enter amount'),
  terms: z.literal(true, {
    errorMap: () => ({ message: 'You must accept the terms and conditions' }),
  }),
});

const Stakenow = (props) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue
  } = useForm({
    resolver: zodResolver(validationSchema),
  });

  const [currentWalletAmount, setCurrentWalletAmount] = useState("0");
  const allValues = watch();
  const [loader, setLoader] = useState(false);

  const { data: walletList, refetch: refetchWalletList } = useFetchCustemerWalletList();

  const filteredWalletList = walletList?.filter(
    wallet => !['royalty', 'usdt'].includes(wallet.value)
  );

  const onSubmit = async (values) => {
    try {
      setLoader(true);
      await purchaseStakingPackage({
        amount: parseInt(values.amount),
        walletType: values.walletType
      });

      toast.success('Package purchased successfully');
      reset();
      setLoader(false);

      if (props?.refreshPage) props.refreshPage();
    } catch (err) {
      const errorMessage = err?.response?.data?.message ?? 'Failed to purchase Package';
      toast.error(errorMessage);
      setLoader(false);
    }
  };

  const getAndSetCurrentWalletAmount = () => {
    const walletAmount = filteredWalletList?.filter(
      item => item.value === allValues.walletType
    );

    if (walletAmount && walletAmount[0]) {
      setCurrentWalletAmount(walletAmount[0].amount);
    }
  };

  const setSelectedWalletMaxAmout = () => {
    setValue('amount', currentWalletAmount?.toString());
  };

  useEffect(() => {
    refetchWalletList();
  }, []);

  useEffect(() => {
    getAndSetCurrentWalletAmount();
  }, [allValues]);

  return (
    <>
      <form
        className="md:grid lg:grid-cols-2 gap-x-3 rounded-xl md:p-6 md:py-6 md:px-3"
        onSubmit={handleSubmit(onSubmit)}
      >
        <div>
          <SelectInput
            name="walletType"
            label="Select wallet"
            options={filteredWalletList ?? []}
            register={register}
            error={errors.walletType}
          />
        </div>

        <div className="relative">
          <TextInput
            name="amount"
            label="Enter Amount"
            register={register}
            error={errors.amount}
            type="text"
          />

          <div className="dark:text-white -mt-3 mb-3 font-normal text-[12px]">
            Available :
            <span className="font-medium"> {currentWalletAmount} USDT </span>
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
            onClick={setSelectedWalletMaxAmout}
            className="cursor-pointer absolute text-accent right-3 lg:top-[47%] top-[50%] -translate-y-1/2"
          >
            Max
          </span>
        </div>

        <Button
          text=" Confirm"
          type="submit"
          className="text-[14px] bg-blue-600 text-white py-3 px-10 rounded-lg shadow-xl min-w-[220px] w-full"
          isLoading={loader}
        />

        <div className="flex items-start gap-2 col-span-2 mt-6">
          <Checkbox
            name="terms"
            className="w-4 h-4"
            register={register}
            error={errors.terms}
            label={
              <span className="dark:text-white text-jacarta-700">
                I agree to the&nbsp;
                <Link
                  href="/terms-and-conditions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent-lighter underline "
                >
                  Terms and Conditions
                </Link>
              </span>
            }
          />
        </div>
      </form>
    </>
  );
};

export default Stakenow;
