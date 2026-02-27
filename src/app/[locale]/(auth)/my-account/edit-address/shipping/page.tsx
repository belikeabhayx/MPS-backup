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
import ShippingAddressForm from "@/components/account/ShippingAddressForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const metadata = {
    title: 'Edit Shipping Address | My Account',
};

const EditShippingAddressPage = async () => {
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
                            <div className="flex items-center gap-4 mb-6">
                                <Link href="/my-account/edit-address" className="text-gray-500 hover:text-gray-900 transition-colors">
                                    <ChevronLeft className="w-6 h-6" />
                                </Link>
                                <h1 className="text-2xl font-bold text-gray-900">Edit Shipping Address</h1>
                            </div>
                            <ShippingAddressForm customer={customer} />
                        </div>
                    </div>
                </div>
            </div>
            <NormalFooter />
        </>
    );
};

export default EditShippingAddressPage;
