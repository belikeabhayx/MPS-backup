"use client";

import React, { useState } from "react";
import { Menu, ShoppingCart, Search, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import MobileSidebar from "./MobileSidebar";

const MobileNavbar = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const q = searchParams.get('q');

    return (
        <div className="w-full bg-white flex flex-col items-center pb-4 pt-4 md:hidden">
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
                    <div className="flex items-center gap-2 bg-[#F3F5FC] px-3 py-1.5 rounded text-sm text-[#0F0F0F] font-medium">
                        {/* British Flag */}
                        <div className="relative w-5 h-3.5 bg-blue-900 overflow-hidden border border-gray-200">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-full h-[2px] bg-red-600 rotate-12 absolute scale-150"></div>
                                <div className="w-full h-[2px] bg-red-600 -rotate-12 absolute scale-150"></div>
                                <div className="w-full h-1 bg-white absolute"></div>
                                <div className="h-full w-1 bg-white absolute"></div>
                                <div className="w-full h-[6px] bg-red-600 absolute"></div>
                                <div className="h-full w-[6px] bg-red-600 absolute"></div>
                            </div>
                        </div>
                        <span>En</span>
                        <ChevronDown className="w-3.5 h-3.5 mt-px" />
                    </div>

                    <button>
                        <ShoppingCart className="w-7 h-7 text-[#2b2f7f]" />
                    </button>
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
                        placeholder="Search products"
                        className="w-full bg-[#FAFAFC] border border-[#F1F1F5] rounded-xl px-12 py-3 text-sm outline-none placeholder:text-[#9A9AB0] focus:border-blue-300"
                    />
                </form>
            </div>

            <MobileSidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        </div>
    );
};

export default MobileNavbar;