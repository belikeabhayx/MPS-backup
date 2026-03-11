"use client"

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import {
    privacyPolicyMapping,
    termsConditionsMapping,
    paymentDeliveryMapping,
    rightOfWithdrawalMapping,
    legalNoticeMapping,
    cookiePolicyMapping,
    aboutUsMapping,
} from '@/lib/i18n-utils';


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
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        import(`@/locales/${locale}.json`)
            .then((mod) => setDict(mod.default))
            .catch(() => import(`@/locales/en.json`).then((mod) => setDict(mod.default)));
    }, [locale]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close dropdown on route change
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    const containerClass = "bg-[#F7F8FB] border border-[#26358626] rounded-lg shadow-sm";
    const headerClass = "text-xs font-medium text-[#00000099] uppercase tracking-wider font-satoshi";
    const linkClass = "font-serif text-[#263586] font-medium text-md";

    const f = dict?.footer;
    const n = dict?.nav;

    const links = [
        { href: privacyPolicyMapping[locale] ?? `/${locale}/privacy-policy`, label: f?.privacyPolicy || "Privacy Policy" },
        { href: termsConditionsMapping[locale] ?? `/${locale}/terms-conditions`, label: f?.termsConditions || "Terms & Conditions" },
        { href: paymentDeliveryMapping[locale] ?? `/${locale}/payment-delivery`, label: f?.paymentDelivery || "Payment & Delivery" },
        { href: rightOfWithdrawalMapping[locale] ?? `/${locale}/right-of-withdrawal`, label: f?.rightOfWithdrawal || "Right of Withdrawal" },
        { href: legalNoticeMapping[locale] ?? `/${locale}/legal-notice`, label: f?.legalNotice || "Legal Notice" },
        { href: cookiePolicyMapping[locale] ?? `/${locale}/cookie-policy`, label: f?.cookiePolicy || "Cookie Policy" },
        { href: aboutUsMapping[locale] ?? `/${locale}/about-us`, label: n?.aboutUs || "About us" },
    ];

    // Find active link by checking if pathname matches exactly or if it matches the path without locale
    const activeLink = links.find(link => 
        pathname === link.href || 
        pathname === link.href.replace(`/${locale}`, '') ||
        (pathname === '/' && link.href === `/${locale}`)
    ) ?? links[0];
    
    const otherLinks = links.filter(link => link.href !== activeLink.href);

    return (
        <>
            {/* ── Desktop sidebar (lg+) ── */}
            <div className={`${containerClass} hidden lg:block w-[241px] p-6`}>
                <h3 className={headerClass}>NAVIGATE</h3>
                <nav className="flex flex-col space-y-3 mt-6">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`${linkClass} py-1 hover:text-[#263586aa] transition-colors ${pathname === link.href ? 'underline font-bold' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>

            {/* ── Mobile dropdown (below lg) ── */}
            <div ref={dropdownRef} className="lg:hidden w-full relative">
                {/* Trigger button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(prev => !prev)}
                    aria-expanded={isOpen}
                    aria-haspopup="listbox"
                    className={`${containerClass} w-full flex items-center justify-between px-4 py-3 text-left`}
                >
                    <div className="flex flex-col gap-0.5">
                        <span className={`${linkClass} font-bold`}>{activeLink.label}</span>
                        <span className={`${headerClass} text-[10px]`}>TAP TO NAVIGATE</span>
                    </div>

                    {/* Chevron */}
                    <div className="bg-[#263586] text-white rounded-full p-1 flex-shrink-0 ml-3">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                        </svg>
                    </div>
                </button>

                {/* Dropdown panel */}
                {isOpen && (
                    <div
                        role="listbox"
                        className="absolute top-full left-0 right-0 mt-1 bg-[#F7F8FB] border border-[#26358626] rounded-lg shadow-md z-50 overflow-hidden"
                    >
                        {/* Always show the active link at the top of the dropdown list */}
                        <Link
                            key={activeLink.href}
                            href={activeLink.href}
                            role="option"
                            aria-selected={true}
                            className={`block px-4 py-3 ${linkClass} bg-[#26358610] font-bold transition-colors`}
                        >
                            {activeLink.label}
                        </Link>

                        {otherLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                role="option"
                                aria-selected={false}
                                className={`block px-4 py-3 ${linkClass} hover:bg-[#26358610] transition-colors border-t border-[#26358614]`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default LegalNavigation;
