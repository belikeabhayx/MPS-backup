import FilterSidebar from '@/components/listing/FilterSidebar'
import Breadcrumb from '@/components/listing/Breadcrumb'
import ProductCard from '@/components/category/ProductCard'
import Pagination from '@/components/listing/Pagination'
import SortDropdown from '@/components/listing/SortDropdown'
import Review from '@/components/listing/Review'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '@/components/contactUs/ContactUs';
import MobileFilterBar from '@/components/listing/MobileFilterBar'
import Footer from '@/components/footer/homeFooter'
import { fetchProducts, fetchCollectionData, fetchCategoryAttributeCounts } from '@/lib/api/products'
import { fetchCategories, fetchCategoryBySlug, fetchSubCategories } from '@/lib/api/categories'
import { AttributeFilter } from '@/lib/api/products'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'
import { productCategoryMapping, translateCategoryHref } from '@/lib/i18n-utils'
import { Suspense } from 'react'
import FallbackSkeleton from './fallback'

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
        if (lastSegment === 'page' && resolvedParams.slug.length >= 2) {
            // Pattern: /product-category/some-category/page/2
            actualSlug = resolvedParams.slug.slice(0, -2);
        }
    }

    if (actualSlug && actualSlug.length > 0) {
        const lang = resolvedParams.locale;
        categorySlug = actualSlug[actualSlug.length - 1];
        const category = await fetchCategoryBySlug(categorySlug, lang);
        if (category) {
            categoryName = category.name;
            categoryDescription = category.description
                ? category.description.replace(/<[^>]*>?/gm, '').slice(0, 160)
                : `Shop ${category.name} — premium marine spare parts and components at MarineSpareParts.com.`;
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



async function CategoryContent({
    props,
    lang,
    dict
}: {
    props: CategoryPageProps,
    lang: string,
    dict: any
}) {
    // Artificial 5s delay removed for production
    // await new Promise(resolve => setTimeout(resolve, 5000));

    try {
        const resolvedParams = await props.params;
        const resolvedSearchParams = await props.searchParams;
        
        // Check if slug contains 'page' segment for path-based pagination
        let pathPage = 1;
        let actualSlug: string[] | undefined = resolvedParams.slug;
        
        if (resolvedParams.slug && resolvedParams.slug.length > 0) {
            const lastSegment = resolvedParams.slug[resolvedParams.slug.length - 1];
            const secondLastSegment = resolvedParams.slug.length >= 2 ? resolvedParams.slug[resolvedParams.slug.length - 2] : null;
            
            if (lastSegment === 'page' && secondLastSegment) {
                // Pattern: /product-category/some-category/2/page (unlikely but handle it)
                const parsedPage = parseInt(secondLastSegment);
                if (!isNaN(parsedPage) && parsedPage >= 1) {
                    pathPage = parsedPage;
                    // Remove page number and 'page' from slug
                    actualSlug = resolvedParams.slug.slice(0, -2);
                }
            } else if (secondLastSegment === 'page' && lastSegment.match(/^\d+$/)) {
                // Pattern: /product-category/some-category/page/2
                const parsedPage = parseInt(lastSegment);
                if (!isNaN(parsedPage) && parsedPage >= 1) {
                    pathPage = parsedPage;
                    // Remove 'page' and page number from slug
                    actualSlug = resolvedParams.slug.slice(0, -2);
                }
            }
        }
        
        // Use path-based page first, then fallback to query param
        const page = pathPage !== 1 ? pathPage : (typeof resolvedSearchParams.page === 'string' ? parseInt(resolvedSearchParams.page) : 1);
        const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
        let categoryId = typeof resolvedSearchParams.category === 'string' ? parseInt(resolvedSearchParams.category) : undefined;
        const brandId = typeof resolvedSearchParams.brand === 'string' ? parseInt(resolvedSearchParams.brand) : undefined;
        const minPrice = typeof resolvedSearchParams.min_price === 'string' ? parseInt(resolvedSearchParams.min_price) : undefined;
        const maxPrice = typeof resolvedSearchParams.max_price === 'string' ? parseInt(resolvedSearchParams.max_price) : undefined;
        const orderBy = (typeof resolvedSearchParams.orderby === 'string' && ['date', 'price', 'popularity', 'rating'].includes(resolvedSearchParams.orderby))
            ? resolvedSearchParams.orderby as 'date' | 'price' | 'popularity' | 'rating'
            : 'date';
        const order = (typeof resolvedSearchParams.order === 'string' && ['asc', 'desc'].includes(resolvedSearchParams.order))
            ? resolvedSearchParams.order as 'asc' | 'desc'
            : 'desc';

        // Parse attribute filter search params
        const attrConditionSlug = typeof resolvedSearchParams['attr_pa_condition'] === 'string' ? resolvedSearchParams['attr_pa_condition'] : undefined;
        const attrModelSlug = typeof resolvedSearchParams['attr_pa_model'] === 'string' ? resolvedSearchParams['attr_pa_model'] : undefined;
        const attrOemSlug = typeof resolvedSearchParams['attr_pa_oem-or-aftermarket'] === 'string' ? resolvedSearchParams['attr_pa_oem-or-aftermarket'] : undefined;

        // Build attribute filters array for the API
        const attributeFilters: AttributeFilter[] = [];
        if (attrConditionSlug) {
            attributeFilters.push({ attribute: 'pa_condition', slug: attrConditionSlug });
        }
        if (attrModelSlug) {
            attributeFilters.push({ attribute: 'pa_model', slug: attrModelSlug });
        }
        if (attrOemSlug) {
            attributeFilters.push({ attribute: 'pa_oem-or-aftermarket', slug: attrOemSlug });
        }

        // Handle slug for category
        let currentCategory = null;
        let isInvalidSlug = false;
        let fallbackCategoryName = 'All Products';
        if (actualSlug && actualSlug.length > 0) {
            const categorySlug = actualSlug[actualSlug.length - 1];
            fallbackCategoryName = categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
            currentCategory = await fetchCategoryBySlug(categorySlug, lang);
            if (currentCategory) {
                categoryId = currentCategory.id;
            } else {
                isInvalidSlug = true;
            }
        }

        const PER_PAGE = 12;
        // Fetch data in parallel
        let productsData: { products: any[]; totalPages: number; total: number };
        let categories: any[];
        let categoryData: { attributes: Record<string, any[]>; brands: any[] };
        let subcategories: any[];
        let priceRange: { minPrice: number; maxPrice: number };

        try {
            const results = await Promise.all([
                isInvalidSlug ? Promise.resolve({ products: [], totalPages: 0, total: 0 }) : fetchProducts(search, page, PER_PAGE, categoryId, brandId, minPrice, maxPrice, orderBy, order, attributeFilters, lang),
                fetchCategories(lang),
                fetchCategoryAttributeCounts(categoryId, lang),
                currentCategory ? fetchSubCategories(currentCategory.id, lang) : Promise.resolve([]),
                fetchCollectionData(categoryId, lang)
            ]);

            productsData = results[0] as { products: any[]; totalPages: number; total: number };
            categories = results[1] as any[];
            categoryData = results[2] as { attributes: Record<string, any[]>; brands: any[] };
            subcategories = results[3] as any[];
            priceRange = results[4] as { minPrice: number; maxPrice: number };
        } catch (error) {
            console.error("Error fetching data:", error);
            // Return fallback data
            productsData = { products: [], totalPages: 0, total: 0 };
            categories = [];
            categoryData = { attributes: {}, brands: [] };
            subcategories = [];
            priceRange = { minPrice: 0, maxPrice: 2000 };
        }

        // Extract per-taxonomy attribute terms and brands with category-specific counts
        const conditionTerms = categoryData?.attributes?.['pa_condition'] || [];
        const modelTerms = categoryData?.attributes?.['pa_model'] || [];
        const oemTerms = categoryData?.attributes?.['pa_oem-or-aftermarket'] || [];
        const brands = categoryData?.brands || [];

        const { products, totalPages, total } = productsData;

        const start = (page - 1) * PER_PAGE + 1;
        const end = Math.min(page * PER_PAGE, total);

        return (
            <>
                <JsonLd data={{
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: [
                        { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
                        { '@type': 'ListItem', position: 2, name: 'Products', item: `${BASE_URL}/product-category` },
                        ...(currentCategory ? [{ '@type': 'ListItem', position: 3, name: currentCategory.name, item: `${BASE_URL}/product-category/${currentCategory.slug}` }] : []),
                    ],
                }} />

                <div className="bg-white min-h-screen pb-20 mt-10 mb-[350px] md:mb-0">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                            {/* Sidebar */}
                            <div className="hidden lg:block w-72 shrink-0">
                                <Breadcrumb currentCategory={currentCategory} />
                                <FilterSidebar
                                    categories={categories}
                                    brands={brands}
                                    subcategories={subcategories}
                                    conditions={conditionTerms}
                                    models={modelTerms}
                                    oemTypes={oemTerms}
                                    priceRange={priceRange}
                                    dict={dict}
                                />
                            </div>

                            {/* Main Content */}
                            <div className="flex-1">
                                {/* Header Section */}
                                <div className="mb-10">
                                    <h1 className="text-2xl md:text-5xl font-serif text-[#3b4b8c] mb-4 font-medium">
                                        {currentCategory ? currentCategory.name : fallbackCategoryName}
                                    </h1>
                                    <p className="text-[#00000099] text-sm md:text-lg leading-relaxed font-medium max-w-3xl font-satoshi">
                                        {currentCategory ? `Browse our selection of ${currentCategory.name}.` : fallbackCategoryName === 'All Products' ? 'Browse our comprehensive collection of marine parts and accessories.' : `Browse our selection of ${fallbackCategoryName}.`}
                                    </p>
                                </div>

                                {/* Sort Controls */}
                                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                                    <p className="text-sm text-slate-500 mb-4 md:mb-0 font-satoshi">
                                        {dict?.productListing?.showing || "Showing"} {products.length > 0 ? start : 0}–{end} {dict?.productListing?.of || "of"} {total} {dict?.productListing?.results || "results"}
                                    </p>
                                    <SortDropdown dict={dict} />
                                </div>

                                {/* Product Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                                    {products.length > 0 ? (
                                        products.map((product) => (
                                            <ProductCard key={product.id} {...product} />
                                        ))
                                    ) : (
                                        <div className="col-span-full py-10 text-center text-slate-500">
                                            {dict?.productListing?.noProducts || "No products were found matching your selection."}
                                        </div>
                                    )}
                                </div>

                                <MobileFilterBar>
                                    <FilterSidebar
                                        categories={categories}
                                        brands={brands}
                                        subcategories={subcategories}
                                        conditions={conditionTerms}
                                        models={modelTerms}
                                        oemTypes={oemTerms}
                                        priceRange={priceRange}
                                        dict={dict}
                                    />
                                </MobileFilterBar>

                                {/* Pagination */}
                                <Pagination totalPages={totalPages} />
                            </div>
                        </div>
                    </div>
                </div>
                <Review />
                <div className='hidden md:block'>
                    <ContactUs productName={currentCategory ? currentCategory.name : 'our products'} />
                </div>
            </>
        )
    } catch (error) {
        console.error('Error in CategoryContent:', error);
        return (
            <div className="bg-white min-h-screen pb-20 mt-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="py-20 text-center">
                        <h1 className="text-2xl font-serif text-gray-800 mb-4">Something went wrong</h1>
                        <p className="text-gray-600">We're unable to load the products right now. Please try again later.</p>
                    </div>
                </div>
            </div>
        );
    }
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
                <CategoryContent props={props} lang={lang} dict={dict} />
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
