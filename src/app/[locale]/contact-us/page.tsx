import Navbar from '@/components/navbar/navbar'
import ContactUsPage from './_components/contactUs'
import NavMenu from '@/components/navbar/client-nav-menu'
import NormalFooter from '@/components/footer/footer'
import { MapSection } from './_components/map'
import UpperStrip from "@/components/navbar/upperStrip";
import TestiCard from './_components/testiCard'
import Check from './_components/check'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { contactUsMapping } from '@/lib/i18n-utils'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const dict = await getDictionary(locale);

    return {
        title: dict.seo.contactUs.title,
        description: dict.seo.contactUs.description,
        keywords: ['contact marine parts', 'marine parts support', 'marine spare parts enquiry'],
        alternates: {
            canonical: `${BASE_URL}${contactUsMapping[locale] ?? contactUsMapping['en']}`,
            languages: {
                'en': `${BASE_URL}${contactUsMapping['en']}`,
                'de': `${BASE_URL}${contactUsMapping['de']}`,
                'nl': `${BASE_URL}${contactUsMapping['nl']}`,
                'es': `${BASE_URL}${contactUsMapping['es']}`,
            }
        },
        openGraph: {
            title: `${dict.seo.contactUs.title} | MarineSpareParts.com`,
            description: dict.seo.contactUs.description,
            url: `${BASE_URL}${contactUsMapping[locale] ?? contactUsMapping['en']}`,
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Contact MarineSpareParts.com' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${dict.seo.contactUs.title} | MarineSpareParts.com`,
            description: dict.seo.contactUs.description,
        },
    };
}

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

export async function generateStaticParams() {
    return [
        { locale: 'en' },
        { locale: 'de' },
        { locale: 'es' },
        { locale: 'nl' },
    ];
}

const page = async ({ params }: { params: Promise<{ locale: string }> }) => {
    const { locale: currentLang } = await params;
    const menuItems = await getDynamicNavMenu(currentLang);

    return (
        <div>
            <JsonLd data={localBusinessSchema} />
            <div className="hidden md:block">
                <UpperStrip lang={currentLang} />
            </div>
            <Navbar lang={currentLang} />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>
            <ContactUsPage lang={currentLang} />
            <TestiCard lang={currentLang} />
            <div className='bg-[#F7F8FB]'> <MapSection lang={currentLang} /></div>
            <Check lang={currentLang} />
            <NormalFooter lang={currentLang} />
        </div>
    )
}

export default page
