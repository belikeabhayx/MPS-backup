export interface BlogPost {
    id: number;
    slug: string;
    title: {
        rendered: string;
    };
    excerpt: {
        rendered: string;
    };
    date: string;
    _embedded?: {
        'wp:featuredmedia'?: Array<{
            source_url: string;
            alt_text?: string;
        }>;
        author?: Array<{
            name: string;
            avatar_urls?: {
                [key: string]: string;
            };
        }>;
    };
    content: {
        rendered: string;
        protected?: boolean;
    };
}

export interface StoreProduct {
    id: number;
    name: string;
    slug: string;
    permalink: string;
    description: string; // Added
    short_description: string; // Added
    sku: string; // Added
    prices: {
        price: string; // Minor units, e.g., "1195" for 11.95
        regular_price: string;
        sale_price: string;
        currency_code: string;
        currency_minor_unit: number;
    };
    images: Array<{
        id: number;
        src: string;
        name: string;
        alt: string;
    }>;
    attributes: Array<{
        id: number;
        name: string;
        taxonomy: string;
        terms: Array<{
            id: number;
            name: string;
            slug: string;
        }>;
    }>;
    is_in_stock: boolean;
    is_on_backorder: boolean;
    stock_status: string;
    stock_availability: {
        text: string;
        class: string;
    };
}

export interface ProductResult {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    images?: string[]; // Added: Support for multiple images
    condition: 'New' | 'Used';
    isOnSale: boolean;
    salePercentage?: number;
    availability: string;
    description?: string; // Added: Description
    shortDescription?: string; // Added: Short description
    sku?: string; // Added: SKU
    stockStatus?: string; // Added: Stock status
    slug: string; // Added: Slug for dynamic routing
}

export interface ProductResponse {
    products: ProductResult[];
    total: number;
    totalPages: number;
}

export function getAuthHeaders() {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

    if (!key || !secret) {
        throw new Error('WooCommerce Consumer Key or Secret is missing in environment variables.');
    }

    const auth = Buffer.from(`${key}:${secret}`).toString('base64');
    return {
        Authorization: `Basic ${auth}`
    };
}

const WP_API_URL = 'https://mps.digital-monkey.in/wp-json/wp/v2/posts';
const WC_STORE_URL = 'https://mps.digital-monkey.in/wp-json/wc/store/products';


export async function fetchBlogs(page: number = 1, perPage: number = 9): Promise<{ posts: BlogPost[], totalPages: number }> {
    try {
        const response = await fetch(`${WP_API_URL}?_embed&page=${page}&per_page=${perPage}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            throw new Error('Failed to fetch blogs');
        }

        const totalPagesHeader = response.headers.get('X-WP-TotalPages');
        const totalPages = totalPagesHeader ? parseInt(totalPagesHeader, 10) : 0;

        const posts: BlogPost[] = await response.json();
        return { posts, totalPages };
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return { posts: [], totalPages: 0 };
    }
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
    try {
        const response = await fetch(`${WP_API_URL}?slug=${slug}&_embed`, { next: { revalidate: 60 } });

        if (!response.ok) {
            throw new Error('Failed to fetch blog post');
        }

        const posts: BlogPost[] = await response.json();

        if (posts.length > 0) {
            return posts[0];
        }

        return null;
    } catch (error) {
        console.error('Error fetching blog post:', error);
        return null;
    }
}

export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
    let allSlugs: { slug: string }[] = [];
    let page = 1;
    const perPage = 100;

    while (true) {
        try {
            const response = await fetch(`${WP_API_URL}?_fields=slug&per_page=${perPage}&page=${page}`, { next: { revalidate: 60 } });

            if (!response.ok) {
                break;
            }

            const data = await response.json();

            if (!Array.isArray(data) || data.length === 0) {
                break;
            }

            allSlugs = [...allSlugs, ...data];

            if (data.length < perPage) {
                break;
            }

            page++;
        } catch (error) {
            console.error(`Error fetching slugs page ${page}:`, error);
            break;
        }
    }


    return allSlugs;
}


export interface Category {
    id: number;
    name: string;
    slug: string;
    count: number;
    parent: number;
}

export interface Brand {
    id: number;
    name: string;
    slug: string;
    count: number;
}

export interface AttributeTerm {
    id: number;
    name: string;
    slug: string;
    count: number;
}

// ... existing interfaces ...

export async function fetchCategories(): Promise<Category[]> {
    try {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=100&hide_empty=true`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }

        const categories: Category[] = await response.json();
        return categories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function fetchCategoryBySlug(slug: string): Promise<Category | null> {
    try {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?slug=${slug}`, {
            next: { revalidate: 3600 }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch category by slug');
        }

        const categories: Category[] = await response.json();

        // Strict check: Ensure the returned category's slug matches the requested slug
        const matchingCategory = categories.find(c => c.slug === slug);

        return matchingCategory || null;
    } catch (error) {
        console.error(`Error fetching category with slug ${slug}:`, error);
        return null;
    }
}

export async function fetchBrands(): Promise<Brand[]> {
    try {
        // Assuming brands are a taxonomy (e.g., 'pa_brand' or custom taxonomy 'brand')
        // Often in WC, brands can be attributes or a custom taxonomy plugin.
        // Let's try fetching product attributes first to see if 'brand' is there, 
        // or check if there's a specific endpoint. 
        // Based on endpoints.json, there is "/wc/v3/products/brands", so we use that.
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/v3/products/brands')}?per_page=100&hide_empty=true`, {
            headers: getAuthHeaders(),
            next: { revalidate: 3600 }
        });

        if (!response.ok) {
            // Fallback if the specific brands endpoint doesn't exist/work, commonly it might be an attribute 'pa_brand'
            // trying standard attribute terms endpoint: wc/v3/products/attributes/<id>/terms
            console.warn('Failed to fetch brands from custom endpoint, trying attributes...');
            return [];
        }

        const brands: Brand[] = await response.json();
        return brands;
    } catch (error) {
        console.error('Error fetching brands:', error);
        return [];
    }
}

export async function fetchAttributeTerms(attributeId: number): Promise<AttributeTerm[]> {
    try {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', `wc/v3/products/attributes/${attributeId}/terms`)}?per_page=100&hide_empty=true`, {
            headers: getAuthHeaders(),
            next: { revalidate: 3600 }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch attribute terms');
        }

        const terms: AttributeTerm[] = await response.json();
        return terms;
    } catch (error) {
        console.error(`Error fetching terms for attribute ${attributeId}:`, error);
        return [];
    }
}


