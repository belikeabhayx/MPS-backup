import type { MetadataRoute } from 'next';
import { fetchProducts } from '@/lib/api/products';
import { fetchCategories } from '@/lib/api/categories';
import { getAllPostSlugs } from '@/lib/api/blogs';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    // Static routes
    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/about-us`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/contact-us`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/blogs`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: `${BASE_URL}/product-category`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/privacy-policy`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/terms-conditions`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/payment-delivery`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/right-of-withdrawal`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/legal-notice`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/cookie-policy`,
            lastModified: new Date(),
            changeFrequency: 'yearly',
            priority: 0.3,
        },
    ];

    // Fetch all products - default to 'en' for sitemap
    let productRoutes: MetadataRoute.Sitemap = [];
    try {
        const { products } = await fetchProducts('', 1, 1000, undefined, undefined, undefined, undefined, 'date', 'desc', [], 'en');
        productRoutes = products.map((product) => ({
            url: `${BASE_URL}/product/${product.slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        }));
    } catch {
        // silently skip if fetch fails
    }

    // Fetch all blog posts
    let blogRoutes: MetadataRoute.Sitemap = [];
    try {
        const posts = await getAllPostSlugs();
        blogRoutes = posts.map((post) => ({
            url: `${BASE_URL}/blogs/${post.slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        }));
    } catch {
        // silently skip if fetch fails
    }

    // Fetch all categories - default to 'en' for sitemap
    let categoryRoutes: MetadataRoute.Sitemap = [];
    try {
        const categories = await fetchCategories('en');
        categoryRoutes = categories.map((cat) => ({
            url: `${BASE_URL}/product-category/${cat.slug}`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.8,
        }));
    } catch {
        // silently skip if fetch fails
    }

    return [...staticRoutes, ...productRoutes, ...blogRoutes, ...categoryRoutes];
}
