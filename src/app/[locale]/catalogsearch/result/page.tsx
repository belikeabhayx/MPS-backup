import React, { Suspense } from 'react';
import SearchResultsClient from './client';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '@/components/contactUs/ContactUs';
import Footer from '@/components/footer/homeFooter';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';

export default async function SearchResultPage() {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>

            <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center">Loading search results...</div>}>
                <SearchResultsClient />
            </Suspense>

            {/* desktop */}
            <div className='hidden md:block'>
                <ContactUs productName="our products" />
            </div>
            <div className="hidden md:block">
                <NormalFooter />
            </div>
            {/* mobile */}
            <div className="block md:hidden mt-80">
                <Footer />
            </div>
        </>
    );
}
