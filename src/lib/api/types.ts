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
    description: string;
    short_description: string;
    sku: string;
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
    categories?: Array<{
        id: number;
        name: string;
        slug: string;
        link: string;
    }>;
    brands?: Array<{
        id: number;
        name: string;
        slug: string;
        link: string;
    }>;
    add_to_cart?: {
        minimum: number;
        maximum: number;
        multiple_of: number;
    };
}

export interface ProductResult {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    images?: string[];
    condition: 'New' | 'Used';
    isOnSale: boolean;
    salePercentage?: number;
    availability: string;
    description?: string;
    shortDescription?: string;
    sku?: string;
    stockStatus?: string;
    stockQuantity?: number | null;
    slug: string;
    attributes?: Array<{
        id: number;
        name: string;
        taxonomy: string;
        terms: Array<{
            id: number;
            name: string;
            slug: string;
        }>;
    }>;
    brands?: Array<{
        id: number;
        name: string;
        slug: string;
        link: string;
    }>;
    categories?: Array<{
        id: number;
        name: string;
        slug: string;
        link: string;
    }>;
}

export interface ProductResponse {
    products: ProductResult[];
    total: number;
    totalPages: number;
}

export interface Category {
    id: number;
    name: string;
    slug: string;
    count: number;
    parent: number;
    description?: string;
    extra_category_description?: string;
    link?: string;
    image?: {
        id: number;
        src: string;
        name: string;
        alt: string;
    } | null;
}

export interface Brand {
    id: number;
    name: string;
    slug: string;
    count: number;
    description?: string;
    link?: string;
}

export interface AttributeTerm {
    id: number;
    name: string;
    slug: string;
    count: number;
}

export interface ProductAttribute {
    id: number;
    name: string;
    slug: string;
    type: string;
    order_by: string;
    has_archives: boolean;
}

export interface Customer {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    username: string;
    display_name?: string; // Mapped from 'name' in WP User API
    billing: {
        first_name: string;
        last_name: string;
        company: string;
        address_1: string;
        address_2: string;
        city: string;
        state: string;
        postcode: string;
        country: string;
        email: string;
        phone: string;
    };
    shipping: {
        first_name: string;
        last_name: string;
        company: string;
        address_1: string;
        address_2: string;
        city: string;
        state: string;
        postcode: string;
        country: string;
    };
    avatar_url: string;
}
