import CheckoutClient from "./client";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import { fetchCountries } from "@/lib/api/locations";

// Force dynamic rendering for checkout
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CheckoutPage() {
    const currentLang = await getLanguage();
    const [menuItems, countries] = await Promise.all([
        getDynamicNavMenu(currentLang),
        fetchCountries()
    ]);

    return (
        <div className="bg-slate-50/50 min-h-screen flex flex-col">
            <div className="hidden md:block"><UpperStrip /></div>
            <Navbar />
            <div className="hidden md:block"><NavMenu items={menuItems} currentLang={currentLang} /></div>

            <CheckoutClient countries={countries} />

            <NormalFooter />
        </div>
    );
}
