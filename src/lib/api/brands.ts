import { Brand } from './types';
import { WP_API_URL } from './config';
import { resolveLanguage } from './language';

// Language-specific root category IDs for ENGINE BRANDS only (parent = 0)
// These are the actual engine manufacturer brands for each language
// Mapping based on child category language analysis
const LANGUAGE_BRAND_ROOT_IDS: Record<string, number[]> = {
    'en': [4435, 4536, 4283, 4437], // Sole, Vetus (EN), Volvo Penta (EN), Yanmar (EN)
    'de': [4541, 4308, 4441], // Vetus (DE), Volvo Penta (DE), Yanmar (DE)
    'nl': [4543, 4303, 4444], // Vetus (NL), Volvo Penta (NL), Yanmar (NL)
    'es': [4539, 4302, 4448], // Vetus (ES), Volvo Penta (ES), Yanmar (ES)
};

// Brand slug mappings to identify same brand across languages
const BRAND_SLUGS = ['sole', 'vetus', 'volvo-penta', 'yanmar'];

/**
 * Check if a brand (root category) belongs to a specific language
 * Brands are root categories (parent=0) that represent engine brands
 */
function isBrandForLanguage(brand: Brand, lang: string): boolean {
    const rootIds = LANGUAGE_BRAND_ROOT_IDS[lang];
    if (!rootIds) return false;

    // Check if this brand's ID is in the language-specific list
    return rootIds.includes(brand.id);
}

/**
 * Fetch all root categories (parent=0) which represent brands
 * Used internally for filtering
 */
async function fetchAllBrandsRaw(): Promise<Brand[]> {
    let allBrands: Brand[] = [];
    let page = 1;
    const perPage = 100;

    while (true) {
        // Fetch categories with parent=0 (root categories) - these are the brands
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/store/products/categories')}?per_page=${perPage}&page=${page}&parent=0&hide_empty=true`, {
            next: { revalidate: 3600, tags: ['brands-raw'] }
        });

        if (!response.ok) {
            if (page === 1) {
                console.error(`Failed to fetch brands: ${response.status}`);
                throw new Error('Failed to fetch brands');
            }
            break;
        }

        const brands: Brand[] = await response.json();

        if (brands.length === 0) {
            break;
        }

        allBrands = [...allBrands, ...brands];

        if (brands.length < perPage) {
            break;
        }

        page++;
    }

    return allBrands;
}

export async function fetchBrands(lang?: string): Promise<Brand[]> {
    try {
        const language = await resolveLanguage(lang);
        const allBrands = await fetchAllBrandsRaw();

        // Filter brands by language since WPML doesn't filter the API
        const filteredBrands = allBrands.filter((brand: Brand) => isBrandForLanguage(brand, language));

        return filteredBrands;
    } catch (error) {
        console.error('Error fetching brands:', error);
        return [];
    }
}

export async function fetchBrandBySlug(slug: string, lang?: string): Promise<Brand | null> {
    try {
        const language = await resolveLanguage(lang);
        const allBrands = await fetchAllBrandsRaw();

        // Find brand by slug
        const brand = allBrands.find((b: Brand) => b.slug === slug);

        // Verify the brand belongs to the requested language
        if (brand && isBrandForLanguage(brand, language)) {
            return brand;
        }

        return null;
    } catch (error) {
        console.error(`Error fetching brand with slug ${slug}:`, error);
        return null;
    }
}
