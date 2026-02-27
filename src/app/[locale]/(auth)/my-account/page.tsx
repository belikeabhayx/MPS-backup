import React from "react";
import { redirect } from "next/navigation";
import AccountSidebar from "@/components/account/AccountSidebar";
import ProfileCard from "@/components/account/ProfileCard";
import AddressCard from "@/components/account/AddressCard";
import RecentOrders from "@/components/account/RecentOrders";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getAuthSession } from "@/lib/auth";
import { getCustomer } from "@/lib/api/customers";
import { getOrdersByCustomer } from "@/lib/api/orders";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";

const MyAccountPage = async () => {
    const session = await getAuthSession();

    if (!session) {
        redirect("/login");
    }

    const customer = await getCustomer();
    const customerId = customer?.id || (session?.user?.id ? Number(session.user.id) : null);

    // Fetch orders if we have a customer ID
    // getOrdersByCustomer returns Order[] or an empty array on error/no orders.
    const orders = customerId ? await getOrdersByCustomer(customerId) : [];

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
            <div className="container mx-auto max-w-7xl px-4 py-8 mb-72">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebar />
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="col-span-1">
                                <ProfileCard
                                    firstName={customer?.first_name || session?.user?.displayName?.split(' ')[0]}
                                    lastName={customer?.last_name || session?.user?.displayName?.split(' ').slice(1).join(' ')}
                                    email={customer?.email || session?.user?.email}
                                    avatarUrl={customer?.avatar_url}
                                />
                            </div>
                            <div className="col-span-1">
                                <AddressCard
                                    address={customer?.billing}
                                    title="Billing Address"
                                />
                            </div>
                        </div>
                        {/* 
                         TODO: Pass customer ID or email to RecentOrders if needed, 
                         or RecentOrders can fetch its own data based on session 
                        */}
                        <div>
                            <RecentOrders orders={orders} />
                        </div>
                    </div>
                </div>
            </div>
            <NormalFooter />
        </>
    );
};

export default MyAccountPage;