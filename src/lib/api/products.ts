import { StoreProduct, ProductResult, ProductResponse } from './types';
import { WC_STORE_URL, WC_API_BASE, getWcAuthHeader } from './config';
import { resolveLanguage } from './language';
import { fetchCategories } from './categories';

// ─── WooCommerce v3 REST API product type ────────────────────────────────────

interface WcV3Product {
    id: number;
    name: string;
    slug: string;
    permalink: string;
    description: string;
    short_description: string;
    sku: string;
    price: string;           // e.g. "14.95" (actual currency, not minor units)
    regular_price: string;
    sale_price: string;
    on_sale: boolean;
    stock_status: 'instock' | 'outofstock' | 'onbackorder';
    stock_quantity: number | null;
    images: Array<{ id: number; src: string; name: string; alt: string }>;
    categories: Array<{ id: number; name: string; slug: string; link: string }>;
    brands?: Array<{ id: number; name: string; slug: string; link?: string }>;
    attributes: Array<{
        id: number;
        name: string;        // Display name, e.g. "Condition"
        slug: string;        // Taxonomy, e.g. "pa_condition"
        position: number;
        visible: boolean;
        variation: boolean;
        options: string[];   // Term names, e.g. ["New"]
        option_ids: number[]; // Term IDs — use for slug lookup
    }>;
}

// Known attribute IDs for sidebar filters
const SIDEBAR_ATTR_IDS = [14, 22, 24];

// --- Main fetch function ---

// ─── Mapper: wc/v3 product → ProductResult ───────────────────────────────────

function mapWcV3ProductToResult(product: WcV3Product): ProductResult {
    const image = product.images?.[0]?.src || '/product.png';
    const images = product.images?.map(img => img.src) || ['/product.png'];

    // Determine condition
    let condition: 'New' | 'Used' = 'New';
    const conditionAttr = product.attributes.find(a => a.id === 14 || a.slug === 'pa_condition');
    if (conditionAttr?.options?.[0]) {
        const val = conditionAttr.options[0].toLowerCase();
        if (val.includes('used') || val.includes('gebraucht') || val.includes('gebruikt') || val.includes('usad')) {
            condition = 'Used';
        }
    }

    // Stock
    let availability = 'In Stock';
    if (product.stock_status === 'outofstock') availability = 'Out of Stock';
    else if (product.stock_status === 'onbackorder') availability = 'Available on backorder';

    const price = parseFloat(product.price || '0');
    const regularPrice = parseFloat(product.regular_price || '0');
    const isOnSale = product.on_sale && price < regularPrice;
    const salePercentage = isOnSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : undefined;

    // Map attributes — wc/v3 provides taxonomy slug on the attribute itself
    const mappedAttributes = product.attributes.map(attr => ({
        id: attr.id,
        name: attr.name,
        taxonomy: attr.slug || `pa_${attr.name.toLowerCase().replace(/\s+/g, '-')}`,
        terms: attr.options.map((optName, i) => ({
            id: attr.option_ids?.[i] ?? 0,
            name: optName,
            // Approximate slug — will be resolved accurately in fetchCategoryAttributeCounts
            slug: optName.toLowerCase().replace(/[\s/]+/g, '-').replace(/[^a-z0-9-]/g, ''),
        })),
    }));

    const WC_UNLIMITED_SENTINEL = 9999;
    let stockQuantity = product.stock_quantity ?? null;
    if (product.stock_status === 'onbackorder') {
        stockQuantity = WC_UNLIMITED_SENTINEL;
    }

    return {
        id: product.id.toString(),
        title: product.name,
        price,
        originalPrice: isOnSale ? regularPrice : undefined,
        image,
        images,
        condition,
        isOnSale: !!isOnSale,
        salePercentage,
        availability,
        description: product.description || '',
        shortDescription: product.short_description || '',
        sku: product.sku || '',
        stockStatus: product.stock_status || '',
        stockQuantity,
        slug: product.slug,
        attributes: mappedAttributes,
        brands: product.brands?.map(b => ({ id: b.id, name: b.name, slug: b.slug, link: b.link || '' })) || [],
        categories: product.categories || [],
    };
}

// ─── Mapper: Store API product → ProductResult ───────────────────────────────

