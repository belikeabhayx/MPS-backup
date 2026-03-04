import { unstable_cache } from 'next/cache';
import { StoreProduct, ProductResult, ProductResponse } from './types';
import { WC_STORE_URL, WC_API_BASE, getWcAuthHeader } from './config';
import { resolveLanguage } from './language';
import { fetchAllCategoriesRaw, buildCategoryLanguageMap } from './categories';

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

// ─── Language filtering (category-based) ─────────────────────────────────────

/**
 * Returns true if the product belongs to `lang` based on its category tree.
 * If none of the product's categories are language-rooted (e.g. brand-only),
 * the product is treated as neutral and included for all languages.
 */
function isProductForLanguage(
    product: { categories?: Array<{ id: number }> },
    lang: string,
    langMap: Map<number, string>
): boolean {
    if (!product.categories || product.categories.length === 0) return true;

    let hasSpecificLang = false;
    for (const cat of product.categories) {
        const catLang = langMap.get(cat.id);
        if (catLang === lang) return true;
        if (catLang !== undefined) hasSpecificLang = true;
    }

    return !hasSpecificLang; // neutral products (brand-only) → include
}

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
        stockQuantity: product.stock_quantity ?? null,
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
        stockQuantity: product.add_to_cart?.maximum ?? null,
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
        const allCats = await fetchAllCategoriesRaw();
        const langMap = buildCategoryLanguageMap(allCats);

        async function fetchRaw(extraParams: Record<string, string>) {
            const params = new URLSearchParams({
                per_page: Math.min(perPage * 8, 100).toString(),
                wpml_language: language, // Server-side WPML filtering
                ...extraParams,
            });
            const response = await fetch(`${WC_API_BASE}/products?${params.toString()}`, {
                headers: { Authorization: authHeader },
                next: { revalidate: 60 },
            });
            if (!response.ok) return { products: [] as WcV3Product[], total: 0, totalPages: 0 };
            const total = parseInt(response.headers.get('X-WP-Total') || '0', 10);
            const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0', 10);
            const data: WcV3Product[] = await response.json();
            return { products: data, total, totalPages };
        }

        let { products: featuredRaw, total, totalPages } =
            await fetchRaw({ featured: 'true', orderby: 'date', order: 'desc' });

        // Server already filtered by wpml_language, but apply client-side filter as safety net
        let filtered = featuredRaw.filter(p => isProductForLanguage(p, language, langMap));

        if (filtered.length < perPage) {
            const { products: latestRaw, total: t, totalPages: tp } =
                await fetchRaw({ orderby: 'date', order: 'desc' });
            if (featuredRaw.length === 0) { total = t; totalPages = tp; }
            const usedIds = new Set(filtered.map(p => p.id));
            const extras = latestRaw.filter(p => isProductForLanguage(p, language, langMap) && !usedIds.has(p.id));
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
        const allCats = await fetchAllCategoriesRaw();
        const langMap = buildCategoryLanguageMap(allCats);

        // Server-side filtering via wpml_language should handle most cases
        // Client-side filter kept as fallback for edge cases
        const fetchPerPage = Math.min(perPage * 4, 100);
        const params = new URLSearchParams({
            per_page: fetchPerPage.toString(),
            page: page.toString(),
            orderby: orderBy,
            order,
            wpml_language: language, // Server-side WPML filtering
        });

        if (search) params.set('search', search);
        if (categoryId) params.set('category', categoryId.toString());
        if (brandId) params.set('brand', brandId.toString());

        // wc/v3 prices are in actual currency units (euros), not minor units
        if (minPrice !== undefined) params.set('min_price', minPrice.toString());
        if (maxPrice !== undefined) params.set('max_price', maxPrice.toString());

        // Attribute filter — wc/v3 supports one attribute at a time
        if (attributeFilters.length > 0) {
            params.set('attribute', attributeFilters[0].attribute);
            params.set('attribute_term', attributeFilters[0].slug);
        }

        const url = `${WC_API_BASE}/products?${params.toString()}`;
        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 60 },
        });

        if (!response.ok) {
            console.error(`Failed to fetch products: ${response.status}`);
            return { products: [], total: 0, totalPages: 0 };
        }

        const apiTotal = parseInt(response.headers.get('X-WP-Total') || '0', 10);
        const data: WcV3Product[] = await response.json();

        // Server already filtered by wpml_language, but apply client-side filter as safety net
        const languageFiltered = data.filter(p => isProductForLanguage(p, language, langMap));

        // Use API total directly since server-side filtering is accurate
        const langTotalPages = Math.ceil(apiTotal / perPage);

        // Slice to requested page size
        const pageProducts = languageFiltered.slice(0, perPage);

        const uniqueMap = new Map<string, ProductResult>();
        pageProducts.map(mapWcV3ProductToResult).forEach(p => {
            if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
        });

        return { products: Array.from(uniqueMap.values()), total: apiTotal, totalPages: langTotalPages };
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
        const response = await fetch(url, { next: { revalidate: 60 } });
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

