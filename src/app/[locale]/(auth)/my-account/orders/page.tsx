import React from "react";
import { redirect } from "next/navigation";
import AccountSidebar from "@/components/account/AccountSidebar";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from "@/components/footer/footer";
import { getAuthSession } from "@/lib/auth";
import { getCustomer } from "@/lib/api/customers";
import { getOrdersByCustomer } from "@/lib/api/orders";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { getLanguage } from "@/lib/api/language";
import { getDictionary } from "@/lib/i18n/getDictionary";
import Link from "next/link";
import { MoveRight } from "lucide-react";

interface Props {
    params: Promise<{ locale: string }>;
}

const OrdersPage = async ({ params }: Props) => {
  const { locale } = await params;
  const session = await getAuthSession();

  if (!session) {
    redirect("/login");
  }

  const customer = await getCustomer();
  const customerId = customer?.id || (session?.user?.id ? Number(session.user.id) : null);

  const orders = customerId ? await getOrdersByCustomer(customerId, locale) : [];

  const currentLang = await getLanguage();
  const menuItems = await getDynamicNavMenu(currentLang);
  const dict = await getDictionary(locale);
  const od = dict.account.orders;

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
          </div>
        </div>
      </div>
      <NormalFooter />
    </>
  );
};

export default OrdersPage;