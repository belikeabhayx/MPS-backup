import { Category } from './types';
import { WP_API_URL } from './config';
import { resolveLanguage } from './language';

export async function fetchCategories(lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        let allCategories: Category[] = [];
        let page = 1;
        const perPage = 100;

        while (true) {
            const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=${perPage}&page=${page}&hide_empty=true&wpml_language=${language}`, {
                next: { revalidate: 86400 } // Cache for 24 hours
            });

            if (!response.ok) {
                if (page === 1) throw new Error('Failed to fetch categories');
                break;
            }

            const categories: Category[] = await response.json();

            if (categories.length === 0) {
                break;
            }

            allCategories = [...allCategories, ...categories];

            if (categories.length < perPage) {
                break;
            }

            page++;
        }

        return allCategories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function fetchCategoryBySlug(slug: string, lang?: string): Promise<Category | null> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?slug=${slug}&wpml_language=${language}`, {
            next: { revalidate: 86400 }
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

export async function fetchSubCategories(parentId: number, lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=100&hide_empty=true&parent=${parentId}&wpml_language=${language}`, {
            next: { revalidate: 86400 }
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch subcategories for parent ${parentId}`);
        }

        const categories: Category[] = await response.json();
        return categories;
    } catch (error) {
        console.error(`Error fetching subcategories for parent ${parentId}:`, error);
        return [];
    }
}
