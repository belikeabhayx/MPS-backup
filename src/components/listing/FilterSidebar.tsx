"use client"

import { Suspense, useTransition } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import type { Category, Brand, AttributeTerm } from '@/lib/api/types'
import FilterCheckboxGroup from '@/components/listing/FilterCheckboxGroup'
import PriceFilter from '@/components/listing/PriceFilter'

interface FilterSidebarProps {
    categories: Category[];
    brands: Brand[];
    subcategories?: Category[];
    conditions?: AttributeTerm[];
    models?: AttributeTerm[];
    oemTypes?: AttributeTerm[];
    priceRange?: { minPrice: number; maxPrice: number };
    dict?: any;
}

const FilterSidebarContent = ({ categories, brands, subcategories = [], conditions = [], models = [], oemTypes = [], priceRange, dict }: FilterSidebarProps) => {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const [isPending, startTransition] = useTransition()

    // Dynamic price range from collection data, fallback to 0-2000
    const rangeMin = priceRange?.minPrice ?? 0;
    const rangeMax = priceRange?.maxPrice ?? 2000;

    const initialMinPrice = searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!) : rangeMin;
    const initialMaxPrice = searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!) : rangeMax;

    // Selected filter states
    const selectedCategory = searchParams.get('category') ? parseInt(searchParams.get('category')!) : null;
    const selectedSubCat = searchParams.get('subcat') ? parseInt(searchParams.get('subcat')!) : null;
    const selectedBrand = searchParams.get('brand') ? parseInt(searchParams.get('brand')!) : null;
    const selectedCondition = searchParams.get('attr_pa_condition') || null;
    const selectedModel = searchParams.get('attr_pa_model') || null;
    const selectedOem = searchParams.get('attr_pa_oem-or-aftermarket') || null;

    // Update URL on filter change (use full pathname to preserve locale)
    const updateFilter = (key: string, value: string | number | null) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value === null) {
            params.delete(key)
        } else {
            params.set(key, value.toString())
        }
        params.set('page', '1')
        
        // Remove page segments from pathname to go back to page 1
        const cleanPathname = pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/\d+\/page\/?$/, '')
        
        startTransition(() => {
            router.push(`${cleanPathname}?${params.toString()}`, { scroll: false })
        })
    }

    const applyPriceFilter = (min: number, max: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('min_price', min.toString())
        params.set('max_price', max.toString())
        params.set('page', '1')

        // Remove page segments from pathname to go back to page 1
        const cleanPathname = pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/\d+\/page\/?$/, '')

        startTransition(() => {
            router.push(`${cleanPathname}?${params.toString()}`, { scroll: false })
        })
    }



    return (
        <div className="bg-[#F8FAFC] p-6 rounded-lg w-full relative">
            {isPending && (
                <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center rounded-lg">
                    <Loader2 className="w-8 h-8 animate-spin text-[#3b4b8c]" />
                </div>
            )}
            <h2 className="text-xl font-serif text-slate-900 mb-6">{dict?.productListing?.filters?.title || "Filter"}</h2>

            {/* Price Filter */}
            <PriceFilter
                initialMinPrice={initialMinPrice}
                initialMaxPrice={initialMaxPrice}
                rangeMin={rangeMin}
                rangeMax={rangeMax}
                step={1}
                onApply={applyPriceFilter}
                dict={dict}
            />

            {/* Brands Filter */}
            {brands.length > 0 && (
                <FilterCheckboxGroup
                    title={dict?.productListing?.filters?.brands || "Filter by brands"}
                    items={brands.map(b => ({ id: b.id, name: b.name, slug: b.slug || b.id.toString(), count: b.count }))}
                    selectedValue={selectedBrand}
                    onSelect={(value) => updateFilter('brand', value)}
                    idPrefix="brand"
                    scrollable
                    valueField="id"
                />
            )}

            {/* Model Filter */}
            {models.length > 0 && (
                <FilterCheckboxGroup
                    title={dict?.productListing?.filters?.model || "Filter by model"}
                    items={models}
                    selectedValue={selectedModel}
                    onSelect={(value) => updateFilter('attr_pa_model', value)}
                    idPrefix="model"
                    scrollable
                />
            )}

            {/* Subcategories Filter (Parts) */}
            {subcategories.length > 0 && (
                <FilterCheckboxGroup
                    title={dict?.productListing?.filters?.subcategories || "Parts"}
                    items={subcategories.map(s => ({ id: s.id, name: s.name, slug: s.slug, count: s.count }))}
                    selectedValue={selectedSubCat}
                    onSelect={(value) => updateFilter('subcat', value)}
                    idPrefix="subcat"
                    scrollable
                    valueField="id"
                />
            )}

            {/* Categories Filter */}
            <FilterCheckboxGroup
                title={dict?.productListing?.filters?.categories || "Filter by categories"}
                items={categories.map(c => ({ id: c.id, name: c.name, slug: c.slug, count: c.count }))}
                selectedValue={selectedCategory}
                onSelect={(value) => updateFilter('category', value)}
                idPrefix="cat"
                scrollable
                valueField="id"
            />

            {/* Condition Filter */}
            {conditions.length > 0 && (
                <FilterCheckboxGroup
                    title={dict?.productListing?.filters?.condition || "Filter by condition"}
                    items={conditions}
                    selectedValue={selectedCondition}
                    onSelect={(value) => updateFilter('attr_pa_condition', value)}
                    idPrefix="condition"
                />
            )}

            {/* OEM / Aftermarket Filter */}
            {oemTypes.length > 0 && (
                <FilterCheckboxGroup
                    title={dict?.productListing?.filters?.oem || "Filter by OEM / Aftermarket"}
                    items={oemTypes}
                    selectedValue={selectedOem}
                    onSelect={(value) => updateFilter('attr_pa_oem-or-aftermarket', value)}
                    idPrefix="oem"
                />
            )}
        </div>
    )
}

const FilterSidebar = (props: FilterSidebarProps) => {
    return (
        <Suspense fallback={<div className="bg-[#F8FAFC] p-6 rounded-lg w-full h-[600px] animate-pulse"></div>}>
            <FilterSidebarContent {...props} />
        </Suspense>
    )
}

export default FilterSidebar
