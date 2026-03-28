import { PartNotFoundCTA } from '@/components/ui/PartNotFoundCTA';
import LegalNavigation from '@/components/legal/LegalNavigation';
import Link from 'next/link';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '../product/[slug]/_components/contactUs';
import Content from './_components/content';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { legalPageMapping } from '@/lib/i18n-utils';

export async function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'de' },
    { locale: 'es' },
    { locale: 'nl' },
  ];
}


const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return {
    title: dict.seo.legal.title,
    description: dict.seo.legal.description,
    keywords: ['privacy policy', 'terms of service', 'marine parts legal', 'data protection'],
    alternates: {
      canonical: `${BASE_URL}${legalPageMapping[locale] ?? legalPageMapping['en']}`,
      languages: {
        'en': `${BASE_URL}${legalPageMapping['en']}`,
        'de': `${BASE_URL}${legalPageMapping['de']}`,
        'nl': `${BASE_URL}${legalPageMapping['nl']}`,
        'es': `${BASE_URL}${legalPageMapping['es']}`,
      }
    },
    openGraph: {
      title: `${dict.seo.legal.title} | MarineSpareParts.com`,
      description: dict.seo.legal.description,
      url: `${BASE_URL}${legalPageMapping[locale] ?? legalPageMapping['en']}`,
    },
    robots: { index: true, follow: false },
  };
}



const LegalPage = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const { locale: currentLang } = await params;
  const menuItems = await getDynamicNavMenu(currentLang);


  return (
    <>
      <div className="hidden md:block">
        <UpperStrip lang={currentLang} />
      </div>
      <Navbar lang={currentLang} />
      <div className="hidden md:block">
        <NavMenu items={menuItems} currentLang={currentLang} />
      </div>


      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8 hidden md:block">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Privacy Policy</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-1 lg:col-span-3 space-y-8">
            <LegalNavigation />

            <div className="hidden lg:block">
              <PartNotFoundCTA className="h-[296px]" />
            </div>
          </div>

          {/* Content */}
          <Content />
        </div>
      </div>
      <div className="block lg:hidden container mx-auto px-4 mb-8">
        <PartNotFoundCTA className="w-full h-auto min-h-[296px]" />
      </div>
      <ContactUs productName="our products" />

      <NormalFooter lang={currentLang} />
    </>
  );
};

export default LegalPage;