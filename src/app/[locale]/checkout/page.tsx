import CheckoutClient from "./client";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from "@/components/footer/footer";

export default function CheckoutPage() {
    return (
        <div className="bg-slate-50/50 min-h-screen flex flex-col">
            <div className="hidden md:block"><UpperStrip /></div>
            <Navbar />
            <div className="hidden md:block"><NavMenu /></div>

            <CheckoutClient />

            <NormalFooter />
        </div>
    );
}
