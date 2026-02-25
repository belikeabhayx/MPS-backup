import { Category } from './types';
import { WP_API_URL } from './config';
import { getLanguage } from './language';

export async function fetchCategories(): Promise<Category[]> {
    try {
        const lang = await getLanguage();
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=100&hide_empty=true&wpml_language=${lang}`, {
            next: { revalidate: 86400 } // Cache for 24 hours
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
        const lang = await getLanguage();
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?slug=${slug}&wpml_language=${lang}`, {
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

export async function fetchSubCategories(parentId: number): Promise<Category[]> {
    try {
        const lang = await getLanguage();
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=100&hide_empty=true&parent=${parentId}&wpml_language=${lang}`, {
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
