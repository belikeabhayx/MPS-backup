import type { Metadata } from "next";
import { getDictionary } from '@/lib/i18n/getDictionary';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const dict = await getDictionary(locale);

    return {
        title: dict.seo.catalogsearch.title,
        description: dict.seo.catalogsearch.description,
        robots: { index: false, follow: true },
        alternates: {
            canonical: `${BASE_URL}/${locale}/catalogsearch/result`,
            languages: {
                'en': `${BASE_URL}/en/catalogsearch/result`,
                'de': `${BASE_URL}/de/catalogsearch/result`,
                'nl': `${BASE_URL}/nl/catalogsearch/result`,
                'es': `${BASE_URL}/es/catalogsearch/result`,
            }
        },
        openGraph: {
            title: `${dict.seo.catalogsearch.title} | MarineSpareParts.com`,
            description: dict.seo.catalogsearch.description,
            url: `${BASE_URL}/${locale}/catalogsearch/result`,
        },
    };
}

export default function CatalogSearchLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
