"use client"

import { useState, Suspense } from 'react'
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { useRouter, useSearchParams } from 'next/navigation'
import { Category, Brand, AttributeTerm } from '@/lib/api'

interface FilterSidebarProps {
    categories: Category[];
    brands: Brand[];
    subcategories?: Category[];
    conditions?: AttributeTerm[];
    models?: AttributeTerm[];
    oemTypes?: AttributeTerm[];
    priceRange?: { minPrice: number; maxPrice: number };
}

const FilterSidebarContent = ({ categories, brands, subcategories = [], conditions = [], models = [], oemTypes = [], priceRange }: FilterSidebarProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()

    // Dynamic price range from collection data, fallback to 0-2000
    const rangeMin = priceRange?.minPrice ?? 0;
    const rangeMax = priceRange?.maxPrice ?? 2000;

    // Initialize state from URL params, clamped to the category's actual range
    const initialMinPrice = searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!) : rangeMin;
    const initialMaxPrice = searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!) : rangeMax;
    const [priceRangeState, setPriceRangeState] = useState([initialMinPrice, initialMaxPrice])

    // Category state
    const selectedCategory = searchParams.get('category') ? parseInt(searchParams.get('category')!) : null;

    // Brand state
    const selectedBrand = searchParams.get('brand') ? parseInt(searchParams.get('brand')!) : null;

    // Attribute filter states
    const selectedCondition = searchParams.get('attr_pa_condition') || null;
    const selectedModel = searchParams.get('attr_pa_model') || null;
    const selectedOem = searchParams.get('attr_pa_oem-or-aftermarket') || null;

    // Update URL on filter change
    const updateFilter = (key: string, value: string | number | null) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value === null) {
            params.delete(key)
        } else {
            params.set(key, value.toString())
        }
        // Reset page to 1 on filter change
        params.set('page', '1')

        router.push(`?${params.toString()}`, { scroll: false })
    }

    const handlePriceChange = (value: number[]) => {
        setPriceRangeState(value)
    }

    const applyPriceFilter = () => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('min_price', priceRangeState[0].toString())
        params.set('max_price', priceRangeState[1].toString())
        params.set('page', '1')
        router.push(`?${params.toString()}`, { scroll: false })
    }

    return (
        <div className="bg-[#F8FAFC] p-6 rounded-lg w-full">
            <h2 className="text-xl font-serif text-slate-900 mb-6">Filter</h2>

            {/* Price Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-4">Filter by price</h3>
                <div className="relative pt-6 pb-2">
                    <Slider
                        defaultValue={[initialMinPrice, initialMaxPrice]}
                        min={rangeMin}
                        max={rangeMax}
                        step={1}
                        value={priceRangeState}
                        onValueChange={handlePriceChange}
                        onValueCommit={applyPriceFilter}
                        className="my-4"
                    />
                </div>
                <div className="flex justify-between text-slate-500 text-sm mt-2">
                    <span>€{priceRangeState[0]}</span>
                    <span>€{priceRangeState[1]}</span>
                </div>
            </div>

            {/* Condition Filter — dynamically shown when condition terms exist */}
            {conditions.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-base font-medium text-slate-900 mb-3">Filter by condition</h3>
                    <div className="space-y-3">
                        {conditions.map((condition) => (
                            <div key={condition.id} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`condition-${condition.id}`}
                                        checked={selectedCondition === condition.slug}
                                        onChange={(e) => updateFilter('attr_pa_condition', e.target.checked ? condition.slug : null)}
                                    />
                                    <label
                                        htmlFor={`condition-${condition.id}`}
                                        className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                    >
                                        {condition.name}
                                    </label>
                                </div>
                                <span className="text-xs text-slate-400 font-medium">({condition.count})</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Subcategories Filter — only shown when viewing a parent category */}
            {subcategories.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-base font-medium text-slate-900 mb-3">Subcategories</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                        {subcategories.map((subcat) => (
                            <div key={subcat.id} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`subcat-${subcat.id}`}
                                        checked={selectedCategory === subcat.id}
                                        onChange={(e) => updateFilter('category', e.target.checked ? subcat.id : null)}
                                    />
                                    <label
                                        htmlFor={`subcat-${subcat.id}`}
                                        className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                    >
                                        {subcat.name}
                                    </label>
                                </div>
                                <span className="text-xs text-slate-400 font-medium">({subcat.count})</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Categories Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by categories</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                    {categories.map((category) => (
                        <div key={category.id} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id={`cat-${category.id}`}
                                    checked={selectedCategory === category.id}
                                    onChange={(e) => updateFilter('category', e.target.checked ? category.id : null)}
                                />
                                <label
                                    htmlFor={`cat-${category.id}`}
                                    className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                >
                                    {category.name}
                                </label>
                            </div>
                            <span className="text-xs text-slate-400 font-medium">({category.count})</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Brands Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by brands</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                    {brands.map((brand) => (
                        <div key={brand.id} className="flex items-center space-x-2">
                            <Checkbox
                                id={`brand-${brand.id}`}
                                checked={selectedBrand === brand.id}
                                onChange={(e) => updateFilter('brand', e.target.checked ? brand.id : null)}
                            />
                            <label
                                htmlFor={`brand-${brand.id}`}
                                className="text-sm font-satoshi text-slate-600"
                            >
                                {brand.name}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Model Filter — dynamically shown when model terms exist */}
            {models.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-base font-medium text-slate-900 mb-3">Filter by model</h3>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                        {models.map((model) => (
                            <div key={model.id} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`model-${model.id}`}
                                        checked={selectedModel === model.slug}
                                        onChange={(e) => updateFilter('attr_pa_model', e.target.checked ? model.slug : null)}
                                    />
                                    <label
                                        htmlFor={`model-${model.id}`}
                                        className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                    >
                                        {model.name}
                                    </label>
                                </div>
                                <span className="text-xs text-slate-400 font-medium">({model.count})</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* OEM / Aftermarket Filter — dynamically shown when terms exist */}
            {oemTypes.length > 0 && (
                <div className="mb-8">
                    <h3 className="text-base font-medium text-slate-900 mb-3">Filter by OEM / Aftermarket</h3>
                    <div className="space-y-3">
                        {oemTypes.map((oem) => (
                            <div key={oem.id} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`oem-${oem.id}`}
                                        checked={selectedOem === oem.slug}
                                        onChange={(e) => updateFilter('attr_pa_oem-or-aftermarket', e.target.checked ? oem.slug : null)}
                                    />
                                    <label
                                        htmlFor={`oem-${oem.id}`}
                                        className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                    >
                                        {oem.name}
                                    </label>
                                </div>
                                <span className="text-xs text-slate-400 font-medium">({oem.count})</span>
                            </div>
                        ))}
                    </div>
                </div>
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
