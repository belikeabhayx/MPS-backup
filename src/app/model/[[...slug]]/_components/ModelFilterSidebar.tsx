"use client"

import { useState, Suspense } from 'react'
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Brand, AttributeTerm } from '@/lib/api'

interface ModelFilterSidebarProps {
    models: AttributeTerm[];
    brands: Brand[];
}

const ModelFilterSidebarContent = ({ models, brands }: ModelFilterSidebarProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const pathname = usePathname()

    // Initialize state from URL params
    const initialMinPrice = searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!) : 0
    const initialMaxPrice = searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!) : 200
    const [priceRange, setPriceRange] = useState([initialMinPrice, initialMaxPrice])

    // Brand state
    const selectedBrand = searchParams.get('brand') ? parseInt(searchParams.get('brand')!) : null;

    // Condition state
    const selectedCondition = searchParams.get('condition') || null;

    // Model state — derive from the current URL slug
    const pathSegments = pathname.split('/').filter(Boolean);
    // pathname = /model or /model/md21, so the model slug is the last segment after "model"
    const currentModelSlug = pathSegments.length > 1 ? pathSegments[pathSegments.length - 1] : null;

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

        router.push(`${pathname}?${params.toString()}`, { scroll: false })
    }

    // Navigate to a model slug
    const handleModelChange = (modelSlug: string, isChecked: boolean) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('page', '1')
        if (isChecked) {
            router.push(`/model/${modelSlug}?${params.toString()}`, { scroll: false })
        } else {
            router.push(`/model?${params.toString()}`, { scroll: false })
        }
    }

    const handlePriceChange = (value: number[]) => {
        setPriceRange(value)
    }

    const applyPriceFilter = () => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('min_price', priceRange[0].toString())
        params.set('max_price', priceRange[1].toString())
        params.set('page', '1')
        router.push(`${pathname}?${params.toString()}`, { scroll: false })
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
                        max={2000}
                        step={10}
                        value={priceRange}
                        onValueChange={handlePriceChange}
                        onValueCommit={applyPriceFilter}
                        className="my-4"
                    />
                </div>
                <div className="flex justify-between text-slate-500 text-sm mt-2">
                    <span>€{priceRange[0]}</span>
                    <span>€{priceRange[1]}</span>
                </div>
            </div>

            {/* Condition Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by condition</h3>
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="condition-new"
                            checked={selectedCondition === 'new'}
                            onChange={(e) => updateFilter('condition', e.target.checked ? 'new' : null)}
                        />
                        <label
                            htmlFor="condition-new"
                            className="text-sm font-satoshi text-slate-600 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            New
                        </label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox
                            id="condition-used"
                            checked={selectedCondition === 'used'}
                            onChange={(e) => updateFilter('condition', e.target.checked ? 'used' : null)}
                        />
                        <label
                            htmlFor="condition-used"
                            className="text-sm font-satoshi text-slate-600 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Used
                        </label>
                    </div>
                </div>
            </div>

            {/* Models Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by model</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                    {models.map((model) => (
                        <div key={model.id} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id={`model-${model.id}`}
                                    checked={currentModelSlug === model.slug}
                                    onChange={(e) => handleModelChange(model.slug, e.target.checked)}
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
        </div>
    )
}

const ModelFilterSidebar = (props: ModelFilterSidebarProps) => {
    return (
        <Suspense fallback={<div className="bg-[#F8FAFC] p-6 rounded-lg w-full h-[600px] animate-pulse"></div>}>
            <ModelFilterSidebarContent {...props} />
        </Suspense>
    )
}

export default ModelFilterSidebar
