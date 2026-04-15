import Tabs from "@/components/common/ui/tabs/Tabs";
import Footer1 from "@/components/footer/Footer1";
import Header1 from "@/components/headers/Header1";
import Header3 from "@/components/headers/Header3";
import Banner from "@/components/pages/user/Banner";
import Collcetions from "@/components/pages/user/Collcetions";
import ChangePassword from "@/components/pages/user/profile/ChangePassword";
import EditProfile from "@/components/pages/user/profile/EditProfile";
import Profile from "@/components/pages/user/ProfileOuter";

export const metadata = {
    title: "User || Fortune NFT",
};

export default function UserPage() {

    const tabData = [
        {
            label: "Edit Profile",
            content: <EditProfile />,
            typeValue: -1,
        },
        {
            label: "Change Password",
            content: <ChangePassword />,
            typeValue: 0,
        },
    ];
    return (
        <>
            <Header3 />
            <main className="pt-[5.5rem] lg:pt-24">
                <div className="container mx-auto mt-8 px-8">
                <Tabs tabs={tabData} />
                </div>
            </main>
            <Footer1 />
        </>
    );
}
