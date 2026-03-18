"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import { Order } from "@/lib/api/orders";
import { useParams } from "next/navigation";

interface Dictionary {
    account?: {
        orders?: {
            recentOrderHistory?: string;
            viewAll?: string;
            orderId?: string;
            date?: string;
            total?: string;
            status?: string;
            action?: string;
            product?: string;
            products?: string;
            viewDetails?: string;
            noOrders?: string;
        };
        orderStatus?: Record<string, string>;
    };
}

interface RecentOrdersProps {
    orders?: Order[];
}

const RecentOrders: React.FC<RecentOrdersProps> = ({ orders = [] }) => {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.orders;

    return (
        <div className="bg-white rounded-[8px] shadow-sm border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">
                    {t?.recentOrderHistory || "Recent Order History"}
                </h2>
                <Link
                    href="/my-account/orders"
                    className="text-[#263586] font-medium hover:underline flex items-center gap-1"
                >
                    {t?.viewAll || "View All"} <MoveRight className="h-4 w-4" />
                </Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-[#F2F2F2] text-muted-foreground uppercase text-xs font-medium">
                        <tr>
                            <th className="px-6 py-4">{t?.orderId || "Order ID"}</th>
                            <th className="px-6 py-4">{t?.date || "Date"}</th>
                            <th className="px-6 py-4">{t?.total || "Total"}</th>
                            <th className="px-6 py-4">{t?.status || "Status"}</th>
                            <th className="px-6 py-4 text-right">{t?.action || "Action"}</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.slice(0, 5).map((order) => {
                            const itemCount = order.line_items.reduce((sum, item) => sum + item.quantity, 0);
                            const formattedDate = new Date(order.date_created).toLocaleDateString(lang, {
                                year: "numeric",
                                month: "short",
                                day: "numeric"
                            });
                            
                            const statusLabel = dict?.account?.orderStatus?.[order.status.toLowerCase()] || order.status;

                            return (
                                <tr key={order.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-medium text-foreground">
                                        #{order.number || order.id}
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">{formattedDate}</td>
                                    <td className="px-6 py-4 font-medium text-foreground">
                                        {order.currency_symbol || order.currency}{order.total}{" "}
                                        <span className="text-muted-foreground text-xs font-normal">
                                            ({itemCount} {itemCount !== 1 ? (t?.products || 'Products') : (t?.product || 'Product')})
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-foreground capitalize">
                                        {statusLabel}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Link
                                            href={`/my-account/orders/${order.id}`}
                                            className="text-[#263586] font-medium hover:underline"
                                        >
                                            {t?.viewDetails || "View Details"}
                                        </Link>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {orders.length === 0 && (
                    <div className="p-6 text-center text-muted-foreground">
                        {t?.noOrders || "No recent orders found."}
                    </div>
                )}
            </div>
        </div >
    );
};

export default RecentOrders;
