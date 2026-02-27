import { unstable_cache } from 'next/cache';
import { StoreProduct, ProductResult, ProductResponse } from './types';
import { WC_STORE_URL } from './config';
import { resolveLanguage } from './language';
import { getAuthHeaders, getWooCommerceUrl } from './auth';

// Minimal shape of a WooCommerce wc/v3 product for featured listing
interface WcV3Product {
    id: number;
    name: string;
    slug: string;
    price: string;
    regular_price: string;
    sale_price: string;
    on_sale: boolean;
    description: string;
    short_description: string;
    sku: string;
    stock_status: string;
    stock_quantity: number | null;
    images: Array<{
        id: number;
        src: string;
        name: string;
        alt: string;
    }>;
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
        brands: product.brands || []
    };
}

// Note: getAuthHeaders is now imported from './auth'

// ─── Featured Products via wc/v3 (language-aware) ──────────────────────────────

/**
 * Fetch a small set of "featured" products using the WooCommerce wc/v3 API.
 * This endpoint natively supports wpml_language, so results can vary by language.
 */
export async function fetchFeaturedProducts(
    perPage: number = 12,
    lang?: string
): Promise<ProductResponse> {
    try {
        const language = await resolveLanguage(lang);
        const baseUrl = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
        const headers = getAuthHeaders();

        async function fetchPage(params: URLSearchParams) {
            const response = await fetch(
                `${baseUrl}/wp-json/wc/v3/products?${params.toString()}`,
                {
                    headers,
                    next: { revalidate: 60 },
                }
            );

            if (!response.ok) {
                console.error(`Failed to fetch products (wc/v3): ${response.status}`);
                return { products: [] as WcV3Product[], total: 0, totalPages: 0 };
            }

            const total = parseInt(response.headers.get('X-WP-Total') || '0', 10);
            const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '0', 10);
            const data: WcV3Product[] = await response.json();
            return { products: data, total, totalPages };
        }

        // 1) Try featured products first
        const featuredParams = new URLSearchParams({
            per_page: perPage.toString(),
            status: 'publish',
            featured: 'true',
            wpml_language: language,
        });
        let { products: rawProducts, total, totalPages } = await fetchPage(featuredParams);

        // 2) Fallback: latest products if there are no featured ones
        if (rawProducts.length === 0) {
            const latestParams = new URLSearchParams({
                per_page: perPage.toString(),
                status: 'publish',
                orderby: 'date',
                order: 'desc',
                wpml_language: language,
            });
            const fallback = await fetchPage(latestParams);
            rawProducts = fallback.products;
            total = fallback.total;
            totalPages = fallback.totalPages;
        }
        const products: ProductResult[] = rawProducts.map((p) => {
            const price = parseFloat(p.price || p.regular_price || '0');
            const regular = parseFloat(p.regular_price || p.price || '0');
            const isOnSale = p.on_sale && regular > 0 && price < regular;
            const salePercentage = isOnSale
                ? Math.round(((regular - price) / regular) * 100)
                : undefined;

            const image = p.images?.[0]?.src || '/product.png';
            const images = p.images?.map((img) => img.src) || ['/product.png'];

            const availability =
                p.stock_status === 'outofstock'
                    ? 'Out of Stock'
                    : p.stock_status === 'onbackorder'
                        ? 'Available on backorder'
                        : 'In Stock';

            return {
                id: p.id.toString(),
                title: p.name,
                price,
                originalPrice: isOnSale ? regular : undefined,
                image,
                images,
                condition: 'New',
                isOnSale,
                salePercentage,
                availability,
                description: p.description || '',
                shortDescription: p.short_description || '',
                sku: p.sku || '',
                stockStatus: p.stock_status,
                stockQuantity: p.stock_quantity ?? null,
                slug: p.slug,
            };
        });

        return { products, total, totalPages };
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
        const params = new URLSearchParams({
            per_page: perPage.toString(),
            page: page.toString(),
            search: search,
            orderby: orderBy,
            order: order,
            wpml_language: language,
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

        // Map to internal format
        const allProducts = data.map(mapStoreProductToResult);

        // Deduplicate by ID
        const uniqueProductsMap = new Map<string, ProductResult>();
        allProducts.forEach(p => {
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
        const url = `${WC_STORE_URL}?slug=${slug}&wpml_language=${language}`;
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
                wpml_language: language,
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
                wpml_language: language,
            });

            if (categoryId) {
                params.append('category', categoryId.toString());
            }

            const url = `${WC_STORE_URL}?${params.toString()}`;
            const response = await fetch(url, { next: { revalidate: 3600 } });

            if (!response.ok) {
                throw new Error('Failed to fetch products for attribute counts');
            }

            const products: StoreProduct[] = await response.json();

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
