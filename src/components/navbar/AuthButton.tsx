"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth, logout } from "@/lib/auth-client";
import { User, LogOut, ChevronDown, LayoutDashboard, Package, MapPin, Settings } from "lucide-react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Skeleton } from "@/components/ui/skeleton";

interface Dictionary {
    account?: {
        auth?: {
            dashboard?: string;
            orders?: string;
            addresses?: string;
            accountDetails?: string;
            signOut?: string;
        };
    };
}

export default function AuthButton() {
    const { user, isPending } = useAuth();
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const params = useParams();
    const pathname = usePathname();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.account?.auth;

    // Close dropdown on outside click
    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    if (isPending) {
        return (
            <div className="flex items-center gap-1">
                <Skeleton className="h-7 w-7 rounded-full" />
                <Skeleton className="h-3 w-3" />
            </div>
        );
    }

    if (!user) {
        return (
            <Link href={`/${lang}/login?callbackUrl=${encodeURIComponent(pathname)}`} className="hover:text-blue-600" aria-label="Sign in">
                <User className="h-5 w-5" />
            </Link>
        );
    }

    const initials = user.displayName
        ? user.displayName.charAt(0).toUpperCase()
        : user.email.charAt(0).toUpperCase();

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors"
                aria-label="User menu"
            >
                <div className="h-7 w-7 rounded-full bg-[#2a3b8f] text-white flex items-center justify-center text-xs font-semibold">
                    {initials}
                </div>
                <ChevronDown className={`h-3 w-3 transition-transform ${open ? "rotate-180" : ""}`} />
            </button>

            {open && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-lg border py-2 z-50">
                    {/* User info */}
                    <div className="px-4 py-2 border-b">
                        <p className="text-sm font-medium text-gray-900 truncate">
                            {user.displayName}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                            {user.email}
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div className="py-1 border-b border-gray-100">
                        <Link
                            href="/my-account"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                            <LayoutDashboard className="h-4 w-4" />
                            {t?.dashboard || "Dashboard"}
                        </Link>
                        <Link
                            href="/my-account/orders"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                            <Package className="h-4 w-4" />
                            {t?.orders || "Orders"}
                        </Link>
                        <Link
                            href="/my-account/edit-address"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                            <MapPin className="h-4 w-4" />
                            {t?.addresses || "Addresses"}
                        </Link>
                        <Link
                            href="/my-account/edit-account"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors"
                        >
                            <Settings className="h-4 w-4" />
                            {t?.accountDetails || "Account Details"}
                        </Link>
                    </div>

                    {/* Sign out */}
                    <button
                        onClick={async () => {
                            await logout();
                            setOpen(false);
                            window.location.href = "/";
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                    >
                        <LogOut className="h-4 w-4" />
                        {t?.signOut || "Sign out"}
                    </button>
                </div>
            )}
        </div>
    );
}
