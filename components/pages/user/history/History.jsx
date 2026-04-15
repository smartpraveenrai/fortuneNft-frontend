"use client";
import React from "react";
// import PageTitle from "@/components/common/ui/pagetitle/PageTitle";
import { MyHistoryList } from "./HistoryTable";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";

const History = () => {
  return (
    <div className="container mx-auto mt-8 px-8  rounded-2xl w-full">
      <PageTitle title="My History" />
      <div className="mb-6 text-white rounded-xl md:p-6 sm:py-6 py-2 px-3">
        <MyHistoryList />
      </div>
    </div>
  );
};

export default History;
