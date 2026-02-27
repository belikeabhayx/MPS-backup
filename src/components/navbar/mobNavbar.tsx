"use client";

import React, { useState, useEffect } from "react";
import { Menu, ShoppingCart, Search, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams, useParams } from "next/navigation";
import MobileSidebar from "./MobileSidebar";
import CartIndicator from "./cart-indicator";
import { MenuItem } from "./client-nav-menu";
import LanguageSwitcher from "./language-switcher";

interface Dictionary {
    nav?: {
        searchPlaceholder?: string;
    };
}

interface MobileNavbarProps {
    items?: MenuItem[];
    currentLang?: string;
}

const MobileNavbar = ({ items, currentLang = 'en' }: MobileNavbarProps) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});
    const q = searchParams.get('q');

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    return (
        <div className="relative z-50 w-full bg-white flex flex-col items-center pb-4 pt-4 lg:hidden">
            {/* Top Row: Menu | Logo | Language | Cart */}
            <div className="w-full px-4 flex items-center justify-between">
                {/* Left: Menu & Logo */}
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsSidebarOpen(true)}>
                        <Menu className="w-8 h-8 text-[#2b2f7f]" />
                    </button>
                    <Link href="/">
                        <img
                            src="/logo.png"
                            alt="MPS"
                            className="h-[35px] w-auto object-contain"
                        />
                    </Link>
                </div>

                {/* Right: Language & Cart */}
                <div className="flex items-center gap-4">

                    {/* Language Selector */}
                    <LanguageSwitcher currentLang={currentLang} />

                    <CartIndicator iconClassName="w-7 h-7 text-[#2b2f7f]" />
                </div>
            </div>

            {/* Bottom Row: Search Bar */}
            <div className="w-full px-4 mt-4">
                <form onSubmit={(e) => {
                    e.preventDefault();
                    // Basic validation
                    const form = e.currentTarget;
                    const input = form.elements.namedItem('q') as HTMLInputElement;
                    if (input.value.trim()) {
                        router.push(`/catalogsearch/result/?q=${encodeURIComponent(input.value)}`);
                    }
                }} className="relative w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                    <input
                        type="text"
                        name="q"
                        defaultValue={q || ''}
                        placeholder={dict?.nav?.searchPlaceholder || "Search products"}
                        className="w-full bg-[#FAFAFC] border border-[#F1F1F5] rounded-xl px-12 py-3 text-sm outline-none placeholder:text-[#9A9AB0] focus:border-blue-300"
                    />
                </form>
            </div>

            <MobileSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} items={items} currentLang={currentLang} />
        </div>
    );
};

export default MobileNavbar;