function mapStoreProductToResult(product: StoreProduct): ProductResult {
    const image = product.images?.[0]?.src || '/product.png';
    const images = product.images?.map(img => img.src) || ['/product.png'];

    let condition: 'New' | 'Used' = 'New';
    const conditionAttr = product.attributes.find(attr => attr.name.toLowerCase() === 'condition');
    if (conditionAttr) {
        const conditionTerm = conditionAttr.terms?.[0]?.name?.toLowerCase();
        if (conditionTerm && (conditionTerm.includes('used') || conditionTerm.includes('gebraucht'))) {
            condition = 'Used';
        }
    }

    let availability = "In Stock";
    if (product.stock_availability?.text) {
        if (product.stock_availability.text.includes("backorder")) {
            availability = `Available on backorder | ${product.stock_availability.text}`;
        } else if (!product.is_in_stock) {
            availability = "Out of Stock";
        } else {
            availability = product.stock_availability.text;
        }
    } else {
        if (product.is_on_backorder) availability = "Available on backorder";
        else if (!product.is_in_stock) availability = "Out of Stock";
    }

    const currencyMinorUnit = product.prices.currency_minor_unit || 2;
    const divisor = Math.pow(10, currencyMinorUnit);
    const price = parseInt(product.prices.price) / divisor;
    const regularPrice = parseInt(product.prices.regular_price) / divisor;
    const isOnSale = price < regularPrice;
    const salePercentage = isOnSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : undefined;

    // Extract physical stock count from availability text if possible
    const stockMatch = product.stock_availability?.text?.match(/(\d+)\s+in\s+stock/i);
    const parsedPhysicalStock = stockMatch ? parseInt(stockMatch[1], 10) : null;

    // WC Store API often leaves add_to_cart.maximum at 9999 for backorder-enabled products.
    // We prefer the parsed physical stock if backorders are NOT allowed.
    const WC_UNLIMITED_SENTINEL = 9999;
    const allowsBackorder = product.is_on_backorder || (product.stock_availability?.text?.toLowerCase().includes('backorder') ?? false);
    
    let stockQuantity = product.add_to_cart?.maximum ?? null;
    if (!allowsBackorder && parsedPhysicalStock !== null) {
        stockQuantity = parsedPhysicalStock;
    } else if (stockQuantity === WC_UNLIMITED_SENTINEL && !allowsBackorder) {
        // If it's 9999 but doesn't allow backorder, it might be a default value.
        // If we have a parsed stock, use it. Otherwise, keep 9999.
        if (parsedPhysicalStock !== null) stockQuantity = parsedPhysicalStock;
    }

    return {
        id: product.id.toString(),
        title: product.name,
        price,
        originalPrice: isOnSale ? regularPrice : undefined,
        image,
        images,
        condition,
        isOnSale,
        salePercentage,
        availability,
        description: product.description || '',
        shortDescription: product.short_description || '',
        sku: product.sku || '',
        stockStatus: product.stock_status || '',
        stockQuantity,
        slug: product.slug,
        attributes: product.attributes || [],
        brands: product.brands || [],
        categories: product.categories || [],
    };
}

// ─── Featured Products ────────────────────────────────────────────────────────

/**
 * Fetch featured products with server-side WPML language filtering.
 * Uses wc/v3 API with wpml_language parameter for accurate language-specific results.
 */
