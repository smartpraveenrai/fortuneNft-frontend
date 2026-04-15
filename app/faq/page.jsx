import Consultant from "@/components/pages/consultant";
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import Faq from "@/components/homes/home-12/Faq";

export const metadata = {
  title: "FAQ || FortuneNft | NFT Marketplace",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <Faq />
      </main>
      <Footer1 />
    </>
  );
}
