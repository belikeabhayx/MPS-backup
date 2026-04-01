import React, { Suspense } from "react";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { EditShippingAddressPageSkeleton } from "../../loading";
import ShippingAddressForm from "@/components/account/ShippingAddressForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

// Static layout components
const StaticHeader = () => {
    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
        </>
    );
};

const StaticFooter = () => {
    return <NormalFooter />;
};

const NavMenuSection = async () => {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);
    
    return (
        <div className="hidden md:block">
            <NavMenu items={menuItems} currentLang={currentLang} />
        </div>
    );
};

// Form content
const ShippingAddressContent = async () => {
    const { getAuthSession } = await import("@/lib/auth");
    const { getCustomer } = await import("@/lib/api/customers");
    const { fetchCountries } = await import("@/lib/api/locations");
    
    const session = await getAuthSession();
    if (!session) {
        const { redirect } = await import("next/navigation");
        redirect("/login");
    }

    const [customer, countries] = await Promise.all([
        getCustomer(),
        fetchCountries()
    ]);

    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <Link href="/my-account/edit-address" className="text-gray-500 hover:text-gray-900 transition-colors">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Edit Shipping Address</h1>
            </div>
            <ShippingAddressForm customer={customer} countries={countries} />
        </div>
    );
};

const EditShippingAddressPage = async () => {
    return (
        <>
            <StaticHeader />
            <NavMenuSection />
            <div className="container max-w-7xl mx-auto px-4 py-8 lg:py-14 xl:py-8 mb-72">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebar />
                    </div>
                    <div className="flex-1">
                        <Suspense fallback={<EditShippingAddressPageSkeleton />}>
                            <ShippingAddressContent />
                        </Suspense>
                    </div>
                </div>
            </div>
            <StaticFooter />
        </>
    );
};

export default EditShippingAddressPage;