export async function fetchFeaturedProducts(
    perPage: number = 12,
    lang?: string
): Promise<ProductResponse> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        async function fetchRaw(extraParams: Record<string, string>) {
            const params = new URLSearchParams({
                per_page: Math.min(perPage * 8, 100).toString(),
                wpml_language: language, // Server-side WPML filtering
                ...extraParams,
            });
            const response = await fetch(`${WC_API_BASE}/products?${params.toString()}`, {
                headers: { Authorization: authHeader },
                cache: 'no-store',
            });
            if (!response.ok) return { products: [] as WcV3Product[], total: 0, totalPages: 0 };
            const total = parseInt(response.headers.get('X-WP-Total') || '0', 10);
            const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0', 10);
            const data: WcV3Product[] = await response.json();
            return { products: data, total, totalPages };
        }

        let { products: featuredRaw, total, totalPages } =
            await fetchRaw({ featured: 'true', orderby: 'date', order: 'desc' });

        // Server already filtered by wpml_language.
        let filtered = featuredRaw;

        if (filtered.length < perPage) {
            const { products: latestRaw, total: t, totalPages: tp } =
                await fetchRaw({ orderby: 'date', order: 'desc' });
            if (featuredRaw.length === 0) { total = t; totalPages = tp; }
            const usedIds = new Set(filtered.map(p => p.id));
            const extras = latestRaw.filter(p => !usedIds.has(p.id));
            filtered = [...filtered, ...extras];
        }

        filtered = filtered.slice(0, perPage);

        const uniqueMap = new Map<string, ProductResult>();
        filtered.map(mapWcV3ProductToResult).forEach(p => {
            if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
        });

        return { products: Array.from(uniqueMap.values()), total, totalPages };
    } catch (error) {
        console.error('Error fetching featured products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}

// ─── Attribute Filter type ────────────────────────────────────────────────────

export interface AttributeFilter {
    attribute: string;  // taxonomy slug, e.g. "pa_model"
    slug: string;       // term slug, e.g. "md21"
    termId?: number;    // term ID, e.g. 123
}

// ─── Main Product Listing ─────────────────────────────────────────────────────

/**
 * Fetch paginated products with server-side WPML language filtering.
 * Uses wc/v3 API with wpml_language parameter for accurate language-specific results.
 * Client-side category-based filtering is kept as a fallback for edge cases.
 */
export async function fetchProducts(
    search: string = '',
    page: number = 1,
    perPage: number = 24,
    categoryId?: number,
    brandId?: number,
    minPrice?: number,
    maxPrice?: number,
    orderBy: 'date' | 'price' | 'popularity' | 'rating' = 'date',
    order: 'asc' | 'desc' = 'desc',
    attributeFilters: AttributeFilter[] = [],
    lang?: string
): Promise<ProductResponse> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        // Use the requested perPage/page if we don't need manual filtering.
        // For manual filtering, we'll fetch in 100-item batches.
        const needsManualFiltering = attributeFilters.length > 1 || 
                                    (attributeFilters.length > 0 && (brandId || categoryId)) ||
                                    minPrice !== undefined || 
                                    maxPrice !== undefined;

        const params = new URLSearchParams({
            per_page: needsManualFiltering ? '100' : perPage.toString(),
            page: needsManualFiltering ? '1' : page.toString(),
            orderby: orderBy,
            order,
            wpml_language: language, // Server-side WPML filtering
        });

        if (search) {
            params.set('search', search);
        }

        // If we are filtering by a specific attribute (like a model),
        // we should NOT pass brand and category to the API to avoid the 'OR' issue.
        // We will fetch all products for the model and filter brand/category manually.
        if (attributeFilters.length > 0) {
            const firstFilter = attributeFilters[0];
            
            // Resolve termId if missing
            let effectiveTermId = firstFilter.termId;
            if (!effectiveTermId && firstFilter.slug) {
                // Map attribute taxonomy slugs to their IDs
                const attributeIdMap: Record<string, number> = {
                    'pa_condition': 14,
                    'pa_model': 22,
                    'pa_oem-or-aftermarket': 24,
                };
                const attrId = attributeIdMap[firstFilter.attribute];
                if (attrId) {
                    const { fetchAttributeTermBySlug } = await import('@/lib/actions');
                    const term = await fetchAttributeTermBySlug(attrId, firstFilter.slug, lang);
                    if (term) effectiveTermId = term.id;
                }
            }

            // We MUST have a termId to filter by attribute. The API does not work with slugs here.
            if (!effectiveTermId) {
                console.warn(`fetchProducts: Attempted to filter by attribute '${firstFilter.attribute}' but no termId could be resolved. Returning empty results.`);
                return { products: [], total: 0, totalPages: 0 };
            }

            params.set('attribute', firstFilter.attribute);
            params.set('attribute_term', effectiveTermId.toString());
            
            // Update the filter in memory for manual verification later
            firstFilter.termId = effectiveTermId;
        } else {
            // Only apply these filters if not filtering by a model attribute
            if (categoryId) params.set('category', categoryId.toString());
            if (brandId) params.set('brand', brandId.toString());
        }

        // wc/v3 prices are in actual currency units (euros), not minor units
        if (minPrice !== undefined) params.set('min_price', minPrice.toString());
        if (maxPrice !== undefined) params.set('max_price', maxPrice.toString());

        const response = await fetch(`${WC_API_BASE}/products?${params.toString()}`, {
            headers: { Authorization: authHeader },
            cache: 'no-store'
        });

        if (!response.ok) {
            return { products: [], total: 0, totalPages: 0 };
        }

        const apiTotal = parseInt(response.headers.get('X-WP-Total') || '0', 10);
        let data: WcV3Product[] = await response.json();

        // If we are doing manual filtering and there are more products, fetch them all (up to a limit)
        if (needsManualFiltering && apiTotal > data.length) {
            const totalToFetch = Math.min(apiTotal, 1000); // Cap at 1000 for performance
            const pagesToFetch = Math.ceil(totalToFetch / 100);
            
            const extraFetches = [];
            for (let p = 2; p <= pagesToFetch; p++) {
                const pParams = new URLSearchParams(params);
                pParams.set('page', p.toString());
                extraFetches.push(
                    fetch(`${WC_API_BASE}/products?${pParams.toString()}`, {
                        headers: { Authorization: authHeader },
                        cache: 'no-store'
                    }).then(r => r.ok ? r.json() : [])
                );
            }
            
            if (extraFetches.length > 0) {
                const extraResults = await Promise.all(extraFetches);
                data = data.concat(extraResults.flat());
            }
        }

        // Manual filtering to enforce AND logic for brand, category, and model attribute
        let filteredData = data;
        
        // 1. Strict Brand Filter
        if (brandId) {
            filteredData = filteredData.filter(p => {
                // Check if brand ID is in product.brands
                const productBrandIds = p.brands?.map(b => Number(b.id)) || [];
                return productBrandIds.includes(Number(brandId));
            });
        }
        
        // 2. Strict Category Filter
        if (categoryId) {
            filteredData = filteredData.filter(p => {
                // Check if category ID is in product.categories
                const productCategoryIds = p.categories?.map(c => Number(c.id)) || [];
                return productCategoryIds.includes(Number(categoryId));
            });
        }
        
        // 3. Strict Model Attribute Filter
        if (attributeFilters.length > 0) {
            const firstFilter = attributeFilters[0];
            const targetTermId = firstFilter.termId;
            const targetTaxonomy = firstFilter.attribute;
            
            if (targetTermId) {
                filteredData = filteredData.filter(p => {
                    // Check attributes for the specific taxonomy and term ID
                    const hasAttribute = p.attributes?.some(attr => {
                        const isCorrectTaxonomy = attr.slug === targetTaxonomy || 
                                                 attr.slug === 'pa_model' ||
                                                 attr.name?.toLowerCase() === 'model' || 
                                                 attr.name?.toLowerCase() === 'engine / model';
                        
                        if (!isCorrectTaxonomy) return false;
                        
                        // Check if term ID is in option_ids
                        const optionIds = attr.option_ids?.map(id => Number(id)) || [];
                        if (optionIds.includes(Number(targetTermId))) return true;
                        
                        // Fallback: Check if slug matches
                        if (attr.options?.some(opt => opt.toLowerCase().replace(/[\s/]+/g, '-').replace(/[^a-z0-9-]/g, '') === firstFilter.slug)) return true;
                        
                        return false;
                    });
                    return hasAttribute;
                });
            }
        }

        // 4. Strict Price Filter (in case API ignored it due to complex params or caching)
        if (minPrice !== undefined || maxPrice !== undefined) {
            filteredData = filteredData.filter(p => {
                const price = parseFloat(p.price || '0');
                if (minPrice !== undefined && (price + 0.001) < minPrice) return false;
                if (maxPrice !== undefined && (price - 0.001) > maxPrice) return false;
                return true;
            });
        }

        // If we didn't do manual filtering, we can just use the API's total and data
        if (!needsManualFiltering) {
            const apiTotalCount = parseInt(response.headers.get('X-WP-Total') || '0', 10);
            const apiTotalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0', 10);
            return {
                products: data.map(mapWcV3ProductToResult),
                total: apiTotalCount,
                totalPages: apiTotalPages
            };
        }

        const finalTotal = filteredData.length;
        const finalTotalPages = Math.ceil(finalTotal / perPage);
        const paginatedData = filteredData.slice((page - 1) * perPage, page * perPage);

        return {
            products: paginatedData.map(mapWcV3ProductToResult),
            total: finalTotal,
            totalPages: finalTotalPages
        };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}

// ─── Product by Slug ──────────────────────────────────────────────────────────

export async function fetchProductBySlug(slug: string, lang?: string): Promise<ProductResult | null> {
    try {
        const language = await resolveLanguage(lang);
        // Use wpml_language parameter for WPML server-side filtering
        const url = `${WC_STORE_URL}?slug=${slug}&wpml_language=${language}`;
        const response = await fetch(url, { cache: 'no-store' });
        if (!response.ok) return null;
        const data: StoreProduct[] = await response.json();
        if (data && data.length > 0) return mapStoreProductToResult(data[0]);
        return null;
    } catch (error) {
        console.error(`Error fetching product by slug ${slug}:`, error);
        return null;
    }
}

// ─── Price Range ──────────────────────────────────────────────────────────────

export async function fetchCollectionData(categoryId?: number, lang?: string): Promise<{ minPrice: number; maxPrice: number }> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();
        const params = new URLSearchParams({ per_page: '1', orderby: 'price', wpml_language: language });
        if (categoryId) params.set('category', categoryId.toString());

        const [cheapestRes, expensiveRes] = await Promise.all([
            fetch(`${WC_API_BASE}/products?${params.toString()}&order=asc`, {
                headers: { Authorization: authHeader }, cache: 'no-store',
            }),
            fetch(`${WC_API_BASE}/products?${params.toString()}&order=desc`, {
                headers: { Authorization: authHeader }, cache: 'no-store', 
            }),
        ]);

        if (!cheapestRes.ok || !expensiveRes.ok) throw new Error('Failed to fetch price range');

        const [cheapest, expensive] = await Promise.all([
            cheapestRes.json(),
            expensiveRes.json()
        ]);

        const minPrice = cheapest?.[0]?.price ? parseFloat(cheapest[0].price) : 0;
        const maxPrice = expensive?.[0]?.price ? parseFloat(expensive[0].price) : 1000;

        return { minPrice, maxPrice };
    } catch (error) {
        console.error('Error fetching price range:', error);
        return { minPrice: 0, maxPrice: 1000 };
    }
}

