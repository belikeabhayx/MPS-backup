import React, { Suspense } from 'react';
import SearchResultsClient from './client';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '@/components/contactUs/ContactUs';
import Footer from '@/components/footer/homeFooter';

export default function SearchResultPage() {
    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>

            <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center">Loading search results...</div>}>
                <SearchResultsClient />
            </Suspense>

            <div className='hidden md:block'>
                <ContactUs productName="our products" />
            </div>
            <div className="hidden md:block">
                <NormalFooter />
            </div>
            <div className="block md:hidden">
                <Footer />
            </div>
        </>
    );
}
