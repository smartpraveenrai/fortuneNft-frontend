"use client";
import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import Collections from "@/components/pages/Collections";
import { useFetchNftCollectionList } from "@/services/nftService";
import { useEffect, useState } from "react";
export default function CollectionsPage() {
  const defaultLimit = 8;

  const [params, setParams] = useState({
    page: 1,
    limit: defaultLimit,
  });

  const [collectionList, setCollectionList] = useState([]);

  const { data: response, isLoading } = useFetchNftCollectionList(params);

  const newData = response?.data ?? [];
  const count = response?.count ?? 0;

  useEffect(() => {
    if (newData.length > 0) {
      setCollectionList((prev) => [...prev, ...newData]);
    }
  }, [newData]);

  const handleLoadMore = () => {
    setParams((prev) => ({
      ...prev,
      page: prev.page + 1,
    }));
  };

  return (
    <>
    <Header3/>
    <Collections
      data={collectionList}
      onLoadMore={handleLoadMore}
      hasMore={count === defaultLimit} // ✅ stays true while 4 items returned
    />
    <Footer1/>
    </>
  );
}