// ─── Attribute Counts for Sidebar ─────────────────────────────────────────────

// ─── Minimal Cached Category Products ─────────────────────────────────────────

export interface MinimalProduct {
    id: number;
    price: number;
    brands: Array<{ id: number; name: string; slug: string }>;
    categories: Array<{ id: number; name: string; slug: string }>;
    attributes: Array<{
        id: number;
        slug: string;
        options: string[];
        option_ids: number[];
    }>;
}

async function fetchCategoryProductsMinimalRaw(categoryIdStr: string, langStr: string): Promise<MinimalProduct[]> {
    try {
        const categoryId = categoryIdStr === 'all' ? undefined : parseInt(categoryIdStr, 10);
        const lang = langStr === 'any' ? undefined : langStr;
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        const baseParams = new URLSearchParams({ per_page: '100', page: '1', wpml_language: language });
        if (categoryId) baseParams.set('category', categoryId.toString());

        const firstRes = await fetch(`${WC_API_BASE}/products?${baseParams.toString()}`, {
            headers: { Authorization: authHeader },
            cache: 'no-store',
        });
        if (!firstRes.ok) {
            console.error(`[fetchCategoryProductsMinimalRaw] API error: ${firstRes.status} ${firstRes.statusText}`);
            throw new Error(`API error: ${firstRes.status}`);
        }

        const apiTotal = parseInt(firstRes.headers.get('X-WP-Total') || '0', 10);
        const firstBatch: WcV3Product[] = await firstRes.json();
        const totalPages = Math.ceil(apiTotal / 100);

        const remainingFetches = [];
        for (let p = 2; p <= totalPages; p++) {
            const params = new URLSearchParams({ per_page: '100', page: p.toString(), wpml_language: language });
            if (categoryId) params.set('category', categoryId.toString());
            remainingFetches.push(
                fetch(`${WC_API_BASE}/products?${params.toString()}`, {
                    headers: { Authorization: authHeader },
                    cache: 'no-store',
                }).then(r => {
                    if (!r.ok) {
                        console.warn(`[fetchCategoryProductsMinimalRaw] Batch fetch error: ${r.status}`);
                        return [] as WcV3Product[];
                    }
                    return r.json() as Promise<WcV3Product[]>;
                })
            );
        }

        const remainingBatches = await Promise.all(remainingFetches);
        const allRaw = [firstBatch, ...remainingBatches].flat();

        return allRaw.map(p => ({
            id: p.id,
            price: parseFloat(p.price || '0'),
            brands: p.brands?.map(b => ({ id: b.id, name: b.name, slug: b.slug })) || [],
            categories: p.categories?.map(c => ({ id: c.id, name: c.name, slug: c.slug })) || [],
            attributes: p.attributes.map(a => ({
                id: a.id,
                slug: a.slug || '',
                options: a.options || [],
                option_ids: a.option_ids || [],
            }))
        }));
    } catch (error) {
        console.error('Error fetching minimal products:', error);
        return [];
    }
}

