"use client"

import React, { Suspense } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, usePathname, useSearchParams } from 'next/navigation'

const SortDropdownContent = ({ dict }: { dict?: any }) => {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const currentSort = searchParams.get('orderby') === 'price'
        ? (searchParams.get('order') === 'desc' ? 'high-to-low' : 'low-to-high')
        : (searchParams.get('orderby') === 'date' ? 'newest' : 'default');

    const handleSortChange = (value: string) => {
        const params = new URLSearchParams(searchParams.toString())

        if (value === 'low-to-high') {
            params.set('orderby', 'price')
            params.set('order', 'asc')
        } else if (value === 'high-to-low') {
            params.set('orderby', 'price')
            params.set('order', 'desc')
        } else if (value === 'newest') {
            params.set('orderby', 'date')
            params.set('order', 'desc')
        } else {
            params.delete('orderby')
            params.delete('order')
        }

        params.set('page', '1')
        
        // Remove page segments from pathname to go back to page 1
        const cleanPathname = pathname.replace(/\/page\/\d+\/?$/, '').replace(/\/\d+\/page\/?$/, '')

        router.push(`${cleanPathname}?${params.toString()}`)
    }

    return (
        <div className="hidden md:flex items-center gap-3">
            <span className="text-slate-900 font-medium whitespace-nowrap">{dict?.productListing?.sort?.sortBy || "Sort by"}</span>
            <Select value={currentSort} onValueChange={handleSortChange}>
                <SelectTrigger className="w-[140px] h-10 border-slate-200 bg-white shadow-sm rounded-full font-medium">
                    <SelectValue placeholder={dict?.productListing?.sort?.sortBy || "Sort by"} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="default">{dict?.productListing?.sort?.default || "Default"}</SelectItem>
                    <SelectItem value="low-to-high">{dict?.productListing?.sort?.priceLowToHigh || "Price: Low to High"}</SelectItem>
                    <SelectItem value="high-to-low">{dict?.productListing?.sort?.priceHighToLow || "Price: High to Low"}</SelectItem>
                    <SelectItem value="newest">{dict?.productListing?.sort?.newest || "Newest"}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}

const SortDropdown = ({ dict }: { dict?: any }) => {
    return (
        <Suspense fallback={null}>
            <SortDropdownContent dict={dict} />
        </Suspense>
    )
}

export default SortDropdown
