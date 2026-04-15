"use client";
import { explore, homes, pages, resources } from "@/data/menu";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Cookies from "js-cookie";
import ConfirmModal from "./logoutModel";
import { useState } from "react";
export default function Nav() {
  const pathname = usePathname();
  const authStatus = useAuth();
  const isActiveParentMenu = (menus) => {
    return menus.some(
      (elm) => elm.href.split("/")[1] == pathname.split("/")[1]
    );
  };
  const home4 = homes.find((item) => item.id === 1);
  const contact = pages.find((item) => item.id === 14);

  const [openConfirm, setOpenConfirm] = useState(false);
  // Logout (delete cookie)
  const handleLogout = () => {
    setOpenConfirm(false);
    Cookies.remove("authToken");
    authStatus.setIsLoggedIn(false);
    window.location.href = "/login";
  };

  return (
    <>
      {!authStatus?.isLoggedIn && (
        <>
          <li className="js-nav-dropdown group relative ">
            <Link
              href="/"
              className={`flex items-center justify-between py-3.5 font-display text-base  ${
                "/".split("/")[1] == pathname.split("/")[1]
                  ? "text-accent dark:text-accent"
                  : "text-jacarta-700 dark:text-white"
              }  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5`}
              id="navDropdown-2"
              aria-expanded="false"
              role="button"
            >
              Home
            </Link>
          </li>
          <li className="js-nav-dropdown group relative ">
            <Link
              href="/collections"
              className={`flex items-center justify-between py-3.5 font-display text-base  ${
                "/collections".split("/")[1] == pathname.split("/")[1]
                  ? "text-accent dark:text-accent"
                  : "text-jacarta-700 dark:text-white"
              }  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5`}
              id="navDropdown-2"
              aria-expanded="false"
              role="button"
            >
              Collections
            </Link>
          </li>
        </>
      )}

      {authStatus?.isLoggedIn && (
        <div className="lg:hidden block">
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/profile"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                My Profile
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/dashboard"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Dashboard
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/wallet"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Wallet
              </span>
            </Link>
          </li>

          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/deposit"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Deposit
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/staking"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Stake NFT
              </span>
            </Link>
          </li>

          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/withdrawal"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Withdrawal
              </span>
            </Link>
          </li>

          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/fundtransfer"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Fund Transfer
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/transaction"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Transaction
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/history"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                History
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/swap"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Swap
              </span>
            </Link>
          </li>
           <li className="js-nav-dropdown group relative">
            <Link
              href="/user/audit-logs"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Logs
              </span>
            </Link>
          </li>
          <li className="js-nav-dropdown group relative">
            <Link
              href="/user/helpcenter"
              className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5"
            >
              <span className="mt-1 font-display text-jacarta-700 dark:text-white">
                Help Center
              </span>
            </Link>
          </li>

          <li className="js-nav-dropdown group relative ">
            <Link
              href="/collections"
              className={`flex items-center justify-between py-3.5 font-display text-base  ${
                "/collections".split("/")[1] == pathname.split("/")[1]
                  ? "text-accent dark:text-accent"
                  : "text-jacarta-700 dark:text-white"
              }  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5`}
              id="navDropdown-2"
              aria-expanded="false"
              role="button"
            >
              Collections
            </Link>
          </li>

          <button
            onClick={() => setOpenConfirm(true)}
            className="flex w-full items-center space-x-2 rounded-xl    "
          >
            {/* Text */}
            <span className="flex items-center justify-between py-3.5 font-display  text-jacarta-700 dark:text-white  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5">
              Sign out
            </span>
          </button>
          <ConfirmModal
            open={openConfirm}
            title="Are you sure?"
            message="Do you really want to logout?"
            onCancel={() => setOpenConfirm(false)}
            onConfirm={handleLogout}
          />
        </div>
      )}

      {/* <li className="js-nav-dropdown nav-item dropdown group relative">
        <Link
          href="/consultant"
          className="dropdown-toggle flex items-center justify-between py-3.5 font-display text-base text-jacarta-700 hover:text-accent focus:text-accent dark:text-white dark:hover:text-accent dark:focus:text-accent lg:px-5"
          id="navDropdown-3"
          aria-expanded="false"
          role="button"
        >
          Consultant
        </Link>
      </li>

            <li className="js-nav-dropdown nav-item dropdown group relative">
        <Link
          href="/legal-factors"
          className="dropdown-toggle flex items-center justify-between py-3.5 font-display text-base text-jacarta-700 hover:text-accent focus:text-accent dark:text-white dark:hover:text-accent dark:focus:text-accent lg:px-5"
          id="navDropdown-3"
          aria-expanded="false"
          role="button"
        >
          Legal & Risk Factors
        </Link>
      </li> */}
      {/* <li className="js-nav-dropdown group relative">
        <Link
          href={contact.href}
          className={`flex items-center justify-between py-3.5 font-display text-base  ${"/contact".split("/")[1] == pathname.split("/")[1]
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
            }  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5`}
          id="navDropdown-4"
          aria-expanded="false"
          role="button"
        >
          Contact
          <i className="lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="24"
              height="24"
              className="h-4 w-4 dark:fill-white"
            >
              <path fill="none" d="M0 0h24v24H0z" />
              <path d="M12 13.172l4.95-4.95 1.414 1.414L12 16 5.636 9.636 7.05 8.222z" />
            </svg>
          </i>
        </Link>
        <ul
          className="dropdown-menu group-hover:visible lg:invisible left-0 top-[85%] z-10 hidden min-w-[200px] gap-x-4 whitespace-nowrap rounded-xl bg-white transition-all will-change-transform group-hover:opacity-100 dark:bg-jacarta-800 lg:absolute lg:grid lg:translate-y-4 lg:py-4 lg:px-2 lg:opacity-0 lg:shadow-2xl lg:group-hover:translate-y-2"
          aria-labelledby="navDropdown-4"
        >
          {resources.map((elm, i) => (
            <li key={i}>
              <Link
                href={elm.href}
                className="flex items-center rounded-xl px-5 py-2 transition-colors hover:bg-jacarta-50 hover:text-accent focus:text-accent dark:hover:bg-jacarta-600"
              >
                <span
                  className={`font-display text-sm  ${
                    elm.href.split("/")[1] == pathname.split("/")[1]
                      ? "text-accent dark:text-accent"
                      : "text-jacarta-700 dark:text-white"
                  } `}
                >
                  {elm.text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </li> */}
      {/* <li className="group">
        <Link
          href="/create"
          className={`flex items-center justify-between py-3.5 font-display text-base  ${
            "/create".split("/")[1] == pathname.split("/")[1]
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
          }  hover:text-accent focus:text-accent dark:hover:text-accent dark:focus:text-accent lg:px-5`}
        >
          Create
        </Link>
      </li> */}

      {/* If user is logged in → ONLY SignUp */}
      {/* {authStatus?.isLoggedIn && (
        <li className="group">
          <Link
            href="/register"
            className={`flex items-center justify-between py-3.5 font-display text-base  
        ${
          pathname.startsWith("/register")
            ? "text-accent dark:text-accent"
            : "text-jacarta-700 dark:text-white"
        } hover:text-accent dark:hover:text-accent lg:px-5`}
          >
            SignUp
          </Link>
        </li>
      )} */}
      {authStatus?.isLoggedIn && (
        <>
          <li className="group ">
            <Link
              href="/"
              className={`lg:flex hidden items-center justify-between py-3.5 font-display text-base  
          ${
            pathname.startsWith("/register")
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
          } hover:text-accent dark:hover:text-accent lg:px-5`}
            >
              Home
            </Link>
          </li>
          <li className="group ">
            <Link
              href="/collections"
              className={`lg:flex hidden items-center justify-between py-3.5 font-display text-base  
          ${
            pathname.startsWith("/register")
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
          } hover:text-accent dark:hover:text-accent lg:px-5`}
            >
              Collections
            </Link>
          </li>
        </>
      )}

      {/* If NOT logged in → Show BOTH Login + Signup */}
      {!authStatus?.isLoggedIn && (
        <>
          <li className="group">
            <Link
              href="/register"
              className={`flex items-center justify-between py-3.5 font-display text-base  
          ${
            pathname.startsWith("/register")
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
          } hover:text-accent dark:hover:text-accent lg:px-5`}
            >
              SignUp
            </Link>
          </li>

          <li className="group">
            <Link
              href="/login"
              className={`flex items-center justify-between py-3.5 font-display text-base  
          ${
            pathname.startsWith("/login")
              ? "text-accent dark:text-accent"
              : "text-jacarta-700 dark:text-white"
          } hover:text-accent dark:hover:text-accent lg:px-5`}
            >
              LogIn
            </Link>
          </li>
        </>
      )}
    </>
  );
}
