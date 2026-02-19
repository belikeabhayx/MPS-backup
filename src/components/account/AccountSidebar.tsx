"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";

const sidebarItems = [
    {
        name: "Dashboard",
        href: "/my-account",
        iconSrc: "/admin/dashboard 2.png",
    },
    {
        name: "Order History",
        href: "/my-account/orders",
        iconSrc: "/admin/Group.png",
    },
    {
        name: "Shopping Cart",
        href: "/cart",
        iconSrc: "/admin/Group (1).png",
    },
    {
        name: "Settings",
        href: "/my-account/settings",
        iconSrc: "/admin/Vector.png",
    },
    {
        name: "Log-out",
        href: "/logout",
        iconSrc: "/admin/Rectangle.png",
    },
];

const AccountSidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="w-full md:w-64 bg-white rounded-lg shadow-sm border border-border overflow-hidden h-fit">
            <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">Navigation</h2>
            </div>
            <nav className="flex flex-col">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors hover:bg-muted/50",
                                isActive
                                    ? "bg-muted text-foreground border-l-4 border-primary"
                                    : "text-muted-foreground border-l-4 border-transparent"
                            )}
                        >
                            <div className="relative h-5 w-5">
                                <Image
                                    src={item.iconSrc}
                                    alt={item.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
};

export default AccountSidebar;
