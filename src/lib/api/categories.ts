import { Category } from './types';
import { WP_API_URL } from './config';
import { resolveLanguage } from './language';

// Language-specific root category IDs (parent = 0)
// These are the top-level categories for each language
const LANGUAGE_ROOT_IDS: Record<string, number[]> = {
    'en': [2084, 2261, 2280], // Engine Parts, Engine Service Parts, Around the engine
    'de': [2485, 2489, 2532, 2498], // Motoren (x2), Motorenteile, Ersatzteile für Motoren
    'nl': [2466, 2546, 2499, 4109], // Engines, Motor onderdelen, Service Onderdelen, Rondom de motor
    'es': [2493, 2497, 2518, 4111], // Motores, Piezas de mantenimiento del motor, Piezas de motor, Alrededor del motor
};

// Language-specific slug patterns for additional filtering
const LANGUAGE_SLUG_PATTERNS: Record<string, string[]> = {
    'en': ['-parts', '-service', 'engine-parts', 'cooling-systems', 'electrical-systems', 'engine-block', 'air-filters', 'anodes', 'bellows'],
    'de': ['-teile', '-ersatzteile', 'motorenteile', 'elektrische-systeme', 'auspuffanlagen', 'ansaugsysteme'],
    'nl': ['-onderdelen', 'motor-onderdelen', 'elektrische-systemen', 'brandstofsystemen'],
    'es': ['-piezas', 'piezas-de-motor', 'alrededor-del-motor', 'aceites-y-liquidos', 'anodos', 'correas-trapezoidales'],
};

/**
 * Get the language-specific root category IDs
 */
function getLanguageRootIds(lang: string): number[] {
    return LANGUAGE_ROOT_IDS[lang] || LANGUAGE_ROOT_IDS['en'];
}

/**
 * Build a map of category ID to its root language category
 * This helps determine which language a category belongs to by traversing up the tree
 */
export function buildCategoryLanguageMap(categories: Category[]): Map<number, string> {
    const categoryMap = new Map<number, Category>();
    const languageMap = new Map<number, string>();

    // First, build a map of all categories by ID
    for (const cat of categories) {
        categoryMap.set(cat.id, cat);
    }

    // For each category, find its root language
    for (const cat of categories) {
        let current: Category | undefined = cat;
        const visited = new Set<number>();

        // Traverse up the tree to find the root
        while (current && !visited.has(current.id)) {
            visited.add(current.id);

            // Check if this is a root category for any language
            for (const [lang, rootIds] of Object.entries(LANGUAGE_ROOT_IDS)) {
                if (rootIds.includes(current.id)) {
                    languageMap.set(cat.id, lang);
                    break;
                }
            }

            if (languageMap.has(cat.id)) {
                break;
            }

            // Move up to parent
            current = categoryMap.get(current.parent);
        }
    }

    return languageMap;
}

/**
 * Check if a category belongs to a specific language
 */
function isCategoryForLanguage(category: Category, lang: string, allCategories: Category[]): boolean {
    const rootIds = getLanguageRootIds(lang);

    // Check if category itself is a root for this language
    if (rootIds.includes(category.id)) {
        return true;
    }

    // Build the language map and check
    const languageMap = buildCategoryLanguageMap(allCategories);
    const categoryLang = languageMap.get(category.id);

    if (categoryLang === lang) {
        return true;
    }

    // Fallback: use slug patterns
    const slug = category.slug.toLowerCase();
    const patterns = LANGUAGE_SLUG_PATTERNS[lang] || [];
    if (patterns.some(pattern => slug.includes(pattern))) {
        return true;
    }

    return false;
}

/**
 * Fetch all categories without language filtering (raw data)
 * Used internally for building language maps
 */
export async function fetchAllCategoriesRaw(): Promise<Category[]> {
    let allCategories: Category[] = [];
    let page = 1;
    const perPage = 100;
    const maxPages = 10; // Safety limit to prevent infinite loops

    while (page <= maxPages) {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=${perPage}&page=${page}&hide_empty=true`, {
            next: { revalidate: 3600, tags: ['categories-raw'] }
        });

        if (!response.ok) {
            if (page === 1) {
                console.error('Failed to fetch categories:', response.status);
                return []; // Return empty instead of throwing
            }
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
}

export async function fetchCategories(lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const allCategories = await fetchAllCategoriesRaw();

        // Filter categories by language since WPML doesn't filter the Store API
        const filteredCategories = allCategories.filter(cat => isCategoryForLanguage(cat, language, allCategories));

        return filteredCategories;
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export async function fetchCategoryBySlug(slug: string, lang?: string): Promise<Category | null> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?slug=${slug}`, {
            next: { revalidate: 3600, tags: [`category-${slug}-${language}`] }
        });

        if (!response.ok) {
            console.error(`Failed to fetch category with slug ${slug}:`, response.status);
            return null;
        }

        const categories: Category[] = await response.json();

        // Strict check: Ensure the returned category's slug matches the requested slug
        const matchingCategory = categories.find(c => c.slug === slug);

        // Also verify the category belongs to the requested language
        // For single category lookup, we need to fetch all categories to build the language map
        const allCatsForLookup = await fetchAllCategoriesRaw();
        if (matchingCategory && isCategoryForLanguage(matchingCategory, language, allCatsForLookup)) {
            return matchingCategory;
        }

        return null;
    } catch (error) {
        console.error(`Error fetching category with slug ${slug}:`, error);
        return null;
    }
}

export async function fetchSubCategories(parentId: number, lang?: string): Promise<Category[]> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=100&hide_empty=true&parent=${parentId}`, {
            next: { revalidate: 3600, tags: [`subcategories-${parentId}-${language}`] }
        });

        if (!response.ok) {
            console.error(`Failed to fetch subcategories for parent ${parentId}:`, response.status);
            return [];
        }

        const categories: Category[] = await response.json();

        // Filter subcategories by language
        // For subcategories, we need all categories to build the language map
        const allCatsForSub = await fetchAllCategoriesRaw();
        const filteredCategories = categories.filter(cat => isCategoryForLanguage(cat, language, allCatsForSub));

        return filteredCategories;
    } catch (error) {
        console.error(`Error fetching subcategories for parent ${parentId}:`, error);
        return [];
    }
}
