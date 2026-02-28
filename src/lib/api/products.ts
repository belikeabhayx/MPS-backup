import { unstable_cache } from 'next/cache';
import { StoreProduct, ProductResult, ProductResponse } from './types';
import { WC_STORE_URL } from './config';
import { resolveLanguage } from './language';

// ─── Language → Category ID mapping ────────────────────────────────────────
// Each WPML language has its own set of root category IDs.
// We use these to filter products client-side since the WC API
// does not support language filtering on product list endpoints.
const LANGUAGE_CATEGORY_IDS: Record<string, number[]> = {
    en: [2084, 2261, 2280],
    de: [2485, 2489, 2532, 2498],
    nl: [2466, 2546, 2499, 4109],
    es: [2493, 2497, 2518, 4111],
};

/**
 * Returns true if the product belongs to the given language by checking
 * whether any of its category IDs appear in the language-specific root IDs.
 * Falls through to true when no category data is available (safe default).
 */
function isProductForLanguage(product: StoreProduct, lang: string): boolean {
    const rootIds = LANGUAGE_CATEGORY_IDS[lang];
    if (!rootIds || !product.categories || product.categories.length === 0) {
        return true; // Cannot determine – include to avoid hiding products
    }
    return product.categories.some(cat => rootIds.includes(cat.id));
}



/**
 * Maps a raw WooCommerce StoreProduct to the app's ProductResult format.
 * Shared by fetchProducts and fetchProductBySlug to avoid duplication.
 */
function mapStoreProductToResult(product: StoreProduct): ProductResult {
    const image = product.images?.[0]?.src || '/product.png';
    const images = product.images?.map(img => img.src) || ['/product.png'];

    // Determine condition from attributes
    let condition: 'New' | 'Used' = 'New';
    const conditionAttr = product.attributes.find(attr => attr.name.toLowerCase() === 'condition');
    if (conditionAttr) {
        const conditionTerm = conditionAttr.terms?.[0]?.name?.toLowerCase();
        if (conditionTerm && (conditionTerm.includes('used') || conditionTerm.includes('gebraucht'))) {
            condition = 'Used';
        }
    }

    // Determine availability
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

    // Price calculation (Store API returns minor units, e.g. 1195 for 11.95)
    const currencyMinorUnit = product.prices.currency_minor_unit || 2;
    const divisor = Math.pow(10, currencyMinorUnit);

    const price = parseInt(product.prices.price) / divisor;
    const regularPrice = parseInt(product.prices.regular_price) / divisor;

    const isOnSale = price < regularPrice;
    const salePercentage = isOnSale ? Math.round(((regularPrice - price) / regularPrice) * 100) : undefined;

    return {
        id: product.id.toString(),
        title: product.name,
        price: price,
        originalPrice: isOnSale ? regularPrice : undefined,
        image: image,
        images: images,
        condition: condition,
        isOnSale: isOnSale,
        salePercentage: salePercentage,
        availability: availability,
        description: product.description || '',
        shortDescription: product.short_description || '',
        sku: product.sku || '',
        stockStatus: product.stock_status || '',
        stockQuantity: product.add_to_cart?.maximum ?? null,
        slug: product.slug,
        attributes: product.attributes || [],
        brands: product.brands || [],
        categories: product.categories || []
    };
}

// ─── Featured Products (language-aware, using WC Store API) ──────────────────

/**
 * Fetch a small set of "featured" products using the WC Store API.
 * Falls back to latest products when none are marked featured.
 * Language filtering is done client-side by matching category IDs.
 */
