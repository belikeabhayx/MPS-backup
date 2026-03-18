"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Dictionary {
    account?: {
        sidebar?: {
            navigation?: string;
            dashboard?: string;
            orderHistory?: string;
            shoppingCart?: string;
            settings?: string;
            logout?: string;
        };
    };
}

const AccountSidebar = () => {
    const pathname = usePathname();
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.sidebar;

    const sidebarItems = [
        {
            name: t?.dashboard || "Dashboard",
            href: "/my-account",
            iconSrc: "/admin/dashboard 2.png",
        },
        {
            name: t?.orderHistory || "Order History",
            href: "/my-account/orders",
            iconSrc: "/admin/Group.png",
        },
        {
            name: t?.shoppingCart || "Shopping Cart",
            href: "/cart",
            iconSrc: "/admin/Group (1).png",
        },
        // {
        //     name: t?.settings || "Settings",
        //     href: "/my-account/settings",
        //     iconSrc: "/admin/Vector.png",
        // },
        {
            name: t?.logout || "Log-out",
            href: "/logout",
            iconSrc: "/admin/Rectangle.png",
        },
    ];

    return (
        <aside className="w-full md:w-64 bg-white rounded-[8px] shadow-sm border border-border overflow-hidden h-fit">
            <div className="p-4 border-b border-border">
                <h2 className="text-xl font-semibold text-foreground">{t?.navigation || "Navigation"}</h2>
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
                                    ? "bg-muted text-black border-l-4 border-primary"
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