export const fetchCollectionData = unstable_cache(
    async (categoryId?: number, lang?: string): Promise<{ minPrice: number; maxPrice: number }> => {
        try {
            const language = await resolveLanguage(lang);
            const authHeader = getWcAuthHeader();
            const params = new URLSearchParams({ per_page: '1', orderby: 'price', wpml_language: language });
            if (categoryId) params.set('category', categoryId.toString());

            const [cheapestRes, expensiveRes] = await Promise.all([
                fetch(`${WC_API_BASE}/products?${params.toString()}&order=asc`, {
                    headers: { Authorization: authHeader }, next: { revalidate: 86400 },
                }),
                fetch(`${WC_API_BASE}/products?${params.toString()}&order=desc`, {
                    headers: { Authorization: authHeader }, next: { revalidate: 86400 },
                }),
            ]);

            if (!cheapestRes.ok || !expensiveRes.ok) throw new Error('Failed to fetch price range');

            const cheapest: WcV3Product[] = await cheapestRes.json();
            const expensive: WcV3Product[] = await expensiveRes.json();

            // wc/v3 prices are already in actual currency (euros), not minor units
            const minPrice = cheapest.length > 0 ? Math.floor(parseFloat(cheapest[0].price)) : 0;
            const maxPrice = expensive.length > 0 ? Math.ceil(parseFloat(expensive[0].price)) : 2000;

            return { minPrice, maxPrice };
        } catch (error) {
            console.error('Error fetching price range:', error);
            return { minPrice: 0, maxPrice: 2000 };
        }
    },
    ['collection-data-v3-cache'],
    { revalidate: 86400, tags: ['products', 'prices'] }
);

// ─── Attribute Counts for Sidebar ─────────────────────────────────────────────

/**
 * Builds a term-ID → slug lookup from wc/v3 attribute terms API.
 * Used to resolve option_ids from product attributes to URL-usable slugs.
 */
async function buildTermSlugMap(attrId: number, authHeader: string): Promise<Map<number, { name: string; slug: string }>> {
    const map = new Map<number, { name: string; slug: string }>();
    try {
        // Fetch without wpml_language to get universal slugs (shared across WPML translations)
        const res = await fetch(
            `${WC_API_BASE}/products/attributes/${attrId}/terms?per_page=100`,
            { headers: { Authorization: authHeader }, next: { revalidate: 86400 } }
        );
        if (!res.ok) return map;
        const terms: Array<{ id: number; name: string; slug: string }> = await res.json();
        for (const t of terms) map.set(t.id, { name: t.name, slug: t.slug });
    } catch { /* non-fatal */ }
    return map;
}

/**
 * Fetches accurate attribute term counts and brand counts for the sidebar filter.
 *
 * Uses wc/v3 API to paginate all products, filters by language via category tree,
 * and counts attribute terms. Term slugs are resolved from the terms API (universal,
 * not language-specific — WPML shares slugs across translations).
 */
