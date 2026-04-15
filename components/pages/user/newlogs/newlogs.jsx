"use client";
import React from "react";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
import { MyLogsList } from "./logslist";
// import { MyLogsList } from "./logsTable";

const Newlogs = () => {
  return (
    <div className="container mx-auto mt-8 px-8  rounded-2xl w-full">
      <PageTitle title="Recent 100 activity" />
      <div className="mb-6 text-white rounded-xl md:p-6 sm:py-6 py-2 px-3">
        <MyLogsList />
        {/* Hlo this is new logs page */}
      </div>
    </div>
  );
};

export default Newlogs;
