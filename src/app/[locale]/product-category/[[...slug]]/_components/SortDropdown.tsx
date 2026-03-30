"use client"

import React, { Suspense, useEffect, useState } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams, useParams, usePathname } from 'next/navigation'

interface Dictionary {
    productListing?: {
        sort?: {
            sortBy?: string;
            default?: string;
            priceLowToHigh?: string;
            priceHighToLow?: string;
            newest?: string;
        };
    };
}

const SortDropdownContent = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const params = useParams()
    const pathname = usePathname()
    const lang = (params?.locale as string) || 'en'
    const [dict, setDict] = useState<Dictionary>({})

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default))
    }, [lang])

    const t = dict?.productListing?.sort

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
            <span className="text-slate-900 font-medium whitespace-nowrap">{t?.sortBy || "Sort by"}</span>
            <Select value={currentSort} onValueChange={handleSortChange}>
                <SelectTrigger className="w-[140px] h-10 border-slate-200 bg-white shadow-sm rounded-full font-medium">
                    <SelectValue placeholder={t?.sortBy || "Sort by"} />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="default">{t?.default || "Default"}</SelectItem>
                    <SelectItem value="low-to-high">{t?.priceLowToHigh || "Price: Low to High"}</SelectItem>
                    <SelectItem value="high-to-low">{t?.priceHighToLow || "Price: High to Low"}</SelectItem>
                    <SelectItem value="newest">{t?.newest || "Newest"}</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}

const SortDropdown = () => {
    return (
        <Suspense fallback={null}>
            <SortDropdownContent />
        </Suspense>
    )
}

export default SortDropdown
