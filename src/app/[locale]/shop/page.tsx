
import FilterSidebar from '@/components/listing/FilterSidebar'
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
import { fetchProducts, fetchCollectionData, fetchCategoryAttributeCounts } from '@/lib/api/products'
import { fetchCategories } from '@/lib/api/categories'
import { AttributeFilter } from '@/lib/api/products'
import { getLanguage } from '@/lib/api/language'
import { getDictionary } from '@/lib/i18n/getDictionary'
import { getDynamicNavMenu } from '@/components/navbar/nav-utils'

interface ShopPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const ShopPage = async (props: ShopPageProps) => {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    const resolvedSearchParams = await props.searchParams;
    const page = typeof resolvedSearchParams.page === 'string' ? parseInt(resolvedSearchParams.page) : 1;
    const search = typeof resolvedSearchParams.search === 'string' ? resolvedSearchParams.search : '';
    const categoryId = typeof resolvedSearchParams.category === 'string' ? parseInt(resolvedSearchParams.category) : undefined;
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

    const PER_PAGE = 12;
    // Fetch data in parallel
    const [productsData, categories, categoryData, priceRange] = await Promise.all([
        fetchProducts(search, page, PER_PAGE, categoryId, brandId, minPrice, maxPrice, orderBy, order, attributeFilters, lang),
        fetchCategories(lang),
        fetchCategoryAttributeCounts(categoryId, lang),
        fetchCollectionData(categoryId, lang)
    ]);

    // Extract per-taxonomy attribute terms and brands with category-specific counts
    const conditionTerms = categoryData.attributes.get('pa_condition') || [];
    const modelTerms = categoryData.attributes.get('pa_model') || [];
    const oemTerms = categoryData.attributes.get('pa_oem-or-aftermarket') || [];
    const brands = categoryData.brands;

    const { products, totalPages, total } = productsData;

    const start = (page - 1) * PER_PAGE + 1;
    const end = Math.min(page * PER_PAGE, total);

    const menuItems = await getDynamicNavMenu(lang);

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={lang} />
            </div>
            <div className="bg-white min-h-screen pb-20 mt-10">
                <div className="container mx-auto px-4 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

                        {/* Sidebar */}
                        <div className="hidden lg:block w-72 shrink-0">
                            <div className="container mx-auto px-4 py-4 max-w-7xl">
                                <p className="text-sm text-slate-400 font-satoshi">
                                    Home / Shop
                                </p>
                            </div>
                            <FilterSidebar
                                categories={categories}
                                brands={brands}
                                subcategories={[]} // No active category, so no subcategories specific to it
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
                                    Shop
                                </h1>
                                <p className="text-[#00000099] text-sm md:text-lg leading-relaxed font-medium max-w-3xl font-satoshi">
                                    Browse our comprehensive collection of marine parts and accessories.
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
                                    subcategories={[]}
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
                <ContactUs productName="our products" />
            </div>
            <div className="hidden md:block">
                <NormalFooter />
            </div>
            <div className="block md:hidden">
                <Footer />
            </div>
        </>
    )
}

export default ShopPage
