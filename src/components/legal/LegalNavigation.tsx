"use client"

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';

interface Dictionary {
    footer?: {
        privacyPolicy?: string;
        termsConditions?: string;
        paymentDelivery?: string;
        rightOfWithdrawal?: string;
        legalNotice?: string;
        cookiePolicy?: string;
    };
    nav?: {
        aboutUs?: string;
    };
}

const LegalNavigation = () => {
    const pathname = usePathname();
    const params = useParams();
    const locale = (params?.locale as string) || 'en';
    const [isOpen, setIsOpen] = useState(false);
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${locale}.json`)
            .then((mod) => setDict(mod.default))
            .catch(() => import(`@/locales/en.json`).then((mod) => setDict(mod.default)));
    }, [locale]);

    // Styling from original sidebar
    const containerClass = "bg-[#F7F8FB] border border-[#26358626] rounded-lg p-6 shadow-sm";
    const headerClass = "text-xs font-medium text-[#00000099] uppercase tracking-wider font-satoshi";
    const linkContainerClass = "flex flex-col space-y-3 font-serif text-[#263586] font-medium text-md mt-6";

    const f = dict?.footer;
    const n = dict?.nav;

    const links = [
        { href: `/${locale}/privacy-policy`, label: f?.privacyPolicy || "Privacy Policy" },
        { href: `/${locale}/terms-conditions`, label: f?.termsConditions || "Terms & Conditions" },
        { href: `/${locale}/payment-delivery`, label: f?.paymentDelivery || "Payment & Delivery" },
        { href: `/${locale}/right-of-withdrawal`, label: f?.rightOfWithdrawal || "Right of Withdrawal" },
        { href: `/${locale}/legal-notice`, label: f?.legalNotice || "Legal Notice" },
        { href: `/${locale}/cookie-policy`, label: f?.cookiePolicy || "Cookie Policy" },
        { href: `/${locale}/about-us`, label: n?.aboutUs || "About us" },
    ];

    const activeLink = links.find(link => link.href === pathname) || links[0];

    return (
        <>
            {/* Mobile Title - Outside Box */}
            <h3 className={`${headerClass} lg:hidden mb-3`}>NAVIGATE</h3>

            <div className={`${containerClass} w-full lg:w-[241px] lg:h-auto min-h-[296px]`}>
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
                        <Link key={link.label} href={link.href} className={`py-1 hover:text-[#263586aa] transition-colors ${pathname === link.href ? 'underline font-bold' : ''}`}>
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
