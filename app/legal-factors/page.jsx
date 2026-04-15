import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import LegalFactors from "@/components/pages/legalFactors";

export const metadata = {
  title: "Legal & Risk Factors || FortuneNft | NFT Marketplace",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <LegalFactors />
      </main>
      <Footer1 />
    </>
  );
}
