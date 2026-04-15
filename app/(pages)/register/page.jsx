import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Create from "@/components/create/Create";
import RegisterBasicForm from "@/components/auth/RegisterBasic";
import Header3 from "@/components/headers/Header3";

export const metadata = {
  title: "Create || Fortune NFT",
};

export default function CreatePage() {
  return (
    <>
      <Header3 />
      <main>
        <RegisterBasicForm />
      </main>
      <Footer1 />
    </>
  );
}
