import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import Banner from "@/components/pages/user/Banner";
import Collcetions from "@/components/pages/user/Collcetions";
import HelpChat from "@/components/pages/user/helpcenter/HelpChat";
import Profile from "@/components/pages/user/ProfileOuter";

export const metadata = {
  title: "User || Fortune NFT",
};

export default function UserPage({params}) {
    const { id } = params;
  return (
    <>
      <Header3 />
      <main className="pt-[5.5rem] lg:pt-24">
        <HelpChat chatId={id} />
      </main>
      <Footer1 />
    </>
  );
}
