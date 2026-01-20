import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from "@/components/footer/footer";
import Banner from "./_components/banner";
import FloatingCard from "./_components/floatingCard";

const page = () => {
    return (
        <div>
            <UpperStrip />
            <Navbar />
            <NavMenu />
            <div className="relative">
                <Banner />
                <div className="absolute -bottom-70 left-0 right-0 z-40">
                    <FloatingCard />
                </div>
            </div>
            <NormalFooter />
        </div>
    )
}

export default page