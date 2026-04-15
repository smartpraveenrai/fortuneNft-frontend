"use client";
import CopyToClipboard from "@/utlis/AddClipboard";
import Link from "next/link";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

import tippy from "tippy.js";
import { useAuth } from "@/hooks/useAuth";
import ConfirmModal from "./logoutModel";
const languages = ["English", "Español", "Deutsch"];
export default function Profile() {
  const authStatus = useAuth();
  const [activeLanguage, setActiveLanguage] = useState(languages[0]);
const [openConfirm, setOpenConfirm] = useState(false);
  // Check login status
  useEffect(() => {
    tippy("[data-tippy-content]");
    new CopyToClipboard();
  }, []);

  // Logout (delete cookie)
  const handleLogout = () => {
    Cookies.remove("authToken");
    authStatus.setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <div className="js-nav-dropdown group-dropdown relative">
      <button
        className="group ml-2 h-10 w-10 hidden items-center justify-center rounded-full border border-jacarta-100 bg-white transition-colors hover:border-transparent hover:bg-accent focus:border-transparent focus:bg-accent dark:border-transparent dark:bg-white/[.15] dark:hover:bg-accent 
             lg:flex"
        id="profileDropdown"
        aria-expanded="false"
        data-bs-toggle="dropdown"
        aria-label="profile"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          className="h-4 w-4 fill-jacarta-700 transition-colors group-hover:fill-white group-focus:fill-white dark:fill-white"
        >
          <path fill="none" d="M0 0h24v24H0z" />
          <path d="M11 14.062V20h2v-5.938c3.946.492 7 3.858 7 7.938H4a8.001 8.001 0 0 1 7-7.938zM12 13c-3.315 0-6-2.685-6-6s2.685-6 6-6 6 2.685 6 6-2.685 6-6 6z" />
        </svg>
      </button>
      <div
        className="dropdown-menu group-dropdown-hover:visible lg:invisible !-right-4 !top-[85%] !left-auto z-10 hidden min-w-[14rem] whitespace-nowrap rounded-xl bg-white transition-all will-change-transform before:absolute before:-top-3 before:h-3 before:w-full group-dropdown-hover:opacity-100 dark:bg-jacarta-800 lg:absolute lg:grid lg:!translate-y-4 lg:py-4 lg:px-2 lg:opacity-0 lg:shadow-2xl"
        aria-labelledby="profileDropdown"
      >
        {/* <button
          className="js-copy-clipboard my-4 flex select-none items-center whitespace-nowrap px-5 font-display leading-none text-jacarta-700 dark:text-white"
          data-tippy-content="Copy"
        >
          <span className="max-w-[10rem] overflow-hidden text-ellipsis">
            0x7a86c0b064171007716bbd6af96676935799a63e
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className="ml-1 mb-px h-4 w-4 fill-jacarta-500 dark:fill-jacarta-300"
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path d="M7 7V3a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4v3.993c0 .556-.449 1.007-1.007 1.007H3.007A1.006 1.006 0 0 1 2 20.993l.003-12.986C2.003 7.451 2.452 7 3.01 7H7zm2 0h6.993C16.549 7 17 7.449 17 8.007V15h3V4H9v3zM4.003 9L4 20h11V9H4.003z" />
          </svg>
        </button>

        <div className="mx-5 mb-6 rounded-lg border border-jacarta-100 p-4 dark:border-jacarta-600">
          <span className="text-sm font-medium tracking-tight dark:text-jacarta-200">
            Balance
          </span>
          <div className="flex items-center">
            <svg
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              x="0"
              y="0"
              viewBox="0 0 1920 1920"
              //   xml:space="preserve"
              className="-ml-1 mr-1 h-[1.125rem] w-[1.125rem]"
            >
              <path
                fill="#8A92B2"
                d="M959.8 80.7L420.1 976.3 959.8 731z"
              ></path>
              <path
                fill="#62688F"
                d="M959.8 731L420.1 976.3l539.7 319.1zm539.8 245.3L959.8 80.7V731z"
              ></path>
              <path
                fill="#454A75"
                d="M959.8 1295.4l539.8-319.1L959.8 731z"
              ></path>
              <path fill="#8A92B2" d="M420.1 1078.7l539.7 760.6v-441.7z"></path>
              <path fill="#62688F" d="M959.8 1397.6v441.7l540.1-760.6z"></path>
            </svg>
            <span className="text-lg font-bold text-green">10 MTHT</span>
          </div>
        </div> */}
        <Link
          href="/user/profile"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
          >
            <path fill="none" d="M0 0h24v24H0z"></path>
            <path d="M11 14.062V20h2v-5.938c3.946.492 7 3.858 7 7.938H4a8.001 8.001 0 0 1 7-7.938zM12 13c-3.315 0-6-2.685-6-6s2.685-6 6-6 6 2.685 6 6-2.685 6-6 6z"></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            My Profile
          </span>
        </Link>
        <Link
          href="/user/dashboard"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            height="24"
            viewBox="0 0 640 640"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            id="fi_1828791"
          >
            <path d="m197.332031 0h-160c-20.585937 0-37.332031 16.746094-37.332031 37.332031v96c0 20.589844 16.746094 37.335938 37.332031 37.335938h160c20.589844 0 37.335938-16.746094 37.335938-37.335938v-96c0-20.585937-16.746094-37.332031-37.335938-37.332031zm0 0"></path>
            <path d="m197.332031 213.332031h-160c-20.585937 0-37.332031 16.746094-37.332031 37.335938v224c0 20.585937 16.746094 37.332031 37.332031 37.332031h160c20.589844 0 37.335938-16.746094 37.335938-37.332031v-224c0-20.589844-16.746094-37.335938-37.335938-37.335938zm0 0"></path>
            <path d="m474.667969 341.332031h-160c-20.589844 0-37.335938 16.746094-37.335938 37.335938v96c0 20.585937 16.746094 37.332031 37.335938 37.332031h160c20.585937 0 37.332031-16.746094 37.332031-37.332031v-96c0-20.589844-16.746094-37.335938-37.332031-37.335938zm0 0"></path>
            <path d="m474.667969 0h-160c-20.589844 0-37.335938 16.746094-37.335938 37.332031v224c0 20.589844 16.746094 37.335938 37.335938 37.335938h160c20.585937 0 37.332031-16.746094 37.332031-37.335938v-224c0-20.585937-16.746094-37.332031-37.332031-37.332031zm0 0"></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Dashboard
          </span>
        </Link>

        <Link
          href="/user/wallet"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            id="fi_2211093"
            enableBackground="new 0 0 32 32"
            height="24"
            viewBox="0 0 32 32"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              id="XMLID_436_"
              d="m30 24v2.5c0 1.379-1.122 2.5-2.5 2.5h-21.5c-2.206 0-4-1.794-4-4 0 0 0-16.985 0-17 0-2.206 1.794-4 4-4h18.5c.829 0 1.5.672 1.5 1.5s-.671 1.5-1.5 1.5h-18.5c-.551 0-1 .448-1 1s.449 1 1 1h21.5c1.378 0 2.5 1.121 2.5 2.5v2.5h-5c-2.757 0-5 2.243-5 5s2.243 5 5 5z"
            ></path>
            <path
              id="XMLID_438_"
              d="m30 16v6h-5c-1.657 0-3-1.343-3-3s1.343-3 3-3z"
            ></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Wallet
          </span>
        </Link>
        <Link
          href="/user/deposit"
          //  href="#"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            id="fi_8865789"
            height="24"
            viewBox="0 0 512 512"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            data-name="Layer 1"
          >
            <path
              d="m349.42 150.666a128.926 128.926 0 0 1 -73.153 75.034h108.644v-73.12a1.94 1.94 0 0 0 -1.911-1.914zm-168.109 75.034a128.854 128.854 0 0 1 -73.138-75.031h-28.773a37.516 37.516 0 0 0 0 75.031zm122.61-194.579a106.239 106.239 0 1 1 -75.132-31.121 105.9 105.9 0 0 1 75.132 31.126zm-206.378 437.86a11.138 11.138 0 0 1 0-22.275h126.046a11.138 11.138 0 0 1 0 22.275zm322.379-77.868a11.134 11.134 0 1 1 0-22.268h.293a11.134 11.134 0 1 1 0 22.268zm50.186-48.942h-62.266a37.809 37.809 0 0 0 0 75.617h62.266zm-62.266-22.261h28.969v-70.045a1.911 1.911 0 0 0 -.558-1.336 1.934 1.934 0 0 0 -1.343-.571h-355.51a59.434 59.434 0 0 1 -37.513-13.309v239.832a37.675 37.675 0 0 0 37.513 37.519h355.51a1.935 1.935 0 0 0 1.343-.572 1.9 1.9 0 0 0 .558-1.343v-70.037h-28.969a60.069 60.069 0 0 1 0-120.138zm-138.433-208.75a11.128 11.128 0 1 1 15.738 15.74l-48.485 48.49a11.153 11.153 0 0 1 -15.745 0l-48.478-48.49a11.131 11.131 0 1 1 15.745-15.738l29.475 29.49v-95.672a11.13 11.13 0 0 1 22.26 0v95.67z"
              fillRule="evenodd"
            ></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Deposit
          </span>
        </Link>
        <Link
          href="/user/staking"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            id="fi_8860853"
          >
            <path
              clipRule="evenodd"
              d="m13.3951 1.32445c-.8787-.4326-1.9115-.432601-2.7902 0l-8.75201 4.30902c-1.137183.55988-1.13719 2.17317 0 2.73306l8.75201 4.30897c.8787.4327 1.9115.4327 2.7902.0001l8.752-4.30907c1.1372-.55988 1.1372-2.17317 0-2.73306zm-11.492 9.28425c.13926-.0686.30246-.0686.44171 0l8.26009 4.0668c.8787.4326 1.9115.4326 2.7902 0l8.2601-4.0668c.1392-.0686.3024-.0686.4417 0l.0502.0247c1.1372.5599 1.1372 2.1732 0 2.7331l-8.752 4.309c-.8787.4326-1.9115.4326-2.7902 0l-8.75201-4.309c-1.13719-.5599-1.137183-2.1732 0-2.7331zm.44171 5.0001c-.13925-.0686-.30245-.0686-.44171 0l-.05021.0247c-1.137183.5599-1.13719 2.1732 0 2.7331l8.75201 4.309c.8787.4326 1.9115.4326 2.7902 0l8.752-4.309c1.1372-.5599 1.1372-2.1732 0-2.7331l-.0502-.0247c-.1393-.0686-.3025-.0686-.4417 0l-8.2601 4.0668c-.8787.4326-1.9115.4326-2.7902 0z"
              fillRule="evenodd"
            ></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Stake NFT
          </span>
        </Link>
        <Link
          href="/user/withdrawal"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            id="fi_14515429"
          >
            <g id="Icon">
              <path d="M21.75,5v6A1.76,1.76,0,0,1,20,12.75h-.75V8A2.25,2.25,0,0,0,17,5.75H7A2.25,2.25,0,0,0,4.75,8v4.75H4A1.76,1.76,0,0,1,2.25,11V5A1.76,1.76,0,0,1,4,3.25H20A1.76,1.76,0,0,1,21.75,5Zm-4,3V19A1.76,1.76,0,0,1,16,20.75H8A1.76,1.76,0,0,1,6.25,19V8A.76.76,0,0,1,7,7.25H17A.76.76,0,0,1,17.75,8ZM14,15.14a1.77,1.77,0,0,0-1.17-1.66l-1.08-.38a.25.25,0,0,1-.17-.24.26.26,0,0,1,.26-.25H12a1.52,1.52,0,0,1,.78.21.75.75,0,1,0,.77-1.28,2.8,2.8,0,0,0-.84-.34V11a.75.75,0,0,0-1.5,0v.21A1.73,1.73,0,0,0,10,12.86a1.77,1.77,0,0,0,1.17,1.66l1.08.38a.25.25,0,0,1,.17.24.26.26,0,0,1-.26.25H12a1.52,1.52,0,0,1-.78-.21.75.75,0,1,0-.77,1.28,2.8,2.8,0,0,0,.84.34V17a.75.75,0,0,0,1.5,0v-.21A1.73,1.73,0,0,0,14,15.14Z"></path>
            </g>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Withdrawal
          </span>
        </Link>
        <Link
          href="/user/fundtransfer"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            id="fi_14515429"
          >
            <g id="Icon">
              <path d="M21.75,5v6A1.76,1.76,0,0,1,20,12.75h-.75V8A2.25,2.25,0,0,0,17,5.75H7A2.25,2.25,0,0,0,4.75,8v4.75H4A1.76,1.76,0,0,1,2.25,11V5A1.76,1.76,0,0,1,4,3.25H20A1.76,1.76,0,0,1,21.75,5Zm-4,3V19A1.76,1.76,0,0,1,16,20.75H8A1.76,1.76,0,0,1,6.25,19V8A.76.76,0,0,1,7,7.25H17A.76.76,0,0,1,17.75,8ZM14,15.14a1.77,1.77,0,0,0-1.17-1.66l-1.08-.38a.25.25,0,0,1-.17-.24.26.26,0,0,1,.26-.25H12a1.52,1.52,0,0,1,.78.21.75.75,0,1,0,.77-1.28,2.8,2.8,0,0,0-.84-.34V11a.75.75,0,0,0-1.5,0v.21A1.73,1.73,0,0,0,10,12.86a1.77,1.77,0,0,0,1.17,1.66l1.08.38a.25.25,0,0,1,.17.24.26.26,0,0,1-.26.25H12a1.52,1.52,0,0,1-.78-.21.75.75,0,1,0-.77,1.28,2.8,2.8,0,0,0,.84.34V17a.75.75,0,0,0,1.5,0v-.21A1.73,1.73,0,0,0,14,15.14Z"></path>
            </g>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Fund Transfer
          </span>
        </Link>
        <Link
          href="/user/transaction"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            id="fi_11294655"
            height="24"
            viewBox="0 0 100 100"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            data-name="Layer 2"
          >
            <path d="m15.89 15.27a1.5 1.5 0 0 1 1.5-1.51h6.2a1.51 1.51 0 0 1 0 3h-6.2a1.5 1.5 0 0 1 -1.5-1.49zm7.7 68h-6.2a1.51 1.51 0 0 0 0 3h6.2a1.51 1.51 0 0 0 0-3zm-8.83-33.27a1.51 1.51 0 0 0 -1.51-1.5h-6.75a1.5 1.5 0 0 0 0 3h6.75a1.51 1.51 0 0 0 1.51-1.5zm68.54 0a24.76 24.76 0 1 1 -26.84-24.67c.69-.06 1.39-.09 2.08-.09a24.79 24.79 0 0 1 24.76 24.76zm-28.86-5.59a4.9 4.9 0 0 1 9.8 0 1.5 1.5 0 1 0 3 0 7.93 7.93 0 0 0 -6.4-7.76v-4a1.51 1.51 0 1 0 -3 0v4a7.91 7.91 0 0 0 1.51 15.67 4.9 4.9 0 1 1 -4.9 4.9 1.51 1.51 0 0 0 -3 0 7.91 7.91 0 0 0 6.38 7.78v4a1.51 1.51 0 0 0 3 0v-4a7.91 7.91 0 0 0 -1.5-15.67 4.9 4.9 0 0 1 -4.89-4.92zm40.56 5.59a36.51 36.51 0 0 1 -36.46 36.46h-26.26a1.51 1.51 0 0 1 0-3h11.78a36.71 36.71 0 0 1 -16.72-14.6h-16.29a1.51 1.51 0 1 1 0-3h14.66a36.17 36.17 0 0 1 -3.59-14.36h-2.5a1.5 1.5 0 1 1 0-3h2.5a36.05 36.05 0 0 1 3.64-14.34h-14.71a1.51 1.51 0 1 1 0-3h16.36a36.94 36.94 0 0 1 16.68-14.6h-11.81a1.51 1.51 0 0 1 0-3h26.26a36.51 36.51 0 0 1 36.46 36.44zm-8.69 0a27.8 27.8 0 0 0 -27.77-27.77c-.77 0-1.56 0-2.33.1a27.77 27.77 0 1 0 30.1 27.67z"></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Transaction
          </span>
        </Link>
        <Link
          href="/user/history"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            height="24"
            viewBox="0 0 32 32"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            id="fi_5582302"
          >
            <g id="Ikon">
              <path d="m30 16a14 14 0 0 1 -28 0 1 1 0 0 1 2 0 12.018 12.018 0 1 0 5.37927-10h.62073a1 1 0 0 1 0 2h-3a.99943.99943 0 0 1 -1-1v-3a1 1 0 0 1 2 0v.51392a13.99667 13.99667 0 0 1 22 11.48608zm-5 0a9 9 0 1 1 -9-9 9.00984 9.00984 0 0 1 9 9zm-5.44531 1.168-2.55469-1.70316v-4.46484a1 1 0 0 0 -2 0v5a1.00028 1.00028 0 0 0 .44531.832l3 2a1 1 0 0 0 1.10938-1.664z"></path>
            </g>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            History
          </span>
        </Link>
        <Link
          href="/user/swap"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            height="24"
            viewBox="0 0 32 32"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            id="fi_5681355"
          >
            <g id="Layer_24" data-name="Layer 24">
              <path d="m31 12a1 1 0 0 1 -.29.71l-6 6a1 1 0 0 1 -.71.29 1 1 0 0 1 -.38-.07 1 1 0 0 1 -.62-.93v-3h-9a1 1 0 0 1 -1-1v-4a1 1 0 0 1 1-1h9v-3a1 1 0 0 1 1.71-.7l6 6a1 1 0 0 1 .29.7zm-13 5h-9v-3a1 1 0 0 0 -.62-.92 1 1 0 0 0 -1.09.21l-6 6a1 1 0 0 0 -.29.71 1 1 0 0 0 .29.71l6 6a1 1 0 0 0 .71.29.84.84 0 0 0 .38-.08 1 1 0 0 0 .62-.92v-3h9a1 1 0 0 0 1-1v-4a1 1 0 0 0 -1-1z"></path>
            </g>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Swap
          </span>
        </Link>
        <Link
          href="/user/audit-logs"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            id="fi_14515429"
          >
            <g id="Icon">
              <path d="M21.75,5v6A1.76,1.76,0,0,1,20,12.75h-.75V8A2.25,2.25,0,0,0,17,5.75H7A2.25,2.25,0,0,0,4.75,8v4.75H4A1.76,1.76,0,0,1,2.25,11V5A1.76,1.76,0,0,1,4,3.25H20A1.76,1.76,0,0,1,21.75,5Zm-4,3V19A1.76,1.76,0,0,1,16,20.75H8A1.76,1.76,0,0,1,6.25,19V8A.76.76,0,0,1,7,7.25H17A.76.76,0,0,1,17.75,8ZM14,15.14a1.77,1.77,0,0,0-1.17-1.66l-1.08-.38a.25.25,0,0,1-.17-.24.26.26,0,0,1,.26-.25H12a1.52,1.52,0,0,1,.78.21.75.75,0,1,0,.77-1.28,2.8,2.8,0,0,0-.84-.34V11a.75.75,0,0,0-1.5,0v.21A1.73,1.73,0,0,0,10,12.86a1.77,1.77,0,0,0,1.17,1.66l1.08.38a.25.25,0,0,1,.17.24.26.26,0,0,1-.26.25H12a1.52,1.52,0,0,1-.78-.21.75.75,0,1,0-.77,1.28,2.8,2.8,0,0,0,.84.34V17a.75.75,0,0,0,1.5,0v-.21A1.73,1.73,0,0,0,14,15.14Z"></path>
            </g>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Logs
          </span>
        </Link>
        <Link
          href="/user/helpcenter"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
            fill="none"
            height="24"
            viewBox="0 0 24 24"
            width="24"
            xmlns="http://www.w3.org/2000/svg"
            id="fi_17948623"
          >
            <path d="m12 2c5.5228 0 10 4.47715 10 10 0 5.5228-4.4772 10-10 10-1.6404 0-3.22484-.3961-4.64422-1.1417l-4.2904 1.117c-.45428.1184-.91848-.154-1.0368-.6083-.03659-.1404-.0366-.2879-.00003-.4284l1.11635-4.2884c-.7477-1.4208-1.1449-3.0074-1.1449-4.6502 0-5.52285 4.47715-10 10-10zm0 13.5c-.5523 0-1 .4477-1 1s.4477 1 1 1 1-.4477 1-1-.4477-1-1-1zm0-8.75c-1.5188 0-2.75 1.23122-2.75 2.75 0 .41421.33579.75.75.75.3797 0 .6935-.28215.7432-.64823l.0133-.22958c.064-.63032.5963-1.12219 1.2435-1.12219.6904 0 1.25.55964 1.25 1.25 0 .5388-.135.8053-.6449 1.3322l-.304.3092c-.7536.7846-1.0511 1.3478-1.0511 2.3586 0 .4142.3358.75.75.75s.75-.3358.75-.75c0-.5388.135-.8053.6449-1.3322l.304-.3092c.7536-.7846 1.0511-1.3478 1.0511-2.3586 0-1.51878-1.2312-2.75-2.75-2.75z"></path>
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Help Center
          </span>
        </Link>
        {/* <Link
          href="/edit-profile"
          className="flex items-center space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path d="M9.954 2.21a9.99 9.99 0 0 1 4.091-.002A3.993 3.993 0 0 0 16 5.07a3.993 3.993 0 0 0 3.457.261A9.99 9.99 0 0 1 21.5 8.876 3.993 3.993 0 0 0 20 12c0 1.264.586 2.391 1.502 3.124a10.043 10.043 0 0 1-2.046 3.543 3.993 3.993 0 0 0-3.456.261 3.993 3.993 0 0 0-1.954 2.86 9.99 9.99 0 0 1-4.091.004A3.993 3.993 0 0 0 8 18.927a3.993 3.993 0 0 0-3.457-.26A9.99 9.99 0 0 1 2.5 15.121 3.993 3.993 0 0 0 4 11.999a3.993 3.993 0 0 0-1.502-3.124 10.043 10.043 0 0 1 2.046-3.543A3.993 3.993 0 0 0 8 5.071a3.993 3.993 0 0 0 1.954-2.86zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
          </svg>
          <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
            Edit Profile
          </span>
        </Link>
        {/* <div className="dropdown">
          <button
            className="dropdown-toggle flex w-full items-center justify-between space-x-2 rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
            data-bs-toggle="dropdown"
            id="languageSelect"
            aria-expanded="false"
          >
            <div className="flex items-center space-x-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                className="h-4 w-4 fill-jacarta-700 transition-colors dark:fill-white"
              >
                <path fill="none" d="M0 0h24v24H0z" />
                <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-2.29-2.333A17.9 17.9 0 0 1 8.027 13H4.062a8.008 8.008 0 0 0 5.648 6.667zM10.03 13c.151 2.439.848 4.73 1.97 6.752A15.905 15.905 0 0 0 13.97 13h-3.94zm9.908 0h-3.965a17.9 17.9 0 0 1-1.683 6.667A8.008 8.008 0 0 0 19.938 13zM4.062 11h3.965A17.9 17.9 0 0 1 9.71 4.333 8.008 8.008 0 0 0 4.062 11zm5.969 0h3.938A15.905 15.905 0 0 0 12 4.248 15.905 15.905 0 0 0 10.03 11zm4.259-6.667A17.9 17.9 0 0 1 15.973 11h3.965a8.008 8.008 0 0 0-5.648-6.667z" />
              </svg>
              <span className="mt-1 font-display text-sm text-jacarta-700 dark:text-white">
                Language
              </span>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              className="h-4 w-4 fill-jacarta-500 dark:fill-white"
            >
              <path fill="none" d="M0 0h24v24H0z"></path>
              <path d="M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z"></path>
            </svg>
          </button>
          <div
            className="dropdown-menu z-10 hidden w-full min-w-[200px] whitespace-nowrap rounded-xl bg-white py-4 px-2 text-left shadow-xl dark:bg-jacarta-900"
            aria-labelledby="languageSelect"
          >
            {languages.map((elm, i) => (
              <div
                key={i}
                onClick={() => setActiveLanguage(elm)}
                className={
                  elm == activeLanguage
                    ? "dropdown-item flex items-center justify-between rounded-xl px-5 py-2 font-display text-sm font-semibold text-jacarta-700 transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600"
                    : "dropdown-item flex items-center justify-between rounded-xl px-5 py-2 font-display text-sm font-semibold transition-colors hover:bg-jacarta-50 dark:text-white dark:hover:bg-jacarta-600"
                }
              >
                <span>{elm}</span>
                {elm == activeLanguage && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    width="24"
                    height="24"
                    className="mb-[3px] h-4 w-4 fill-accent"
                  >
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path d="M10 15.172l9.192-9.193 1.415 1.414L10 18l-6.364-6.364 1.414-1.414z"></path>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div> */}
        <button
          onClick={() => setOpenConfirm(true)}
          className="flex w-full items-center space-x-2 rounded-xl px-5 py-2 hover:bg-jacarta-50 dark:hover:bg-jacarta-600"
        >
          {/* Sign Out Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-4 w-4 fill-jacarta-700 dark:fill-white transition-colors"
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zM7 11V8l-5 4 5 4v-3h8v-2H7z" />
          </svg>

          {/* Text */}
          <span className="text-sm font-display text-jacarta-700 dark:text-white">
            Sign out
          </span>
        </button>
      </div>
      <ConfirmModal
        open={openConfirm}
        title="Are you sure?"
        message="Do you really want to logout?"
        onCancel={() => setOpenConfirm(false)}
        onConfirm={handleLogout}
      />
    </div>
  );
}
