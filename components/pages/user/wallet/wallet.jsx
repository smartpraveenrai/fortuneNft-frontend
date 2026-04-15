'use client'
import React, { useEffect, useState } from 'react'
import Image from 'next/image'

// ✅ Corrected import path for components inside ui/common
import PageTitle from '@/components/common/ui/pagetitle/Pagetitle'
import Loader from '@/components/common/ui/Loader'

// Other components (not inside ui/common)
// import WalletCard from '../cards/WalletCard'
// import Deposit from '../deposit/Deposit'
// import Withdrawl from '../withdrawl/Withdrawl'

import { useFetchCustomerWallet } from '@/services/customerService'
import Link from 'next/link'
import { mthtLogo } from '@/libs/api/const'
import depositimg from "public/images/deposit.svg"
import withdrawimg from "public/images/withdraw.svg"
import transferimg from "public/images/transfer.svg"
import tokeniconimg from "public/images/tokenicon.svg"
import walletcardbg from "public/img/logo.png"
import { fetchTxnCustomerLiveWallet, fetchTxnCustomerLiveWalletBNB } from "@/services/TransactionService"
import { GoEye, GoEyeClosed } from 'react-icons/go'
import WalletCard from '@/components/cards/WalletCard'

export default function Wallet() {
  const [hideMainBalance, setSsetHideMainBalance] = useState(false)

  const {
    data: wallet,
    isLoading: isLoadingWallet,
    refetch: refetchWallet
  } = useFetchCustomerWallet()

  const updateTransactions = async () => {
    try { 
      await fetchTxnCustomerLiveWallet()
      await fetchTxnCustomerLiveWalletBNB()
      refetchWallet()
    } catch (error) { }
  }


  useEffect(() => {
    const interval = setInterval(() => {
      updateTransactions()
    }, 20000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    refetchWallet()
  }, [])


  return isLoadingWallet ? (
    <div className="mt-6">
      <Loader />
    </div>
  ) : (
    <div className="relative min-h-screen">
      <div className="relative z-10 container mx-auto mt-8 px-0 ">
        <div className="container mx-auto mt-8 px-8">
          <PageTitle title="My Wallet " />

          <div className="grid lg:grid-cols-2 gap-6 my-8">
            {/* Left Column */}
            <div className="space-y-6 lg:col-span-1 col-span-3">
              <div
                className="text-slate-200 flex items-center px-4 rounded-2.5xl sm:py-2 pt-1 relative overflow-hidden min-h-[150px] bg-[linear-gradient(320deg,rgb(97_65_182)_30%,rgb(104_41_165))]
              "
              >
                <Image
                  src={walletcardbg}
                  alt="bgimg"
                  width={200}
                  className="w-28 absolute -right-[0px] bottom-[40px] opacity-20 -rotate-90"
                />

                <div className="mb-4 text-white">
                  <h4 className="md:text-xl text-[12px] flex items-center">
                    Total Assets{" "}
                    <span className="md:text-sm text-[12px] mx-1">(USDT)</span>
                    <span
                      className="cursor-pointer"
                      onClick={() => setSsetHideMainBalance(!hideMainBalance)}
                    >
                      {hideMainBalance ? (
                        <GoEye className="mx-2 text-sm" />
                      ) : (
                        <GoEyeClosed className="mx-2 text-sm" />
                      )}
                    </span>
                  </h4>

                  <h2 className="text-2xl font-bold mt-1.5">
                    {hideMainBalance ? "X.XX" : wallet?.mainbalance?.toFixed(2)}
                    <span className="md:text-[16px] text-sm ml-1"> MTHT</span>
                  </h2>

                  <span className="block md:text-md text-[12px] font-medium text-gray-400 mb-4 -mt-1 text-white/60">
                    $
                    {hideMainBalance
                      ? "X.XX"
                      : wallet?.mainbalanceamount?.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Deposit / Withdraw Navigation */}
            <div className="lg:col-span-2 col-span-3 md:mt-0 place-self-center">
              <div className="navigation flex justify-center md:gap-20 gap-8">
                <div className="flex flex-col items-center p-2">
                  <Link href="/user/deposit">
                    {/* <Link href="#"> */}
                    <Image
                      className="border-1 mx-auto invert dark:invert-0 p-2 rounded-md border border-jacarta-100 transition-shadow hover:shadow-lg dark:border-jacarta-600 bg-transparent"
                      width={45}
                      height={45}
                      src={depositimg}
                      alt=""
                    />
                    <span className="text-jacarta-700 dark:text-white font-semibold sm:text-sm text-[12px]">
                      Deposit
                    </span>
                  </Link>
                </div>

                <div className="flex flex-col items-center p-2">
                  <Link href="/user/withdrawal">
                    <Image
                      className="border-1 mx-auto invert dark:invert-0 p-2 rounded-md border border-jacarta-100 transition-shadow hover:shadow-lg dark:border-jacarta-600 bg-transparent"
                      width={45}
                      height={45}
                      src={withdrawimg}
                      alt=""
                    />
                    <span className="text-jacarta-700 dark:text-white font-semibold sm:text-sm text-[12px]">
                      Withdraw
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Wallet Cards */}
            <div className="col-span-3 gap-6 grid lg:grid-cols-2 md:grid-cols-2 grid-cols-1 custom-bg-pair">
              <WalletCard
                title="MTHT Wallet"
                amount={wallet?.depositwalletamount}
                imgsrc={mthtLogo}
                wallet={wallet?.depositwallet}
              />
              <WalletCard
                title="NFT Reward Wallet"
                subTitle="Staking wallet"
                amount={wallet?.stakingwalletamount}
                imgsrc={{
                  light: "/img/nftlight.png",
                  dark: "/img/nftdark.png",
                }}
                wallet={wallet?.stakingwallet}
              />{" "}
              <WalletCard
                title="NFT Community Reward Wallet"
                subTitle="Affiliate Wallet"
                amount={wallet?.affiliatewalletamount}
                imgsrc={{
                  light: "/img/nftlight.png",
                  dark: "/img/nftdark.png",
                }}
                wallet={wallet?.affiliatewallet}
              />
              <WalletCard
                title="Reward Wallet"
                amount={wallet?.royaltywalletamount}
                imgsrc={{
                  light: "/img/nftlight.png",
                  dark: "/img/nftdark.png",
                }}
                wallet={wallet?.royaltywallet}
              />

                <WalletCard
                title="Booster Wallet"
                amount={wallet?.boosterwalletamount}
                imgsrc="https://cryptologos.cc/logos/electroneum-etn-logo.png"
                wallet={wallet?.boosterwallet}
              />

              <WalletCard
                title="USDT Wallet"
                amount={wallet?.USDTWalletamount}
                imgsrc="https://cryptologos.cc/logos/tether-usdt-logo.png"
                wallet={wallet?.USDTWallet}
                // subtitle={"test"}
              />
              <WalletCard
                title="BTMETA Wallet"
                subTitle="BTMETA Wallet"
                amount={wallet?.BTMETAWalletamount}
                // imgsrc={{
                //   light: "/img/btcash.png",
                //   dark: "/img/btcash.png"
                // }}
                imgsrc="/img/btcash.png"
                wallet={wallet?.BTMETAWallet}
              />
              <WalletCard
                title="HBAR Wallet"
                amount={wallet?.HBARWalletamount}
                imgsrc="https://cryptologos.cc/logos/hedera-hbar-logo.png"
                wallet={wallet?.HBARWallet}
              />
              <WalletCard
                title="BTC Wallet"
                amount={wallet?.BTCWalletamount}
                imgsrc="https://cryptologos.cc/logos/bitcoin-btc-logo.png"
                wallet={wallet?.BTCWallet}
              />
              <WalletCard
                title="ETH Wallet"
                amount={wallet?.ETHWalletamount}
                imgsrc="https://cryptologos.cc/logos/ethereum-eth-logo.png"
                wallet={wallet?.ETHWallet}
              />
              <WalletCard
                title="BNB Wallet"
                amount={wallet?.BNBWalletamount}
                imgsrc="https://cryptologos.cc/logos/binance-coin-bnb-logo.png"
                wallet={wallet?.BNBWallet}
              />
              <WalletCard
                title="TRX Wallet"
                amount={wallet?.TRXWalletamount}
                imgsrc="https://cryptologos.cc/logos/tron-trx-logo.png"
                wallet={wallet?.TRXWallet}
              />
              <WalletCard
                title="ADA Wallet"
                amount={wallet?.ADAWalletamount}
                imgsrc="https://cryptologos.cc/logos/cardano-ada-logo.png"
                wallet={wallet?.ADAWallet}
              />
              <WalletCard
                title="POL Wallet"
                amount={wallet?.POLWalletamount}
                // imgsrc="https://cryptologos.cc/logos/polkadot-new-dot-logo.png"
                imgsrc="/img/pol2.png"
                wallet={wallet?.POLWallet}
              />
              <WalletCard
                title="DAI Wallet"
                amount={wallet?.DAIWalletamount}
                imgsrc="https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png"
                wallet={wallet?.DAIWallet}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