export const fetchCategoryProductsMinimal = async (categoryId?: number, lang?: string) => {
    return fetchCategoryProductsMinimalRaw(String(categoryId ?? 'all'), String(lang ?? 'any'));
};

async function getTermSlugMaps() {
    const authHeader = getWcAuthHeader();
    const mapFetches = SIDEBAR_ATTR_IDS.map(async id => {
        const map: Record<number, { name: string; slug: string }> = {};
        try {
            const res = await fetch(
                `${WC_API_BASE}/products/attributes/${id}/terms?per_page=100`,
                { headers: { Authorization: authHeader }, cache: 'no-store' }
            );
            if (res.ok) {
                const terms: Array<{ id: number; name: string; slug: string }> = await res.json();
                for (const t of terms) {
                    map[t.id] = { name: t.name, slug: t.slug };
                }
            }
        } catch { /* ignore */ }
        return { id, map };
    });
    const results = await Promise.all(mapFetches);
    const finalMap: Record<number, Record<number, { name: string; slug: string }>> = {};
    for (const r of results) {
        finalMap[r.id] = r.map;
    }
    return finalMap;
}

export interface AppliedSidebarFilters {
    subcatId?: number;
    brandId?: number;
    attr_pa_condition?: string;
    attr_pa_model?: string;
    attr_pa_oem_or_aftermarket?: string;
}