export const fetchCategoryAttributeCounts = unstable_cache(
    async (
        categoryId?: number,
        lang?: string
    ): Promise<{
        attributes: Record<string, import('./types').AttributeTerm[]>;
        brands: import('./types').Brand[];
    }> => {
        const emptyResult = {
            attributes: {} as Record<string, import('./types').AttributeTerm[]>,
            brands: [] as import('./types').Brand[],
        };

        try {
            const language = await resolveLanguage(lang);
            const authHeader = getWcAuthHeader();
            const allCats = await fetchAllCategoriesRaw();
            const langMap = buildCategoryLanguageMap(allCats);

            // Fetch page 1 to get total, then all remaining pages in parallel
            const baseParams = new URLSearchParams({ per_page: '100', page: '1', wpml_language: language });
            if (categoryId) baseParams.set('category', categoryId.toString());

            const firstRes = await fetch(`${WC_API_BASE}/products?${baseParams.toString()}`, {
                headers: { Authorization: authHeader },
                next: { revalidate: 3600 },
            });
            if (!firstRes.ok) return emptyResult;

            const apiTotal = parseInt(firstRes.headers.get('X-WP-Total') || '0', 10);
            const firstBatch: WcV3Product[] = await firstRes.json();
            const totalPages = Math.ceil(apiTotal / 100);

            // Fetch remaining pages AND term slug maps in parallel
            const remainingFetches = [];
            for (let p = 2; p <= totalPages; p++) {
                const params = new URLSearchParams({ per_page: '100', page: p.toString(), wpml_language: language });
                if (categoryId) params.set('category', categoryId.toString());
                remainingFetches.push(
                    fetch(`${WC_API_BASE}/products?${params.toString()}`, {
                        headers: { Authorization: authHeader },
                        next: { revalidate: 3600 },
                    }).then(r => r.ok ? r.json() as Promise<WcV3Product[]> : Promise.resolve([] as WcV3Product[]))
                );
            }

            // Build term ID → {name, slug} maps for each sidebar attribute
            const termMapFetches = SIDEBAR_ATTR_IDS.map(id => buildTermSlugMap(id, authHeader));

            const [remainingBatches, ...termMaps] = await Promise.all([
                Promise.all(remainingFetches),
                ...termMapFetches,
            ]);

            const allRaw: WcV3Product[] = [firstBatch, ...remainingBatches].flat();

            // Language filter
            const products = allRaw.filter(p => isProductForLanguage(p, language, langMap));

            // Count attribute terms and brands
            const attrCountMaps: Array<Map<string, { id: number; name: string; slug: string; count: number }>> =
                SIDEBAR_ATTR_IDS.map(() => new Map());
            const brandCountMap = new Map<number, { id: number; name: string; slug: string; count: number }>();

            for (const product of products) {
                // Attributes
                for (let attrIdx = 0; attrIdx < SIDEBAR_ATTR_IDS.length; attrIdx++) {
                    const attrId = SIDEBAR_ATTR_IDS[attrIdx];
                    const attr = product.attributes.find(a => a.id === attrId);
                    if (!attr) continue;

                    const termMap = termMaps[attrIdx]; // Map<termId, {name, slug}>
                    const countMap = attrCountMaps[attrIdx];

                    attr.options.forEach((optName, i) => {
                        const termId = attr.option_ids?.[i];
                        const termInfo = termId ? termMap.get(termId) : undefined;
                        const slug = termInfo?.slug ?? optName.toLowerCase().replace(/\s+/g, '-');
                        const displayName = termInfo?.name ?? optName;

                        if (countMap.has(slug)) {
                            countMap.get(slug)!.count++;
                        } else {
                            countMap.set(slug, { id: termId ?? 0, name: displayName, slug, count: 1 });
                        }
                    });
                }

                // Brands
                for (const brand of product.brands ?? []) {
                    if (brandCountMap.has(brand.id)) {
                        brandCountMap.get(brand.id)!.count++;
                    } else {
                        brandCountMap.set(brand.id, { id: brand.id, name: brand.name, slug: brand.slug, count: 1 });
                    }
                }
            }

            // Build result
            const attributes: Record<string, import('./types').AttributeTerm[]> = {};
            SIDEBAR_ATTR_IDS.forEach((attrId, i) => {
                // Use the taxonomy slug from wc/v3 (we know these are "pa_condition" etc.)
                // Derive from attr data in any product, or fall back to hardcoded known values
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

            return { attributes, brands };
        } catch (error) {
            console.error('Error fetching category attribute counts:', error);
            return emptyResult;
        }
    },
    ['category-attribute-counts-v3'],
    { revalidate: 3600, tags: ['products', 'attributes', 'brands'] }
);
