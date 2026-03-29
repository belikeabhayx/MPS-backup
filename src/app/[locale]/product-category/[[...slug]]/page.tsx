import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from '@/components/footer/footer';
import Footer from '@/components/footer/homeFooter';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { productCategoryMapping, translateCategoryHref } from '@/lib/i18n-utils';
import { Suspense } from 'react';
import FallbackSkeleton from './fallback';
import { fetchCategoryBySlug } from '@/lib/api/categories';
import { CategoryContent, CategoryErrorBoundary } from './_components/CategoryContent';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

interface CategoryPageProps {
    params: Promise<{ locale: string; slug?: string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata(props: CategoryPageProps): Promise<Metadata> {
    const resolvedParams = await props.params;
    let categoryName = 'All Products';
    let categorySlug = '';
    let categoryDescription = 'Browse our comprehensive collection of marine spare parts, engine filters, hydraulic components, and more.';

    // Check for page segment in slug
    let actualSlug = resolvedParams.slug;
    if (resolvedParams.slug && resolvedParams.slug.length > 0) {
        const lastSegment = resolvedParams.slug[resolvedParams.slug.length - 1];
        const secondLastSegment = resolvedParams.slug.length >= 2 ? resolvedParams.slug[resolvedParams.slug.length - 2] : null;

        if (lastSegment === 'page' && secondLastSegment) {
            // Pattern: /product-category/some-category/2/page
            actualSlug = resolvedParams.slug.slice(0, -2);
        } else if (secondLastSegment === 'page' && lastSegment.match(/^\\d+$/)) {
            // Pattern: /product-category/some-category/page/2
            actualSlug = resolvedParams.slug.slice(0, -2);
        }
    }

    if (actualSlug && actualSlug.length > 0) {
        const lang = resolvedParams.locale;
        categorySlug = actualSlug[actualSlug.length - 1];
        const category = await fetchCategoryBySlug(categorySlug, lang);
        if (category) {
            categoryName = category.name.replace(/<[^>]*>?/gm, '');
            categoryDescription = category.description
                ? category.description.replace(/<[^>]*>?/gm, '').slice(0, 160)
                : `Shop ${categoryName} — premium marine spare parts and components at MarineSpareParts.com.`;
        } else {
            categoryName = categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            categoryDescription = `Shop ${categoryName} — premium marine spare parts and components at MarineSpareParts.com.`;
        }
    }

    const lang = resolvedParams.locale;
    const fullRelativeSlug = actualSlug ? actualSlug.join('/') : '';
    const langPrefix = productCategoryMapping[lang] || productCategoryMapping.en;

    // The current localized path (without page segment)
    const localizedPath = fullRelativeSlug ? `${langPrefix}/${fullRelativeSlug}` : langPrefix;
    const canonicalUrl = `${BASE_URL}${localizedPath}`;

    // Generate alternates
    const languages: Record<string, string> = {};
    const supportedLocales = ['en', 'de', 'es', 'nl'];

    for (const l of supportedLocales) {
        languages[l] = `${BASE_URL}${translateCategoryHref(localizedPath, l)}`;
    }

    return {
        title: categoryName,
        description: categoryDescription,
        keywords: [categoryName, 'marine spare parts', 'marine parts category', 'buy marine parts'],
        alternates: {
            canonical: canonicalUrl,
            languages: languages
        },
        openGraph: {
            title: `${categoryName} | MarineSpareParts.com`,
            description: categoryDescription,
            url: canonicalUrl,
            type: 'website',
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: `${categoryName} — MarineSpareParts.com` }],
            siteName: 'MarineSpareParts.com',
        },
        twitter: {
            card: 'summary_large_image',
            title: `${categoryName} | MarineSpareParts.com`,
            description: categoryDescription,
        },
    };
}

export default async function CategoryPage(props: CategoryPageProps) {
    const resolvedParams = await props.params;
    const lang = resolvedParams.locale;
    const dict = await getDictionary(lang);
    const menuItems = await getDynamicNavMenu(lang);

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip lang={lang} />
            </div>
            <Navbar lang={lang} />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={lang} />
            </div>

            <Suspense fallback={<FallbackSkeleton />}>
                {/* Adding try/catch structure as a separate component wrapper if desired, but typical next.js is to use error.tsx. 
                    However keeping the previous logic of displaying an inline error message for resiliency */}
                <CategoryContentWrapper props={props} lang={lang} dict={dict} />
            </Suspense>

            <div className="hidden md:block">
                <NormalFooter lang={lang} />
            </div>
            <div className="block md:hidden">
                <Footer lang={lang} />
            </div>
        </>
    );
}

async function CategoryContentWrapper({ props, lang, dict }: { props: CategoryPageProps, lang: string, /* eslint-disable-next-line @typescript-eslint/no-explicit-any */ dict: any }) {
    try {
        return <CategoryContent props={props} lang={lang} dict={dict} />;
    } catch (error) {
        console.error('Error in CategoryContent:', error);
        return <CategoryErrorBoundary />;
    }
}
