import React, { Suspense } from "react";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { EditAddressPageSkeleton } from "../loading";
import AddressCard from "@/components/account/AddressCard";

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

const EditAddressPage = async () => {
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
                        <Suspense fallback={<EditAddressPageSkeleton />}>
                            <AddressContent />
                        </Suspense>
                    </div>
                </div>
            </div>
            <StaticFooter />
        </>
    );
};

export default EditAddressPage;

// Address content
const AddressContent = async () => {
    const { getAuthSession } = await import("@/lib/auth");
    const { getCustomer } = await import("@/lib/api/customers");
    
    const session = await getAuthSession();
    if (!session) {
        const { redirect } = await import("next/navigation");
        redirect("/login");
    }

    const customer = await getCustomer();

    return (
        <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Addresses</h1>
            <p className="text-gray-600 mb-8">
                The following addresses will be used on the checkout page by default.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <AddressCard
                    title="Billing Address"
                    address={customer?.billing}
                    editLink="/my-account/edit-address/billing"
                />
                <AddressCard
                    title="Shipping Address"
                    address={customer?.shipping}
                    editLink="/my-account/edit-address/shipping"
                />
            </div>
        </div>
    );
};