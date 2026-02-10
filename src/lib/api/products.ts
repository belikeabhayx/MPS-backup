import { StoreProduct, ProductResult, ProductResponse } from './types';
import { WC_STORE_URL } from './config';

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
    attribute?: string,
    attributeTermSlug?: string
): Promise<ProductResponse> {
    try {
        const params = new URLSearchParams({
            per_page: perPage.toString(),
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

        if (minPrice !== undefined) {
            params.append('min_price', minPrice.toString());
        }
        if (maxPrice !== undefined) {
            params.append('max_price', maxPrice.toString());
        }

        if (attribute && attributeTermSlug) {
            // WC Store API requires literal brackets in query keys.
            // URLSearchParams encodes them as %5B/%5D which WooCommerce ignores.
            // We append these manually to the URL string below.
        }

        let url = `${WC_STORE_URL}?${params.toString()}`;
        if (attribute && attributeTermSlug) {
            url += `&attributes[0][attribute]=${encodeURIComponent(attribute)}&attributes[0][slug][0]=${encodeURIComponent(attributeTermSlug)}`;
        }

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

export async function fetchProductBySlug(slug: string): Promise<ProductResult | null> {
    try {
        const url = `${WC_STORE_URL}?slug=${slug}`;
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
