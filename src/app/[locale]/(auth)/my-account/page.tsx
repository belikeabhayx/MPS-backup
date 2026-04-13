// Force dynamic rendering for my-account
export const dynamic = 'force-dynamic';
export const revalidate = 0;

import React, { Suspense } from "react";
import AccountSidebar from "@/components/account/AccountSidebar";
import ProfileCard from "@/components/account/ProfileCard";
import AddressCard from "@/components/account/AddressCard";
import RecentOrders from "@/components/account/RecentOrders";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { AccountPageSkeleton, ProfileCardSkeleton, AddressCardSkeleton, RecentOrdersSkeleton } from "./loading";

// Static layout components that don't need data fetching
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

// NavMenu with its own data fetching
const NavMenuSection = async () => {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);
    
    return (
        <div className="hidden md:block">
            <NavMenu items={menuItems} currentLang={currentLang} />
        </div>
    );
};

// Main content area wrapper
const AccountMainContent = () => {
    return (
        <div className="container mx-auto max-w-7xl px-4 py-8 lg:py-14 xl:py-8 mb-72">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full md:w-64 shrink-0">
                    <AccountSidebar />
                </div>

                {/* Main Content Area */}
                <div className="flex-1 space-y-8">
                    {/* Profile and Address Cards */}
                    <ProfileAddressCards />
                    
                    {/* Recent Orders */}
                    <RecentOrdersData />
                </div>
            </div>
        </div>
    );
};

// Fetch and render profile/address cards
const ProfileAddressCards = async () => {
    const { redirect } = await import("next/navigation");
    const { getAuthSession } = await import("@/lib/auth");
    const { getCustomer } = await import("@/lib/api/customers");
    
    const session = await getAuthSession();
    
    if (!session) {
        redirect("/login");
    }
    
    const customer = await getCustomer();
    
    return (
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
    );
};

// Fetch and render recent orders
const RecentOrdersData = async () => {
    const { getAuthSession } = await import("@/lib/auth");
    const { getCustomer } = await import("@/lib/api/customers");
    const { getOrdersByCustomer } = await import("@/lib/api/orders");
    
    const session = await getAuthSession();
    const customer = await getCustomer();
    const customerId = customer?.id || (session?.user?.id ? Number(session.user.id) : null);
    const orders = customerId ? await getOrdersByCustomer(customerId) : [];
    
    return <RecentOrders orders={orders} />;
};

const MyAccountPage = async () => {
    return (
        <>
            {/* Static Header - renders immediately */}
            <StaticHeader />
            
            {/* Nav Menu - independent section */}
            <NavMenuSection />
            
            {/* Main Content with progressive loading */}
            <Suspense fallback={<AccountPageSkeleton />}>
                <AccountMainContent />
            </Suspense>
            
            {/* Static Footer - renders immediately */}
            <StaticFooter />
        </>
    );
};

export default MyAccountPage;