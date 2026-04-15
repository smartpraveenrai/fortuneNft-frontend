"use client";
import React from "react";
// import PageTitle from "@/components/common/ui/pagetitle/PageTitle";
import { MyTransactionList } from "./TransactionTable";
import PageTitle from "@/components/common/ui/pagetitle/Pagetitle";
// import { MyTransactionList } from "./TransactionTable";

const Transaction = () => {
  return (
    <div className="container mx-auto mt-8 px-8">
      <PageTitle title="My Transaction History" />
      
      <div className="mb-6 text-white rounded-xl md:p-6 sm:py-6 py-2 sm:px-3">
        <MyTransactionList />
      </div>
    </div>
  );
};

export default Transaction;
