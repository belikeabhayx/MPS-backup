import { cache, Suspense } from 'react';
import FilterSidebar from '@/components/listing/FilterSidebar';
import MobileFilterBar from '@/components/listing/MobileFilterBar';
import { fetchCategories, fetchSubCategories } from '@/lib/api/categories';
import { fetchCategoryAttributeCounts, fetchCollectionData, AppliedSidebarFilters } from '@/lib/api/products';
import { SidebarSkeleton } from './CategoryPageSkeletons';

export const getSidebarData = cache(async (categoryId: number | undefined, lang: string, enCategoryIdProp?: number, appliedFilters?: AppliedSidebarFilters) => {
    let categories: any[] = [];
    let categoryData: { attributes: Record<string, any[]>; brands: any[]; categories?: Record<number, number> } = { attributes: {}, brands: [], categories: {} };
    let subcategories: any[] = [];
    let priceRange: { minPrice: number; maxPrice: number } = { minPrice: 0, maxPrice: 2000 };

    try {
        const results = await Promise.allSettled([
            fetchCategories(lang),
            fetchCategoryAttributeCounts(categoryId, lang, appliedFilters),
            categoryId ? fetchSubCategories(categoryId, lang) : Promise.resolve([]),
        ]);
        
        categories = results[0].status === 'fulfilled' ? results[0].value as any[] : [];
        categoryData = results[1].status === 'fulfilled' ? results[1].value as any : { attributes: {}, brands: [], categories: {} };
        subcategories = results[2].status === 'fulfilled' ? results[2].value as any[] : [];

        const validCounts = categoryData.categories;
        const hasValidCounts = validCounts && Object.keys(validCounts).length > 0;

        if (hasValidCounts) {
            subcategories = subcategories
                .filter(c => validCounts[c.id] && validCounts[c.id] > 0)
                .map(c => ({ ...c, count: validCounts[c.id] }));
                
            categories = categories
                .filter(c => validCounts[c.id] && validCounts[c.id] > 0)
                .map(c => ({ ...c, count: validCounts[c.id] }));
        } else {
            // If we have no counts, we still want to show the category structure 
            // but without counts. This avoids the "vanishing sidebar" issue.
            subcategories = subcategories.map(c => ({ ...c, count: 0 }));
            // Only show top-level categories if we have no counts, to avoid a massive list
            categories = categories.filter(c => c.parent === 0).map(c => ({ ...c, count: 0 }));
        }

        // Find English category ID to fix WooCommerce WPML orderby=price bug
        let enCategoryId = enCategoryIdProp || categoryId;
        if (!enCategoryIdProp && categoryId && lang !== 'en' && categories) {
            const currentCat = categories.find(c => c.id === categoryId);
            if (currentCat?.translations?.en) {
                enCategoryId = currentCat.translations.en;
            }
        }

        priceRange = await fetchCollectionData(enCategoryId, 'en');
    } catch (error) {
        console.error('Error in getSidebarData:', error);
        // Fallback already initialized in the beginning of function
    }

    const conditionTerms = categoryData?.attributes?.['pa_condition'] || [];
    const modelTerms = categoryData?.attributes?.['pa_model'] || [];
    const oemTerms = categoryData?.attributes?.['pa_oem-or-aftermarket'] || [];
    const brands = categoryData?.brands || [];

    return { categories, subcategories, conditionTerms, modelTerms, oemTerms, brands, priceRange };
});

export async function SidebarFetcher({ categoryId, lang, dict, enCategoryId, appliedFilters }: { categoryId?: number, lang: string, dict: Record<string, any>, enCategoryId?: number, appliedFilters?: AppliedSidebarFilters }) {
    const data = await getSidebarData(categoryId, lang, enCategoryId, appliedFilters);
    return <FilterSidebar dict={dict} {...data} conditions={data.conditionTerms} models={data.modelTerms} oemTypes={data.oemTerms} />;
}

export function MobileSidebarFetcher({ categoryId, lang, dict, enCategoryId, appliedFilters }: { categoryId?: number, lang: string, dict: Record<string, any>, enCategoryId?: number, appliedFilters?: AppliedSidebarFilters }) {
    return (
        <MobileFilterBar dict={dict}>
            <Suspense fallback={<SidebarSkeleton />}>
                <MobileSidebarContent categoryId={categoryId} lang={lang} dict={dict} enCategoryId={enCategoryId} appliedFilters={appliedFilters} />
            </Suspense>
        </MobileFilterBar>
    );
}

async function MobileSidebarContent({ categoryId, lang, dict, enCategoryId, appliedFilters }: { categoryId?: number, lang: string, dict: Record<string, any>, enCategoryId?: number, appliedFilters?: AppliedSidebarFilters }) {
    const data = await getSidebarData(categoryId, lang, enCategoryId, appliedFilters);
    return <FilterSidebar dict={dict} {...data} conditions={data.conditionTerms} models={data.modelTerms} oemTypes={data.oemTerms} />;
}
