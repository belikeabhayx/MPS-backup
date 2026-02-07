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
    content: string;
}

export interface StoreProduct {
    id: number;
    name: string;
    slug: string;
    permalink: string;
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
    condition: 'New' | 'Used';
    isOnSale: boolean;
    salePercentage?: number;
    availability: string;
}

export interface ProductResponse {
    products: ProductResult[];
    total: number;
    totalPages: number;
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

export async function fetchProducts(query: string = '', page: number = 1, perPage: number = 24): Promise<ProductResponse> {
    try {
        const response = await fetch(`${WC_STORE_URL}?per_page=${perPage}&page=${page}&search=${encodeURIComponent(query)}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            console.error(`Failed to fetch products: ${response.status}`);
            return { products: [], total: 0, totalPages: 0 };
        }

        const total = parseInt(response.headers.get('u-total-rows') || response.headers.get('X-WP-Total') || '0', 10);
        const totalPages = parseInt(response.headers.get('u-total-pages') || response.headers.get('X-WP-TotalPages') || '0', 10);
        const data: StoreProduct[] = await response.json();

        const products = data.map((product) => {
            const image = product.images?.[0]?.src || '/product.png';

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
                condition: condition,
                isOnSale: isOnSale,
                salePercentage: salePercentage,
                availability: availability
            };
        });

        return { products, total, totalPages };
    } catch (error) {
        console.error('Error fetching products:', error);
        return { products: [], total: 0, totalPages: 0 };
    }
}
