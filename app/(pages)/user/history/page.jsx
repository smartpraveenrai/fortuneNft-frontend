import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import History from "@/components/pages/user/history/History";
import MyStaking from "@/components/pages/user/staking/MyStaking";

export const metadata = {
  title: "User || Fortune NFT",
};

export default function UserPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <History />
        {/* <Collcetions /> */}
      </main>
      <Footer1 />
    </>
  );
}
