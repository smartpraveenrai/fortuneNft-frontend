import React from "react";
import Link from "next/link";

const GameCard = ({ title, icon, href }) => (
  <Link
    href={href ?? "#"}
    target="_blank"
    rel="noopener noreferrer"
    className="w-1/2 mb-3 lg:w-1/4 sm:px-3 px-1"
  >
    <div className="gamecard rounded-md p-1 font-semibold text-white border-0 bg-accent transition duration-300 hover:bg-[#3d44c1] hover:bg-none hover:text-white">
      <div className="glow-container relative">
        <div className="ball"></div>

        <div
          className="ball"
          style={{
            "--delay": "-12s",
            "--size": "0.35",
            "--speed": "25s",
          }}
        ></div>

        <div
          className="ball"
          style={{
            "--delay": "-10s",
            "--size": "0.3",
            "--speed": "15s",
          }}
        ></div>
      </div>

      <div className="flex justify-center pl-2 gap-2 items-center ">
        <span className="mb-0">{icon}</span>
        <span className="font-semibold text-[16px]">{title}</span>
      </div>
    </div>
  </Link>
);

export default GameCard;
