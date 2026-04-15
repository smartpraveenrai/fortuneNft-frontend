import Consultant from "@/components/pages/consultant";
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";

export const metadata = {
  title: "Consultant || FortuneNft | NFT Marketplace",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <Consultant />
      </main>
      <Footer1 />
    </>
  );
}
