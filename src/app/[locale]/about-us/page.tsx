import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import Banner from "./_components/banner";
import Expertise from "./_components/expertise";
import Timeline from "./_components/timeline";
import Footer from "@/components/footer/homeFooter";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about MarineSpareParts.com — your trusted supplier of premium marine spare parts, engine filters, hydraulic components, and more. Worldwide shipping.",
    keywords: ["about marine spare parts", "marine parts supplier", "marine industry expertise"],
    alternates: { canonical: `${BASE_URL}/about-us` },
    openGraph: {
        title: "About Us | MarineSpareParts.com",
        description:
            "Learn about MarineSpareParts.com — your trusted supplier of premium marine spare parts worldwide.",
        url: `${BASE_URL}/about-us`,
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "About MarineSpareParts.com" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "About Us | MarineSpareParts.com",
        description: "Your trusted global supplier of premium marine spare parts.",
    },
};

const page = async () => {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <div>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>
            <Banner />
            <Timeline />
            <Expertise />
            <Footer ctaBackground="#F7F8FB" />
        </div>
    )
}

export default page
