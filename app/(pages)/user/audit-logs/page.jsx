import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import Newlogs from "@/components/pages/user/newlogs/newlogs";

export const metadata = {
  title: "User || Fortune NFT",
};
export default function UserPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <Newlogs />
      </main>
      <Footer1 />
    </>
  );
}
