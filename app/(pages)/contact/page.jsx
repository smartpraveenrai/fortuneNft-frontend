import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import Contact from "@/components/pages/contact/Contact";
import PageTitle from "@/components/pages/contact/PageTitle";

export const metadata = {
  title: "Contact || Fortune NFT",
};

export default function ContactPage() {
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <PageTitle />
        <Contact />
      </main>
      <Footer1 />
    </>
  );
}
