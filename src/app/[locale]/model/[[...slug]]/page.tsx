import ModelFilterSidebar from '@/app/[locale]/model/[[...slug]]/_components/ModelFilterSidebar'
import ProductCard from '@/components/category/ProductCard'
import Pagination from '@/components/listing/Pagination'
import SortDropdown from '@/components/listing/SortDropdown'
import Review from '@/components/listing/Review'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '@/components/contactUs/ContactUs';
import MobileFilterBar from '@/components/listing/MobileFilterBar';
import Footer from '@/components/footer/homeFooter'
import { fetchProducts } from '@/lib/api/products'
import { fetchBrands, fetchAttributeTerms, fetchAttributeTermBySlug } from '@/lib/actions'

import { getDictionary } from '@/lib/i18n/getDictionary'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'

// Force dynamic rendering for model pages to ensure fresh data
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// Model attribute ID in WooCommerce
const MODEL_ATTRIBUTE_ID = 22;
const MODEL_TAXONOMY = 'pa_model';

interface ModelPageProps {
    params: Promise<{ locale: string; slug?: string[] }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const ModelPage = async (props: ModelPageProps) => {
    const resolvedParams = await props.params;
    const lang = resolvedParams.locale;
    const dict = await getDictionary(lang);
    const resolvedSearchParams = await props.searchParams;
    const page = typeof resolvedSearchParams.page === 'string' ? parseInt(resolvedSearchParams.page) : 1;
    const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
    const brandId = typeof resolvedSearchParams.brand === 'string' ? parseInt(resolvedSearchParams.brand) : undefined;
    const minPrice = typeof resolvedSearchParams.min_price === 'string' ? parseInt(resolvedSearchParams.min_price) : undefined;
    const maxPrice = typeof resolvedSearchParams.max_price === 'string' ? parseInt(resolvedSearchParams.max_price) : undefined;
    const orderBy = (typeof resolvedSearchParams.orderby === 'string' && ['date', 'price', 'popularity', 'rating'].includes(resolvedSearchParams.orderby))
        ? resolvedSearchParams.orderby as 'date' | 'price' | 'popularity' | 'rating'
        : 'date';
    const order = (typeof resolvedSearchParams.order === 'string' && ['asc', 'desc'].includes(resolvedSearchParams.order))
        ? resolvedSearchParams.order as 'asc' | 'desc'
        : 'desc';

    // Fetch model terms (for sidebar and slug resolution)
    const [modelTerms, brands] = await Promise.all([
        fetchAttributeTerms(MODEL_ATTRIBUTE_ID, lang),
        fetchBrands(lang)
    ]);

    // Handle slug for model — use the URL slug directly for filtering
    let currentModel = null;
    let modelSlug: string | undefined;
    if (resolvedParams.slug && resolvedParams.slug.length > 0) {
        modelSlug = resolvedParams.slug[resolvedParams.slug.length - 1];
        // Try to find the model in the terms list for display purposes (name, count)
        currentModel = modelTerms.find(t => t.slug === modelSlug) || null;
        
        // If not in the cached terms, fetch it specifically by slug
        if (!currentModel && modelSlug) {
            currentModel = await fetchAttributeTermBySlug(MODEL_ATTRIBUTE_ID, modelSlug, lang);
        }
    }

    const PER_PAGE = 12;
    // Fetch products with attribute filter
    const productsData = await fetchProducts(
        search, page, PER_PAGE,
        undefined, // no category filter
        brandId, minPrice, maxPrice,
        orderBy, order,
        modelSlug ? [{ 
            attribute: MODEL_TAXONOMY, 
            slug: modelSlug,
            termId: currentModel?.id 
        }] : [],
        lang
    );

    const { products, totalPages, total } = productsData;

    const start = (page - 1) * PER_PAGE + 1;
    const end = Math.min(page * PER_PAGE, total);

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
            <div className="bg-white min-h-screen pb-20 mt-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                        {/* Sidebar */}
                        <div className="hidden lg:block w-72 shrink-0">
                            {/* Breadcrumb */}
                            <div className="container mx-auto px-4 py-4 max-w-7xl">
                                <p className="text-sm text-slate-400 font-satoshi">
                                    Home / Model {modelSlug ? `/ ${currentModel?.name || modelSlug.toUpperCase()}` : ''}
                                </p>
                            </div>
                            <ModelFilterSidebar models={modelTerms} brands={brands} dict={dict} />
                        </div>

                        {/* Main Content */}
                        <div className="flex-1">
                            {/* Header Section */}
                            <div className="mb-10">
                                <h1 className="text-2xl md:text-5xl font-serif text-[#3b4b8c] mb-4 font-medium">
                                    {modelSlug ? `Model ${currentModel?.name || modelSlug.toUpperCase()}` : 'All Models'}
                                </h1>
                                <p className="text-[#00000099] text-sm md:text-lg leading-relaxed font-medium max-w-3xl font-satoshi">
                                    {modelSlug ? `Browse products compatible with model ${currentModel?.name || modelSlug.toUpperCase()}.` : 'Browse our products filtered by engine model number.'}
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
                                <ModelFilterSidebar models={modelTerms} brands={brands} dict={dict} />
                            </MobileFilterBar>

                            {/* Pagination */}
                            <div className='mb-96 md:mb-0'>
                            <Pagination totalPages={totalPages} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Review />
            <div className='hidden md:block'>
                <ContactUs productName={currentModel ? `Model ${currentModel.name}` : 'our products'} />
            </div>
            <div className="hidden md:block">
                <NormalFooter lang={lang} />
            </div>
            <div className="block md:hidden">
                <Footer lang={lang} />
            </div>
        </>
    )
}

export default ModelPage
