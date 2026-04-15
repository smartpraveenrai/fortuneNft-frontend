import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import MyStaking from "@/components/pages/user/staking/MyStaking";

export const metadata = {
  title: "User || Fortune NFT",
};

export default function UserPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <MyStaking />
        {/* <Collcetions /> */}
      </main>
      <Footer1 />
    </>
  );
}
