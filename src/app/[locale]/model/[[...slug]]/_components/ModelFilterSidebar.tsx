"use client"

import { Suspense } from 'react'
import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import type { Brand, AttributeTerm } from '@/lib/api/types'
import FilterCheckboxGroup from '@/components/listing/FilterCheckboxGroup'
import PriceFilter from '@/components/listing/PriceFilter'

interface ModelFilterSidebarProps {
    models: AttributeTerm[];
    brands: Brand[];
    dict?: any;
}

const ModelFilterSidebarContent = ({ models, brands, dict }: ModelFilterSidebarProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const pathname = usePathname()

    const initialMinPrice = searchParams.get('min_price') ? parseInt(searchParams.get('min_price')!) : 0
    const initialMaxPrice = searchParams.get('max_price') ? parseInt(searchParams.get('max_price')!) : 200

    // Brand state
    const selectedBrand = searchParams.get('brand') ? parseInt(searchParams.get('brand')!) : null;

    // Model state — derive from the current URL slug
    const pathSegments = pathname.split('/').filter(Boolean);
    const currentModelSlug = pathSegments.length > 1 ? pathSegments[pathSegments.length - 1] : null;

    // Update URL on filter change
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

        router.push(`${cleanPathname}?${params.toString()}`, { scroll: false })
    }

    // Navigate to a model slug
    const handleModelChange = (value: string | number | null, checked: boolean) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('page', '1')
        if (checked && value) {
            router.push(`/model/${value}?${params.toString()}`, { scroll: false })
        } else {
            router.push(`/model?${params.toString()}`, { scroll: false })
        }
    }

    const applyPriceFilter = (min: number, max: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('min_price', min.toString())
        params.set('max_price', max.toString())
        params.set('page', '1')
        
        // Remove page segments from pathname to go back to page 1
        const cleanPathname = pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/\d+\/page\/?$/, '')

        router.push(`${cleanPathname}?${params.toString()}`, { scroll: false })
    }

    return (
        <div className="bg-[#F8FAFC] p-6 rounded-lg w-full">
            <h2 className="text-xl font-serif text-slate-900 mb-6">{dict?.productListing?.filters?.title || "Filter"}</h2>

            {/* Price Filter */}
            <PriceFilter
                initialMinPrice={initialMinPrice}
                initialMaxPrice={initialMaxPrice}
                rangeMin={0}
                rangeMax={2000}
                step={10}
                onApply={applyPriceFilter}
                dict={dict}
            />

            {/* Condition Filter (hardcoded New/Used for model page) */}
            <FilterCheckboxGroup
                title={dict?.productListing?.filters?.condition || "Filter by condition"}
                items={[
                    { id: 'new', name: dict?.productListing?.filters?.new || 'New', slug: 'new' },
                    { id: 'used', name: dict?.productListing?.filters?.used || 'Used', slug: 'used' },
                ]}
                selectedValue={searchParams.get('condition') || null}
                onSelect={(value) => updateFilter('condition', value)}
                idPrefix="condition"
                showCount={false}
            />

            {/* Models Filter */}
            <FilterCheckboxGroup
                title={dict?.productListing?.filters?.model || "Filter by model"}
                items={models}
                selectedValue={currentModelSlug}
                onSelect={handleModelChange}
                idPrefix="model"
                scrollable
            />

            {/* Brands Filter */}
            <FilterCheckboxGroup
                title={dict?.productListing?.filters?.brands || "Filter by brands"}
                items={brands.map(b => ({ id: b.id, name: b.name, slug: b.slug || b.id.toString() }))}
                selectedValue={selectedBrand}
                onSelect={(value) => updateFilter('brand', value)}
                idPrefix="brand"
                showCount={false}
                scrollable
            />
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
