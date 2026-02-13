import React from "react";
import { redirect } from "next/navigation";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getAuthSession } from "@/lib/auth";
import { getCustomer } from "@/lib/api/customers";
import EditAccountForm from "@/components/account/EditAccountForm";

const EditAccountPage = async () => {
    const session = await getAuthSession();

    if (!session) {
        redirect("/login");
    }

    const customer = await getCustomer();
    // console.log("Edit Account Data - Customer:", customer);
    // console.log("Edit Account Data - Session Fallback:", {
    //     id: session.user.id || 0,
    //     email: session.user.email,
    //     first_name: session.user.displayName?.split(' ')[0] || '',
    //     last_name: session.user.displayName?.split(' ').slice(1).join(' ') || '',
    //     username: session.user.displayName || ''
    // });

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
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
                            <h1 className="text-2xl font-bold text-gray-900 mb-6">Account Details</h1>
                            <EditAccountForm customer={customer || {
                                id: session.user.id || 0,
                                email: session.user.email,
                                first_name: session.user.displayName?.split(' ')[0] || '',
                                last_name: session.user.displayName?.split(' ').slice(1).join(' ') || '',
                                username: session.user.displayName || '',
                                billing: {} as any,
                                shipping: {} as any,
                                avatar_url: ''
                            }} />
                        </div>
                    </div>
                </div>
            </div>
            <NormalFooter />
        </>
    );
};

export default EditAccountPage;