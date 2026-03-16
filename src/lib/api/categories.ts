import { Category } from './types';
import { WP_API_URL, WC_API_BASE, getWcAuthHeader } from './config';
import { resolveLanguage } from './language';

// WooCommerce v3 product type for category extraction
interface WcV3Product {
    id: number;
    categories: Array<{ id: number; name: string; slug: string; link: string }>;
}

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

/**
 * Fetch categories that have products for a specific brand
 * This queries products by brand and extracts unique categories
 */
export async function fetchCategoriesByBrand(brandId: number, lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        // Fetch products for this brand
        const params = new URLSearchParams({
            per_page: '100',
            brand: brandId.toString(),
            wpml_language: language
        });

        const url = `${WC_API_BASE}/products?${params.toString()}`;
        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 3600, tags: [`brand-categories-${brandId}-${language}`] }
        });

        if (!response.ok) {
            console.error(`Failed to fetch products for brand ${brandId}:`, response.status);
            return [];
        }

        const products: WcV3Product[] = await response.json();

        // Extract unique categories from products
        const categoryMap = new Map<number, Category>();
        for (const product of products) {
            for (const cat of product.categories) {
                if (!categoryMap.has(cat.id)) {
                    categoryMap.set(cat.id, {
                        id: cat.id,
                        name: cat.name,
                        slug: cat.slug,
                        count: 0,
                        parent: 0,
                        link: cat.link
                    });
                }
            }
        }

        return Array.from(categoryMap.values());
    } catch (error) {
        console.error(`Error fetching categories for brand ${brandId}:`, error);
        return [];
    }
}

/**
 * Fetch subcategories (models) that have products for a specific brand and parent category
 * This queries products by brand and category, then extracts child categories
 */
export async function fetchModelsByBrandAndCategory(brandId: number, categoryId: number, lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const authHeader = getWcAuthHeader();

        // Fetch products for this brand and category
        const params = new URLSearchParams({
            per_page: '100',
            brand: brandId.toString(),
            category: categoryId.toString(),
            wpml_language: language
        });

        const url = `${WC_API_BASE}/products?${params.toString()}`;
        const response = await fetch(url, {
            headers: { Authorization: authHeader },
            next: { revalidate: 3600, tags: [`brand-category-models-${brandId}-${categoryId}-${language}`] }
        });

        if (!response.ok) {
            console.error(`Failed to fetch products for brand ${brandId} and category ${categoryId}:`, response.status);
            return [];
        }

        const products: WcV3Product[] = await response.json();

        // Fetch all categories to determine parent-child relationships
        const allCategories = await fetchCategories(lang);
        const categoryMap = new Map<number, Category>();
        
        for (const cat of allCategories) {
            categoryMap.set(cat.id, cat);
        }

        // Extract child categories (models) that are children of the selected category
        const modelMap = new Map<number, Category>();
        for (const product of products) {
            for (const cat of product.categories) {
                const fullCat = categoryMap.get(cat.id);
                // Include if this category is a child of the selected category
                if (fullCat && fullCat.parent === categoryId) {
                    modelMap.set(cat.id, fullCat);
                }
            }
        }

        return Array.from(modelMap.values());
    } catch (error) {
        console.error(`Error fetching models for brand ${brandId} and category ${categoryId}:`, error);
        return [];
    }
}