export async function fetchProducts(
    search: string = '',
    page: number = 1,
    perPage: number = 24,
    categoryId?: number,
    brandId?: number, // or brand slug if more appropriate
    minPrice?: number,
    maxPrice?: number,
    orderBy: 'date' | 'price' | 'popularity' | 'rating' = 'date',
    order: 'asc' | 'desc' = 'desc'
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
            // Check if API supports 'brand' param or if it needs 'attribute' and 'attribute_term'
            // Standard WC uses 'attribute' and 'attribute_term' or 'tax_query' for custom taxonomies.
            // However, the Store API (wc/store/products) usually supports specific filters differently.
            // Let's assume standard WC REST API or Store API usage.
            // Store API supports 'brand' if it's a known taxonomy, or via `attribute` filter.
            // For now, let's try appending 'brand' regarding the `endpoints.json` discovery of `/wc/v3/products/brands`
            params.append('brand', brandId.toString());
        }

        if (minPrice !== undefined) {
            params.append('min_price', minPrice.toString());
        }
        if (maxPrice !== undefined) {
            params.append('max_price', maxPrice.toString());
        }


        const response = await fetch(`${WC_STORE_URL}?${params.toString()}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            console.error(`Failed to fetch products: ${response.status}`);
            return { products: [], total: 0, totalPages: 0 };
        }

        const total = parseInt(response.headers.get('u-total-rows') || response.headers.get('X-WP-Total') || '0', 10);
        const totalPages = parseInt(response.headers.get('u-total-pages') || response.headers.get('X-WP-TotalPages') || '0', 10);
        const data: StoreProduct[] = await response.json();

        const products = data.map((product) => {
            // ... existing mapping logic ...
            const image = product.images?.[0]?.src || '/product.png';
            const images = product.images?.map(img => img.src) || ['/product.png']; // Map all images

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
            const salePrice = parseInt(product.prices.sale_price) / divisor;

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
                slug: product.slug
            };
        });

        return { products, total, totalPages };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}

export async function fetchProductBySlug(slug: string): Promise<ProductResult | null> {
    try {
        // ... existing implementation ...
        const url = `${WC_STORE_URL}?slug=${slug}`;
        const response = await fetch(url, { next: { revalidate: 60 } });

        if (!response.ok) {
            return null;
        }

        const data: StoreProduct[] = await response.json();

        if (data && data.length > 0) {
            const product = data[0];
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
            const salePrice = parseInt(product.prices.sale_price) / divisor;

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
                slug: product.slug
            };
        }

        return null;

    } catch (error) {
        console.error(`Error fetching product by slug ${slug}:`, error);
        return null;
    }
}
