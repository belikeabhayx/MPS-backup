import { cache, Suspense } from 'react';
import FilterSidebar from '@/components/listing/FilterSidebar';
import MobileFilterBar from '@/components/listing/MobileFilterBar';
import { fetchCategories, fetchSubCategories } from '@/lib/api/categories';
import { fetchCategoryAttributeCounts, fetchCollectionData } from '@/lib/api/products';
import { SidebarSkeleton } from './CategoryPageSkeletons';

export const getSidebarData = cache(async (categoryId: number | undefined, lang: string) => {
    let categories: any[];
    let categoryData: { attributes: Record<string, any[]>; brands: any[] };
    let subcategories: any[];
    let priceRange: { minPrice: number; maxPrice: number };

    try {
        const results = await Promise.all([
            fetchCategories(lang),
            fetchCategoryAttributeCounts(categoryId, lang),
            categoryId ? fetchSubCategories(categoryId, lang) : Promise.resolve([]),
        ]);
        categories = results[0] as any[];
        categoryData = results[1] as { attributes: Record<string, any[]>; brands: any[] };
        subcategories = results[2] as any[];

        // Find English category ID to fix WooCommerce WPML orderby=price bug
        let enCategoryId = categoryId;
        if (categoryId && lang !== 'en' && categories) {
            const currentCat = categories.find(c => c.id === categoryId);
            if (currentCat?.translations?.en) {
                enCategoryId = currentCat.translations.en;
            }
        }

        priceRange = await fetchCollectionData(enCategoryId, 'en');
    } catch {
        categories = [];
        categoryData = { attributes: {}, brands: [] };
        subcategories = [];
        priceRange = { minPrice: 0, maxPrice: 2000 };
    }

    const conditionTerms = categoryData?.attributes?.['pa_condition'] || [];
    const modelTerms = categoryData?.attributes?.['pa_model'] || [];
    const oemTerms = categoryData?.attributes?.['pa_oem-or-aftermarket'] || [];
    const brands = categoryData?.brands || [];

    return { categories, subcategories, conditionTerms, modelTerms, oemTerms, brands, priceRange };
});

export async function SidebarFetcher({ categoryId, lang, dict }: { categoryId?: number, lang: string, /* eslint-disable-next-line @typescript-eslint/no-explicit-any */ dict: any }) {
    const data = await getSidebarData(categoryId, lang);
    return <FilterSidebar dict={dict} {...data} conditions={data.conditionTerms} models={data.modelTerms} oemTypes={data.oemTerms} />;
}

export function MobileSidebarFetcher({ categoryId, lang, dict }: { categoryId?: number, lang: string, /* eslint-disable-next-line @typescript-eslint/no-explicit-any */ dict: any }) {
    return (
        <MobileFilterBar dict={dict}>
            <Suspense fallback={<SidebarSkeleton />}>
                <MobileSidebarContent categoryId={categoryId} lang={lang} dict={dict} />
            </Suspense>
        </MobileFilterBar>
    );
}

async function MobileSidebarContent({ categoryId, lang, dict }: { categoryId?: number, lang: string, dict: any }) {
    const data = await getSidebarData(categoryId, lang);
    return <FilterSidebar dict={dict} {...data} conditions={data.conditionTerms} models={data.modelTerms} oemTypes={data.oemTerms} />;
}
