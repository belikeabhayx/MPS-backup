"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LegalNavigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    // Styling from original sidebar
    const containerClass = "bg-[#F7F8FB] border border-[#26358626] rounded-lg p-6 shadow-sm";
    const headerClass = "text-xs font-medium text-[#00000099] uppercase tracking-wider font-satoshi";
    const linkContainerClass = "flex flex-col space-y-3 font-serif text-[#263586] font-medium text-md mt-6";

    const links = [
        { href: "/legal-page", label: "Privacy Policy" },
        { href: "#", label: "About us" },
        { href: "#", label: "Cookie policy" },
        { href: "#", label: "Payment & delivery" },
    ];

    const activeLink = links.find(link => link.href === pathname) || links[0];

    return (
        <>
            {/* Mobile Title - Outside Box */}
            <h3 className={`${headerClass} lg:hidden mb-3`}>NAVIGATE</h3>

            <div className={`${containerClass} w-full lg:w-[241px] lg:h-[296px]`}>
                <div
                    className="flex justify-between items-center cursor-pointer lg:cursor-default"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {/* Desktop Title - Inside Box */}
                    <h3 className={`${headerClass} hidden lg:block`}>NAVIGATE</h3>

                    {/* Mobile Trigger Text - Active Page */}
                    <span className="lg:hidden font-serif text-[#263586] font-medium text-md">
                        {activeLink.label}
                    </span>

                    {/* Mobile Dropdown Icon */}
                    <div className="bg-[#263586] text-white rounded-full p-1 lg:hidden">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                    </div>
                </div>

                {/* Desktop Navigation (Always visible) */}
                <nav className={`${linkContainerClass} hidden lg:flex`}>
                    {links.map((link) => (
                        <Link key={link.label} href={link.href} className="py-1 hover:text-[#263586aa] transition-colors">
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Navigation (Dropdown) */}
                {isOpen && (
                    <nav className={`${linkContainerClass} lg:hidden pb-2`}>
                        {links.filter(link => link.href !== activeLink.href).map((link) => (
                            <Link key={link.label} href={link.href} className="py-1 hover:text-[#263586aa] transition-colors">
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                )}
            </div>
        </>
    );
};

export default LegalNavigation;