export async function fetchFeaturedProducts(
    perPage: number = 12,
    lang?: string
): Promise<ProductResponse> {
    try {
        const language = await resolveLanguage(lang);

        async function fetchRaw(extraParams: Record<string, string>) {
            const params = new URLSearchParams({
                per_page: Math.min(perPage * 8, 100).toString(), // fetch more to compensate for client-side filtering
                ...extraParams,
            });

            const response = await fetch(`${WC_STORE_URL}?${params.toString()}`, {
                next: { revalidate: 60 },
            });

            if (!response.ok) {
                console.error(`Failed to fetch featured products: ${response.status}`);
                return { products: [] as StoreProduct[], total: 0, totalPages: 0 };
            }

            const total = parseInt(response.headers.get('X-WP-Total') || '0', 10);
            const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0', 10);
            const data: StoreProduct[] = await response.json();
            return { products: data, total, totalPages };
        }

        // 1) Fetch featured products
        let { products: featuredRaw, total, totalPages } = await fetchRaw({ featured: 'true', orderby: 'date', order: 'desc' });

        // Language-filter the featured batch
        let filtered = featuredRaw.filter(p => isProductForLanguage(p, language));

        // 2) If we still don't have enough, top up with latest non-featured products
        if (filtered.length < perPage) {
            const { products: latestRaw, total: t, totalPages: tp } = await fetchRaw({ orderby: 'date', order: 'desc' });
            if (featuredRaw.length === 0) { total = t; totalPages = tp; } // use latest totals as fallback
            const usedIds = new Set(filtered.map(p => p.id));
            const extras = latestRaw
                .filter(p => isProductForLanguage(p, language) && !usedIds.has(p.id));
            filtered = [...filtered, ...extras];
        }

        filtered = filtered.slice(0, perPage);

        // Deduplicate and map
        const uniqueMap = new Map<string, ProductResult>();
        filtered.map(mapStoreProductToResult).forEach((p: ProductResult) => {
            if (!uniqueMap.has(p.id)) uniqueMap.set(p.id, p);
        });

        return { products: Array.from(uniqueMap.values()), total, totalPages };
    } catch (error) {
        console.error('Error fetching featured products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}


export interface AttributeFilter {
    attribute: string;  // taxonomy slug, e.g. "pa_model"
    slug: string;       // term slug, e.g. "md21"
}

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
        // Over-fetch to compensate for client-side language filtering (WPML).
        // We request up to 4× the desired count (capped at WC's max of 100),
        // then slice back to perPage after filtering.
        const fetchPerPage = Math.min(perPage * 4, 100);
        const params = new URLSearchParams({
            per_page: fetchPerPage.toString(),
            page: page.toString(),
            search: search,
            orderby: orderBy,
            order: order,
        });

        if (categoryId) {
            params.append('category', categoryId.toString());
        }

        if (brandId) {
            params.append('brand', brandId.toString());
        }

        // WC Store API expects prices in minor currency units (cents for EUR)
        // The slider/URL values are in euros, so multiply by 100
        if (minPrice !== undefined) {
            params.append('min_price', (minPrice * 100).toString());
        }
        if (maxPrice !== undefined) {
            params.append('max_price', (maxPrice * 100).toString());
        }

        // Build the URL, then append attribute filters with literal brackets
        // WC Store API requires literal brackets in query keys.
        // URLSearchParams encodes them as %5B/%5D which WooCommerce ignores.
        let url = `${WC_STORE_URL}?${params.toString()}`;
        attributeFilters.forEach((filter, index) => {
            url += `&attributes[${index}][attribute]=${encodeURIComponent(filter.attribute)}&attributes[${index}][slug][0]=${encodeURIComponent(filter.slug)}`;
        });

        const response = await fetch(url, { next: { revalidate: 60 } });

        if (!response.ok) {
            console.error(`Failed to fetch products: ${response.status}`);
            return { products: [], total: 0, totalPages: 0 };
        }

        const total = parseInt(response.headers.get('u-total-rows') || response.headers.get('X-WP-Total') || '0', 10);
        const totalPages = parseInt(response.headers.get('u-total-pages') || response.headers.get('X-WP-TotalPages') || '0', 10);
        const data: StoreProduct[] = await response.json();

        // Filter by language using category IDs (API-level filtering doesn't work with WPML)
        // Slice back to the originally-requested perPage count after filtering.
        const languageFiltered = data.filter(p => isProductForLanguage(p, language)).slice(0, perPage);

        // Map to internal format and deduplicate by ID
        const uniqueProductsMap = new Map<string, ProductResult>();
        languageFiltered.map(mapStoreProductToResult).forEach(p => {
            if (!uniqueProductsMap.has(p.id)) {
                uniqueProductsMap.set(p.id, p);
            }
        });
        const products = Array.from(uniqueProductsMap.values());

        return { products, total, totalPages };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}

export async function fetchProductBySlug(slug: string, lang?: string): Promise<ProductResult | null> {
    try {
        const language = await resolveLanguage(lang);
        const url = `${WC_STORE_URL}?slug=${slug}&lang=${language}`;
        const response = await fetch(url, { next: { revalidate: 60 } });

        if (!response.ok) {
            return null;
        }

        const data: StoreProduct[] = await response.json();

        if (data && data.length > 0) {
            return mapStoreProductToResult(data[0]);
        }

        return null;
    } catch (error) {
        console.error(`Error fetching product by slug ${slug}:`, error);
        return null;
    }
}

/**
 * Fetches the actual price range (min/max) for products, optionally filtered by category.
 * Uses two parallel API calls to get the cheapest and most expensive product.
 * Returns prices in euros (converted from minor units / cents).
 * Cached for 24 hours using unstable_cache.
 */
export const fetchCollectionData = unstable_cache(
    async (categoryId?: number, lang?: string): Promise<{ minPrice: number; maxPrice: number }> => {
        try {
            const language = await resolveLanguage(lang);
            const baseUrl = new URL(WC_STORE_URL);
            const params = new URLSearchParams({
                per_page: '1',
                orderby: 'price',
            });
            if (categoryId) {
                params.set('category', categoryId.toString());
            }

            // Fetch cheapest and most expensive products in parallel
            const [cheapestRes, expensiveRes] = await Promise.all([
                fetch(`${baseUrl}?${params.toString()}&order=asc`, { next: { revalidate: 86400 } }),
                fetch(`${baseUrl}?${params.toString()}&order=desc`, { next: { revalidate: 86400 } }),
            ]);

            if (!cheapestRes.ok || !expensiveRes.ok) {
                throw new Error('Failed to fetch price range');
            }

            const cheapest: StoreProduct[] = await cheapestRes.json();
            const expensive: StoreProduct[] = await expensiveRes.json();

            // Extract prices (API returns in minor units / cents)
            const minPrice = cheapest.length > 0
                ? Math.floor(parseInt(cheapest[0].prices.price) / 100)
                : 0;
            const maxPrice = expensive.length > 0
                ? Math.ceil(parseInt(expensive[0].prices.price) / 100)
                : 2000;

            return { minPrice, maxPrice };
        } catch (error) {
            console.error('Error fetching price range:', error);
            return { minPrice: 0, maxPrice: 2000 };
        }
    },
    ['collection-data-cache'],
    { revalidate: 86400, tags: ['products', 'prices'] }
);

/**
 * Fetches ALL products in a category and computes attribute term + brand counts.
 * Returns attributes (Map: taxonomy → AttributeTerm[]) and brands (Brand[]),
 * all with counts specific to this category.
 * Cached for 1 hour using unstable_cache.
 */
export const fetchCategoryAttributeCounts = unstable_cache(
    async (
        categoryId?: number,
        lang?: string
    ): Promise<{
        attributes: Record<string, import('./types').AttributeTerm[]>;
        brands: import('./types').Brand[];
    }> => {
        const emptyResult = { attributes: {} as Record<string, import('./types').AttributeTerm[]>, brands: [] as import('./types').Brand[] };

        try {
            const language = await resolveLanguage(lang);
            // Fetch products (up to 100) to determine attribute counts
            const params = new URLSearchParams({
                per_page: '100',
            });

            if (categoryId) {
                params.append('category', categoryId.toString());
            }

            const url = `${WC_STORE_URL}?${params.toString()}`;
            const response = await fetch(url, { next: { revalidate: 3600 } });

            if (!response.ok) {
                throw new Error('Failed to fetch products for attribute counts');
            }

            const rawProducts: StoreProduct[] = await response.json();
            // Filter by language using category IDs (API-level filtering doesn't work with WPML)
            const products = rawProducts.filter(p => isProductForLanguage(p, language));

            // --- Count attribute terms ---
            const countMap = new Map<string, Map<string, { id: number; name: string; slug: string; count: number }>>();

            // --- Count brands ---
            const brandMap = new Map<number, { id: number; name: string; slug: string; count: number }>();

            for (const product of products) {
                // Count attributes
                if (product.attributes) {
                    for (const attr of product.attributes) {
                        const taxonomy = attr.taxonomy;
                        if (!taxonomy) continue;

                        if (!countMap.has(taxonomy)) {
                            countMap.set(taxonomy, new Map());
                        }

                        const termMap = countMap.get(taxonomy)!;
                        for (const term of attr.terms) {
                            if (termMap.has(term.slug)) {
                                termMap.get(term.slug)!.count++;
                            } else {
                                termMap.set(term.slug, {
                                    id: term.id,
                                    name: term.name,
                                    slug: term.slug,
                                    count: 1
                                });
                            }
                        }
                    }
                }

                // Count brands
                if (product.brands) {
                    for (const brand of product.brands) {
                        if (brandMap.has(brand.id)) {
                            brandMap.get(brand.id)!.count++;
                        } else {
                            brandMap.set(brand.id, {
                                id: brand.id,
                                name: brand.name,
                                slug: brand.slug,
                                count: 1
                            });
                        }
                    }
                }
            }

            // Convert to final structures
            const attributes: Record<string, import('./types').AttributeTerm[]> = {};
            for (const [taxonomy, termMap] of countMap) {
                attributes[taxonomy] = Array.from(termMap.values());
            }

            const brands = Array.from(brandMap.values());

            return { attributes, brands };
        } catch (error) {
            console.error('Error fetching category attribute counts:', error);
            return emptyResult;
        }
    },
    ['category-attribute-counts-cache'],
    { revalidate: 3600, tags: ['products', 'attributes', 'brands'] }
);
