import CartClient from './client'
import NormalFooter from '@/components/footer/footer'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";

// Force dynamic rendering for cart
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CartPage() {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>

            <CartClient />

            <NormalFooter />
        </div>
    )
}
