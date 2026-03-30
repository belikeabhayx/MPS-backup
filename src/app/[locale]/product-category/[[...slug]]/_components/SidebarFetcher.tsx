import { cache, Suspense } from 'react';
import FilterSidebar from '@/components/listing/FilterSidebar';
import MobileFilterBar from '@/components/listing/MobileFilterBar';
import { fetchCategories, fetchSubCategories } from '@/lib/api/categories';
import { fetchCategoryAttributeCounts, fetchCollectionData, AppliedSidebarFilters } from '@/lib/api/products';
import { SidebarSkeleton } from './CategoryPageSkeletons';

export const getSidebarData = cache(async (categoryId: number | undefined, lang: string, enCategoryIdProp?: number, appliedFilters?: AppliedSidebarFilters) => {
    let categories: any[];
    let categoryData: { attributes: Record<string, any[]>; brands: any[]; categories?: Record<number, number> };
    let subcategories: any[];
    let priceRange: { minPrice: number; maxPrice: number };

    try {
        const results = await Promise.all([
            fetchCategories(lang),
            fetchCategoryAttributeCounts(categoryId, lang, appliedFilters),
            categoryId ? fetchSubCategories(categoryId, lang) : Promise.resolve([]),
        ]);
        categories = results[0] as any[];
        categoryData = results[1] as { attributes: Record<string, any[]>; brands: any[]; categories?: Record<number, number> };
        subcategories = results[2] as any[];

        const validCounts = categoryData.categories;
        if (validCounts) {
            subcategories = subcategories
                .filter(c => validCounts[c.id] && validCounts[c.id] > 0)
                .map(c => ({ ...c, count: validCounts[c.id] }));
                
            categories = categories
                .filter(c => validCounts[c.id] && validCounts[c.id] > 0)
                .map(c => ({ ...c, count: validCounts[c.id] }));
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
    } catch {
        categories = [];
        categoryData = { attributes: {}, brands: [], categories: {} };
        subcategories = [];
        priceRange = { minPrice: 0, maxPrice: 2000 };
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

