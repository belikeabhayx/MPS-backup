import React from "react";
import Link from "next/link";
import { MoveRight } from "lucide-react";

// Mock data - replace with real data fetching later
const orders = [
    {
        orderId: "#738",
        date: "8 Sep, 2020",
        total: "$135.00",
        itemCount: 5,
        status: "Processing",
    },
    {
        orderId: "#739",
        date: "9 Sep, 2020",
        total: "$25.00",
        itemCount: 1,
        status: "Sent",
    },
    {
        orderId: "#740",
        date: "10 Sep, 2020",
        total: "$250.00",
        itemCount: 3,
        status: "Processing",
    },
];

const RecentOrders = () => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-border">
            <div className="flex items-center justify-between p-6 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">
                    Recent Order History
                </h2>
                <Link
                    href="/my-account/orders"
                    className="text-primary font-medium hover:underline flex items-center gap-1"
                >
                    View All <MoveRight className="h-4 w-4" />
                </Link>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted text-muted-foreground uppercase text-xs font-medium">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Total</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.map((order) => (
                            <tr key={order.orderId} className="hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4 font-medium text-foreground">
                                    {order.orderId}
                                </td>
                                <td className="px-6 py-4 text-muted-foreground">{order.date}</td>
                                <td className="px-6 py-4 font-medium text-foreground">
                                    {order.total}{" "}
                                    <span className="text-muted-foreground text-xs font-normal">
                                        ({order.itemCount} Products)
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-foreground">{order.status}</td>
                                <td className="px-6 py-4 text-right">
                                    <Link
                                        href={`/my-account/orders/${order.orderId}`}
                                        className="text-primary font-medium hover:underline"
                                    >
                                        View Details
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {orders.length === 0 && (
                    <div className="p-6 text-center text-muted-foreground">
                        No recent orders found.
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecentOrders;
