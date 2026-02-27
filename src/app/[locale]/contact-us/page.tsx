import Navbar from '@/components/navbar/navbar'
import ContactUsPage from './_components/contactUs'
import NavMenu from '@/components/navbar/client-nav-menu'
import NormalFooter from '@/components/footer/footer'
import { MapSection } from './_components/map'
import UpperStrip from "@/components/navbar/upperStrip";
import TestiCard from './_components/testiCard'
import Check from './_components/check'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'
import { getLanguage } from '@/lib/api/language'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export const metadata: Metadata = {
    title: 'Contact Us',
    description:
        'Get in touch with MarineSpareParts.com. Contact our team for queries about marine spare parts, engine filters, hydraulic components, and worldwide shipping.',
    keywords: ['contact marine parts', 'marine parts support', 'marine spare parts enquiry'],
    alternates: { canonical: `${BASE_URL}/contact-us` },
    openGraph: {
        title: 'Contact Us | MarineSpareParts.com',
        description: 'Reach out to our team for expert marine spare parts advice and support.',
        url: `${BASE_URL}/contact-us`,
        images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Contact MarineSpareParts.com' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Contact Us | MarineSpareParts.com',
        description: 'Get expert advice and support on marine spare parts.',
    },
};

const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: 'MarineSpareParts.com',
    url: BASE_URL,
    image: `${BASE_URL}/og-image.jpg`,
    description: 'Premium marine spare parts supplier offering worldwide shipping.',
    contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        url: `${BASE_URL}/contact-us`,
        availableLanguage: ['English'],
    },
};

const page = async () => {
    const currentLang = await getLanguage();
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <div>
            <JsonLd data={localBusinessSchema} />
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>
            <ContactUsPage />
            <TestiCard />
            <div className='bg-[#F7F8FB]'> <MapSection /></div>
            <Check />
            <NormalFooter />
        </div>
    )
}

export default page
