import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Partners from "@/components/common/Partners2";

import Intro from "@/components/pages/about/Intro";
import PageTitle from "@/components/pages/about/PageTitle";
import Story from "@/components/pages/about/Story";
import Team from "@/components/pages/about/Team";

import Blogs from "@/components/pages/about/Blogs";
import Header3 from "@/components/headers/Header3";

export const metadata = {
  title: "About || Fortune NFT",
};

export default function AboutPage() {
  return (
    <>
      <Header3 />
      <main>
        <PageTitle />
        <Intro />
        <Story />
        {/* <Team /> */}
        <Partners />
        {/* <Blogs /> */}
      </main>
      <Footer1 />
    </>
  );
}
