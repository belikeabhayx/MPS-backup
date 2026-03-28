import ProductCard from '@/components/category/ProductCard';
import Pagination from '@/components/listing/Pagination';
import SortDropdown from '@/components/listing/SortDropdown';
import { fetchProducts, AttributeFilter } from '@/lib/api/products';
import DOMPurify from 'isomorphic-dompurify';
import parse from 'html-react-parser';

export async function ProductGridFetcher({
    search, page, PER_PAGE, categoryId, brandId, minPrice, maxPrice, orderBy, order, attributeFilters, lang, isInvalidSlug, dict
}: {
    search: string; page: number; PER_PAGE: number; categoryId?: number; brandId?: number; minPrice?: number; maxPrice?: number;
    orderBy: 'date' | 'price' | 'popularity' | 'rating'; order: 'asc' | 'desc'; attributeFilters: AttributeFilter[]; lang: string; isInvalidSlug: boolean; /* eslint-disable-next-line @typescript-eslint/no-explicit-any */ dict: any;
}) {
    let productsData: { products: any[]; totalPages: number; total: number };
    let debugGridInfo = "";
    try {
        productsData = await (isInvalidSlug ? Promise.resolve({ products: [], totalPages: 0, total: 0 }) : fetchProducts(search, page, PER_PAGE, categoryId, brandId, minPrice, maxPrice, orderBy, order, attributeFilters, lang));
        debugGridInfo = "Success, length: " + productsData.products.length;
    } catch (e: any) {
        debugGridInfo = "Error: " + e.message;
        productsData = { products: [], totalPages: 0, total: 0 };
    }


    const { products, totalPages, total: fetchedTotal } = productsData;
    const start = (page - 1) * PER_PAGE + 1;
    const end = Math.min(page * PER_PAGE, fetchedTotal);

    return (
        <>
            <div>{parse(DOMPurify.sanitize(`<!-- PRODUCT_GRID_DEBUG: ${debugGridInfo} -->`))}</div>
            {/* Sort Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                <p className="text-sm text-slate-500 mb-4 md:mb-0 font-satoshi">
                    {dict?.productListing?.showing || "Showing"} {products.length > 0 ? start : 0}–{end} {dict?.productListing?.of || "of"} {fetchedTotal} {dict?.productListing?.results || "results"}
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

            {/* Pagination */}
            <Pagination totalPages={totalPages} />
        </>
    );
}
