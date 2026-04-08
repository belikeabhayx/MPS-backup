import { Suspense } from 'react';
import Breadcrumb from '@/components/listing/Breadcrumb';
import Review from '@/components/listing/Review';
import ContactUs from '@/components/contactUs/ContactUs';
import { fetchCategoryBySlug } from '@/lib/api/categories';
import { AttributeFilter } from '@/lib/api/products';
import JsonLd from '@/components/seo/JsonLd';
import { SidebarSkeleton, ProductGridSkeleton } from './CategoryPageSkeletons';
import { SidebarFetcher, MobileSidebarFetcher } from './SidebarFetcher';
import { ProductGridFetcher } from './ProductGridFetcher';
import { SanitizedHTML } from '@/components/common/SanitizedHTML';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

interface CategoryPageProps {
    params: Promise<{ locale: string; slug?: string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function CategoryContent({
    props,
    lang,
    dict
}: {
    props: CategoryPageProps,
    lang: string,
    dict: Record<string, any>
}) {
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

    const parseNumber = (val: string | string[] | undefined) => {
        if (typeof val === 'string') {
            const parsed = parseInt(val, 10);
            return isNaN(parsed) ? undefined : parsed;
        }
        return undefined;
    };

    // Use path-based page first, then fallback to query param
    const page = pathPage !== 1 ? pathPage : (parseNumber(resolvedSearchParams.page) || 1);
    const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
    let queryCategoryId = parseNumber(resolvedSearchParams.category);
    let querySubcatId = parseNumber(resolvedSearchParams.subcat);
    const brandId = parseNumber(resolvedSearchParams.brand);
    const minPrice = parseNumber(resolvedSearchParams.min_price);
    const maxPrice = parseNumber(resolvedSearchParams.max_price);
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

    const appliedFilters = {
        subcatId: querySubcatId,
        brandId,
        attr_pa_condition: attrConditionSlug,
        attr_pa_model: attrModelSlug,
        attr_pa_oem_or_aftermarket: attrOemSlug
    };

    let currentCategory = null;
    let isInvalidSlug = false;
    let fallbackCategoryName = dict?.productListing?.allProducts || 'All Products';

    if (actualSlug && actualSlug.length > 0) {
        const categorySlug = actualSlug[actualSlug.length - 1];
        fallbackCategoryName = categorySlug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

        currentCategory = await fetchCategoryBySlug(categorySlug, lang);

        if (!currentCategory) {
            isInvalidSlug = true;
        }
    }

    let effectiveSidebarCategoryId = currentCategory?.id || queryCategoryId;
    let effectiveGridCategoryId = querySubcatId || queryCategoryId || currentCategory?.id;

    const categoryName = currentCategory ? currentCategory.name : fallbackCategoryName;
    
    // Use translated strings from dict
    const allProductsLabel = dict?.productListing?.allProducts || "All Products";
    const defaultDescription = dict?.productListing?.defaultDescription || "Browse our comprehensive collection of marine parts and accessories.";
    const categoryDescriptionTemplate = dict?.productListing?.categoryDescription || "Browse our selection of {{category}}.";
    
    let categoryDescription = '';
    if (currentCategory && currentCategory.description) {
        categoryDescription = currentCategory.description;
    } else {
        categoryDescription = currentCategory 
            ? categoryDescriptionTemplate.replace('{{category}}', currentCategory.name)
            : fallbackCategoryName === allProductsLabel
                ? defaultDescription
                : categoryDescriptionTemplate.replace('{{category}}', fallbackCategoryName);
    }

    const sanitizedCategoryName = categoryName;
    const sanitizedCategoryDescription = categoryDescription;

    const PER_PAGE = 12;

    return (
        <>
            <JsonLd data={{
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
                    { '@type': 'ListItem', position: 2, name: 'Products', item: `${BASE_URL}/product-category` },
                    ...(currentCategory ? [{ '@type': 'ListItem', position: 3, name: currentCategory.name.replace(/<[^>]*>?/gm, ''), item: `${BASE_URL}/product-category/${currentCategory.slug}` }] : []),
                ],
            }} />

            <div className="bg-white min-h-screen pb-20 mt-10 lg:mt-12 xl:mt-10 mb-[350px] md:mb-0">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                        {/* Sidebar */}
                        <div className="hidden lg:block w-72 shrink-0">
                            <div className="pl-5">
                                <Breadcrumb currentCategory={currentCategory} />
                            </div>
                            <Suspense fallback={<SidebarSkeleton />}>
                                <SidebarFetcher categoryId={effectiveSidebarCategoryId} enCategoryId={(currentCategory as any)?.translations?.en} lang={lang} dict={dict} appliedFilters={appliedFilters} />
                            </Suspense>
                        </div>

                        {/* Main Content */}
                        <div className="flex-1">
                            {/* Header Section */}
                            <div className="mb-10">
                                <SanitizedHTML 
                                    tag="h1"
                                    className="text-2xl md:text-5xl font-serif text-[#3b4b8c] mb-4 font-medium"
                                    content={sanitizedCategoryName}
                                />
                                <SanitizedHTML 
                                    tag="p"
                                    className="text-[#00000099] text-sm md:text-lg leading-relaxed font-medium max-w-3xl font-satoshi"
                                    content={sanitizedCategoryDescription}
                                />
                            </div>

                            <Suspense fallback={<ProductGridSkeleton />}>
                                <ProductGridFetcher
                                    search={search} page={page} PER_PAGE={PER_PAGE} categoryId={effectiveGridCategoryId}
                                    brandId={brandId} minPrice={minPrice} maxPrice={maxPrice} orderBy={orderBy}
                                    order={order} attributeFilters={attributeFilters} lang={lang}
                                    isInvalidSlug={isInvalidSlug} dict={dict}
                                />
                            </Suspense>

                            <MobileSidebarFetcher categoryId={effectiveSidebarCategoryId} enCategoryId={(currentCategory as any)?.translations?.en} lang={lang} dict={dict} appliedFilters={appliedFilters} />
                        </div>
                    </div>
                </div>
            </div>
            <Review extraDescription={currentCategory?.extra_category_description} />
            <div className='hidden md:block'>
                <ContactUs productName={currentCategory ? currentCategory.name.replace(/<[^>]*>?/gm, '') : 'our products'} />
            </div>
        </>
    );
}

export function CategoryErrorBoundary() {
    return (
        <div className="bg-white min-h-screen pb-20 mt-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="py-20 text-center">
                    <h1 className="text-2xl font-serif text-gray-800 mb-4">Something went wrong</h1>
                    <p className="text-gray-600">We&apos;re unable to load the products right now. Please try again later.</p>
                </div>
            </div>
        </div>
    );
}
