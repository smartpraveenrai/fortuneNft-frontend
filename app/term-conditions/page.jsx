import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import TermCondition from "@/components/pages/termCondition";

export const metadata = {
  title: "Term&Condition || FortuneNft | NFT Marketplace",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <TermCondition />
      </main>
      <Footer1 />
    </>
  );
}
