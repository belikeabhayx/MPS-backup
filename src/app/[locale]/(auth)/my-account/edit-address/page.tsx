import React from "react";
import { redirect } from "next/navigation";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getAuthSession } from "@/lib/auth";
import { getCustomer } from "@/lib/api/customers";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import AddressCard from "@/components/account/AddressCard";

export const metadata = {
    title: 'Edit Addresses | My Account',
};

const EditAddressPage = async () => {
    const session = await getAuthSession();

    if (!session) {
        redirect("/login");
    }

    const customer = await getCustomer();

    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>
            <div className="container max-w-7xl mx-auto px-4 py-8 mb-72">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebar />
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 space-y-8">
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
                    </div>
                </div>
            </div>
            <NormalFooter />
        </>
    );
};

export default EditAddressPage;