export async function fetchCategoryAttributeCounts(
    categoryId?: number,
    lang?: string,
    appliedFilters: AppliedSidebarFilters = {}
): Promise<{
    attributes: Record<string, import('./types').AttributeTerm[]>;
    brands: import('./types').Brand[];
    categories: Record<number, number>;
}> {
    const emptyResult = {
        attributes: {},
        brands: [],
        categories: {},
    };

    try {
        const products = await fetchCategoryProductsMinimal(categoryId, lang);
        if (products.length === 0) return emptyResult;

        const termMaps = await getTermSlugMaps();

        // Faceted counting logic
        const attrCountMaps: Array<Map<string, { id: number; name: string; slug: string; count: number }>> = SIDEBAR_ATTR_IDS.map(() => new Map());
        const brandCountMap = new Map<number, { id: number; name: string; slug: string; count: number }>();
        const categoryCountMap = new Map<number, number>();

        // Pre-resolve target filter term IDs based on applied slugs using termMaps
        let filterBrandId = appliedFilters.brandId ? Number(appliedFilters.brandId) : undefined;
        let filterConditionTid: number | undefined;
        let filterModelTid: number | undefined;
        let filterOemTid: number | undefined;

        if (appliedFilters.attr_pa_condition) {
            const map = termMaps[14];
            for (const [tid, info] of Object.entries(map || {})) {
                if (info.slug === appliedFilters.attr_pa_condition) { filterConditionTid = Number(tid); break; }
            }
        }
        if (appliedFilters.attr_pa_model) {
            const map = termMaps[22];
            for (const [tid, info] of Object.entries(map || {})) {
                if (info.slug === appliedFilters.attr_pa_model) { filterModelTid = Number(tid); break; }
            }
        }
        if (appliedFilters.attr_pa_oem_or_aftermarket) {
            const map = termMaps[24];
            for (const [tid, info] of Object.entries(map || {})) {
                if (info.slug === appliedFilters.attr_pa_oem_or_aftermarket) { filterOemTid = Number(tid); break; }
            }
        }

        for (const product of products) {
            const matchesBrand = filterBrandId ? product.brands.some(b => b.id === filterBrandId) : true;
            const matchesSubcat = appliedFilters.subcatId ? product.categories.some(c => c.id === appliedFilters.subcatId) : true;
            
            let matchesCondition = true;
            if (appliedFilters.attr_pa_condition) {
                const attr = product.attributes.find(a => a.id === 14);
                matchesCondition = !!attr && attr.options.some((optName, i) => {
                    const tid = attr.option_ids[i];
                    const termInfo = tid ? termMaps[14]?.[tid] : undefined;
                    const slug = termInfo?.slug ?? optName.toLowerCase().replace(/\s+/g, '-');
                    return slug === appliedFilters.attr_pa_condition;
                });
            }

            let matchesModel = true;
            if (appliedFilters.attr_pa_model) {
                const attr = product.attributes.find(a => a.id === 22);
                matchesModel = !!attr && attr.options.some((optName, i) => {
                    const tid = attr.option_ids[i];
                    const termInfo = tid ? termMaps[22]?.[tid] : undefined;
                    const slug = termInfo?.slug ?? optName.toLowerCase().replace(/\s+/g, '-');
                    return slug === appliedFilters.attr_pa_model;
                });
            }

            let matchesOem = true;
            if (appliedFilters.attr_pa_oem_or_aftermarket) {
                const attr = product.attributes.find(a => a.id === 24);
                matchesOem = !!attr && attr.options.some((optName, i) => {
                    const tid = attr.option_ids[i];
                    const termInfo = tid ? termMaps[24]?.[tid] : undefined;
                    const slug = termInfo?.slug ?? optName.toLowerCase().replace(/\s+/g, '-');
                    return slug === appliedFilters.attr_pa_oem_or_aftermarket;
                });
            }

            // A product contributes to Brand counts if it matches all non-Brand filters
            if (matchesCondition && matchesModel && matchesOem && matchesSubcat) {
                for (const brand of product.brands) {
                    if (brandCountMap.has(brand.id)) {
                        brandCountMap.get(brand.id)!.count++;
                    } else {
                        brandCountMap.set(brand.id, { id: brand.id, name: brand.name, slug: brand.slug, count: 1 });
                    }
                }
            }

            // A product contributes to Categories if it matches all attribute/brand filters
            if (matchesBrand && matchesCondition && matchesModel && matchesOem) {
                for (const cat of product.categories) {
                    categoryCountMap.set(cat.id, (categoryCountMap.get(cat.id) || 0) + 1);
                }
            }

            // A product contributes to attributes if it matches all OTHER filters
            for (let attrIdx = 0; attrIdx < SIDEBAR_ATTR_IDS.length; attrIdx++) {
                const attrId = SIDEBAR_ATTR_IDS[attrIdx];
                
                let matchesOthersForThisAttr = false;
                if (attrId === 14) { 
                    matchesOthersForThisAttr = matchesBrand && matchesModel && matchesOem && matchesSubcat;
                } else if (attrId === 22) { 
                    matchesOthersForThisAttr = matchesBrand && matchesCondition && matchesOem && matchesSubcat;
                } else if (attrId === 24) { 
                    matchesOthersForThisAttr = matchesBrand && matchesCondition && matchesModel && matchesSubcat;
                }

                if (matchesOthersForThisAttr) {
                    const attr = product.attributes.find(a => a.id === attrId);
                    if (!attr) continue;

                    const countMap = attrCountMaps[attrIdx];
                    attr.options.forEach((optName, i) => {
                        const termId = attr.option_ids?.[i];
                        const termInfo = termId ? termMaps[attrId]?.[termId] : undefined;
                        const slug = termInfo?.slug ?? optName.toLowerCase().replace(/\s+/g, '-');
                        const displayName = termInfo?.name ?? optName;

                        if (countMap.has(slug)) {
                            countMap.get(slug)!.count++;
                        } else {
                            countMap.set(slug, { id: termId ?? 0, name: displayName, slug, count: 1 });
                        }
                    });
                }
            }
        }
        
        // Build result
        const attributes: Record<string, import('./types').AttributeTerm[]> = {};
        SIDEBAR_ATTR_IDS.forEach((attrId, i) => {
            const knownTaxonomy: Record<number, string> = {
                14: 'pa_condition',
                22: 'pa_model',
                24: 'pa_oem-or-aftermarket',
            };
            const taxonomy = knownTaxonomy[attrId] ?? `pa_attr_${attrId}`;
            attributes[taxonomy] = Array.from(attrCountMaps[i].values())
                .sort((a, b) => b.count - a.count);
        });

        const brands: import('./types').Brand[] = Array.from(brandCountMap.values())
            .sort((a, b) => b.count - a.count);

        return { attributes, brands, categories: Object.fromEntries(categoryCountMap.entries()) };
    } catch (error) {
        console.error('Error computing faceted counts:', error);
        return emptyResult;
    }
}
