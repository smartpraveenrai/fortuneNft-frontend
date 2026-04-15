"use client";
import React, { useState } from "react";

const Tabs = ({ tabs, defaultIndex = 0, handdetabChange }) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const setActivetab = (index) => {
    setActiveIndex(index);
    if (handdetabChange) handdetabChange(index);
  };

  return (
    <div>
      <div className="flex text-white pt-3 xl:overflow-x-hidden overflow-x-auto overflow-y-auto">
        <div className="xl:min-w-[850px] min-w-auto min-h-[37px]">
          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActivetab(idx)}
              className={`px-4 cursor-pointer py-2 border-b-2 font-medium text-sm transition-colors duration-500 rounded-md mb-2 dark:text-white text-jacarta-700 ${
                activeIndex === idx
                  ? " text-white bg-accent"
                  : "border-transparent hover:text-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">{tabs[activeIndex]?.content}</div>
    </div>
  );
};

export default Tabs;
