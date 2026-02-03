import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Banner from "./_components/banner";
import Expertise from "./_components/expertise";
import Timeline from "./_components/timeline";
import Footer from "@/components/footer/homeFooter";

const page = () => {
    return (
        <div>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <Banner />
            <Timeline />
            <Expertise />
            <Footer ctaBackground="#F7F8FB"/>
        </div>
    )
}

export default page