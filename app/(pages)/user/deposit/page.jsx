import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import UserDashboard from "@/components/pages/dashboard/UserDashboard";
import Banner from "@/components/pages/user/Banner";
import Collcetions from "@/components/pages/user/Collcetions";
import Deposit from "@/components/pages/user/deposit/deposit";
import Profile from "@/components/pages/user/ProfileOuter";
import Wallet from "@/components/pages/user/wallet/wallet";

export const metadata = {
  title: "User || Fortune NFT",
};

export default function UserPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <Deposit />
        {/* <Collcetions /> */}
      </main>
      <Footer1 />
    </>
  );
}
