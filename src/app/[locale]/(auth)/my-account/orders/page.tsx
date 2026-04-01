import React, { Suspense } from "react";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getLanguage } from "@/lib/api/language";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { OrdersListSkeleton } from "../loading";
import Link from "next/link";
import { MoveRight } from "lucide-react";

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

// Orders content
const OrdersContent = async ({ locale }: { locale: string }) => {
    const { getAuthSession } = await import("@/lib/auth");
    const { getCustomer } = await import("@/lib/api/customers");
    const { getOrdersByCustomer } = await import("@/lib/api/orders");
    const { getDictionary } = await import("@/lib/i18n/getDictionary");
    
    const session = await getAuthSession();
    if (!session) {
        const { redirect } = await import("next/navigation");
        redirect("/login");
    }

    const customer = await getCustomer();
    const customerId = customer?.id || (session?.user?.id ? Number(session.user.id) : null);
    const orders = customerId ? await getOrdersByCustomer(customerId, locale) : [];
    const dict = await getDictionary(locale);
    const od = dict.account.orders;

    return (
        <div className="bg-white rounded-lg shadow-sm border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">
                    {dict.account.auth?.orders || "All Orders"}
                </h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground uppercase text-xs font-medium">
                        <tr>
                            <th className="px-6 py-4">{od.orderId || "Order ID"}</th>
                            <th className="px-6 py-4">{od.date || "Date"}</th>
                            <th className="px-6 py-4">{od.total || "Total"}</th>
                            <th className="px-6 py-4">{od.status || "Status"}</th>
                            <th className="px-6 py-4 text-right">{od.action || "Action"}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.map((order) => {
                            const itemCount = order.line_items.reduce((sum, item) => sum + item.quantity, 0);
                            const formattedDate = new Date(order.date_created).toLocaleDateString(locale, {
                                year: "numeric",
                                month: "short",
                                day: "numeric"
                            });

                            const statusLabel = (dict.account.orderStatus as any)?.[order.status.toLowerCase()] || order.status;

                            return (
                                <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-foreground">
                                        #{order.number || order.id}
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{formattedDate}</td>
                                    <td className="px-6 py-4 font-medium text-foreground">
                                        {order.currency_symbol || order.currency}{order.total}{" "}
                                        <span className="text-muted-foreground text-xs font-normal">
                                            ({itemCount} {itemCount !== 1 ? od.products : od.product})
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-foreground capitalize">
                                        {statusLabel}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`/my-account/orders/${order.id}`}
                                            className="text-primary font-medium hover:underline flex items-center justify-end gap-1"
                                        >
                                            {od.viewDetails || "View Details"} <MoveRight className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {orders.length === 0 && (
                    <div className="p-6 text-center text-muted-foreground">
                        {od.noOrders || "No recent orders found."}
                    </div>
                )}
            </div>
        </div>
    );
};

const OrdersPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
    const { locale } = await params;
    
    return (
        <>
            <StaticHeader />
            <NavMenuSection />
            <div className="container mx-auto max-w-7xl px-4 py-8 lg:py-14 xl:py-8 mb-72">
                <div className="flex flex-col md:flex-row gap-8">
                    <div className="w-full md:w-64 shrink-0">
                        <AccountSidebar />
                    </div>
                    <div className="flex-1">
                        <Suspense fallback={<OrdersListSkeleton />}>
                            <OrdersContent locale={locale} />
                        </Suspense>
                    </div>
                </div>
            </div>
            <StaticFooter />
        </>
    );
};

export default OrdersPage;