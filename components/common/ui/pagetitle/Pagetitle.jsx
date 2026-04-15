"use client";

import React from "react";

const PageTitle = ({ title }) => {
  return (
    <div className="pagetitle  w-full">
      <h1 className="md:text-4xl text-2xl md:text-start text-center font-medium mb-2 text-jacarta-700 dark:text-white text-slate-200">
        {title}
      </h1>
    </div>
  );
};

export default PageTitle;
