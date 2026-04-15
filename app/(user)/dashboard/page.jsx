import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import UserDashboard from "@/components/pages/dashboard/UserDashboard";

export const metadata = {
  title: "Dashboard || Fortune NFT",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <UserDashboard />
      </main>
      <Footer1 />
    </>
  );
}
