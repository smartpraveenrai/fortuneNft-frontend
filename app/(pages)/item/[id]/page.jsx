import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import ItemDetails from "@/components/pages/item/ItemDetails";

export const metadata = {
  title: "Item Details || FortuneNft | NFT Marketplace Nextjs Template",
};

export default async function ItemDetailsPage(props) {
  const params = await props.params;
  return (
    <>
      <Header3 />
      <main className="mt-24">
        <ItemDetails id={params.id} />
      </main>
      <Footer1 />
    </>
  );
}
