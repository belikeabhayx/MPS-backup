import { Category } from './types';
import { WP_API_URL, WC_API_BASE, getWcAuthHeader } from './config';
import { resolveLanguage } from './language';

// Categories are now filtered server-side via the wpml_language parameter in fetchCategories.

export async function fetchCategories(lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        const params = new URLSearchParams({
            per_page: '100',
            hide_empty: 'false', // Disable hide_empty for now to ensure all categories are fetched
            wpml_language: language
        });

        const url = `${WC_API_BASE}/products/categories?${params.toString()}`;
        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 3600, tags: [`categories-${language}`] }
        });

        if (!response.ok) {
            console.error('Error fetching categories:', response.status);
            return [];
        }

        return await response.json();
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function fetchCategoryBySlug(slug: string, lang?: string): Promise<Category | null> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        const params = new URLSearchParams({
            slug: slug,
            wpml_language: language
        });

        const url = `${WC_API_BASE}/products/categories?${params.toString()}`;

        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 3600, tags: [`category-${slug}-${language}`] }
        });

        if (!response.ok) {
            console.error(`[fetchCategoryBySlug] Failed to fetch category with slug ${slug}:`, response.status);
            return null;
        }

        const categories: Category[] = await response.json();

        if (categories.length === 1) {
            return categories[0];
        }

        // Match by slug (case-insensitive)
        const matchingCategory = categories.find(c => c.slug.toLowerCase() === slug.toLowerCase());

        if (matchingCategory) {
            return matchingCategory;
        }

        // Second fallback: search through all categories of this language manually
        const allLangCategories = await fetchCategories(lang);
        const fallbackMatch = allLangCategories.find(c => c.slug.toLowerCase() === slug.toLowerCase());

        return fallbackMatch || null;
    } catch (error) {
        console.error(`Error fetching category with slug ${slug}:`, error);
        return null;
    }
}

export async function fetchSubCategories(parentId: number, lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        const params = new URLSearchParams({
            per_page: '100',
            hide_empty: 'true',
            parent: parentId.toString(),
            wpml_language: language
        });

        const url = `${WC_API_BASE}/products/categories?${params.toString()}`;
        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 3600, tags: [`subcategories-${parentId}-${language}`] }
        });

        if (!response.ok) {
            console.error(`Failed to fetch subcategories for parent ${parentId}:`, response.status);
            return [];
        }

        return await response.json();
    } catch (error) {
        console.error(`Error fetching subcategories for parent ${parentId}:`, error);
        return [];
    }
}
