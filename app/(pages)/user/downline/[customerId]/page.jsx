import Footer1 from "@/components/footer/Footer1";
import Header3 from "@/components/headers/Header3";
import DownlineList from "@/components/pages/user/downlines/downlineList";

export const metadata = {
  title: "User || Fortune NFT",
};

export default async function UserPage({ params }) {
  // Await params to access its properties
  const { customerId } = await params;

  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <DownlineList custId={customerId} />
      </main>
      <Footer1 />
    </>
  );
}
