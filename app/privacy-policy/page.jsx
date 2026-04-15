import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import PrivacyPolicy from "@/components/pages/privacy-policy";

export const metadata = {
  title: "Dashboard || FortuneNft | NFT Marketplace",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <PrivacyPolicy />
      </main>
      <Footer1 />
    </>
  );
}
