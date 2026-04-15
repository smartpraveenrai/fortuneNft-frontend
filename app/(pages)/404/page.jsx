import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import NotFound from "@/components/pages/404";

export const metadata = {
  title: "Not Found || Fortune NFT",
};
export default function NotFoundPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <NotFound />
      </main>
      <Footer1 />
    </>
  );
}
