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
import { getDictionary } from "@/lib/i18n/getDictionary";
import { aboutUsMapping } from "@/lib/i18n-utils";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const dict = await getDictionary(locale);

    return {
        title: dict.seo.aboutUs.title,
        description: dict.seo.aboutUs.description,
        keywords: ["about marine spare parts", "marine parts supplier", "marine industry expertise"],
        alternates: {
            canonical: `${BASE_URL}${aboutUsMapping[locale] ?? aboutUsMapping['en']}`,
            languages: {
                'en': `${BASE_URL}${aboutUsMapping['en']}`,
                'de': `${BASE_URL}${aboutUsMapping['de']}`,
                'nl': `${BASE_URL}${aboutUsMapping['nl']}`,
                'es': `${BASE_URL}${aboutUsMapping['es']}`,
            }
        },
        openGraph: {
            title: `${dict.seo.aboutUs.title} | MarineSpareParts.com`,
            description: dict.seo.aboutUs.description,
            url: `${BASE_URL}${aboutUsMapping[locale] ?? aboutUsMapping['en']}`,
            images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "About MarineSpareParts.com" }],
        },
        twitter: {
            card: "summary_large_image",
            title: `${dict.seo.aboutUs.title} | MarineSpareParts.com`,
            description: dict.seo.aboutUs.description,
        },
    };
}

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
