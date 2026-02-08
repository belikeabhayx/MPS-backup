"use client"

import React, { Suspense } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter, useSearchParams } from 'next/navigation'

const SortDropdownContent = () => {
    const router = useRouter()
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

        router.push(`?${params.toString()}`)
    }

    return (
        <div className="hidden md:flex items-center gap-3 mb-8">
            <span className="text-slate-900 font-medium whitespace-nowrap">Sort by</span>
            <Select value={currentSort} onValueChange={handleSortChange}>
                <SelectTrigger className="w-[140px] h-10 border-slate-200 bg-white shadow-sm rounded-full font-medium">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="default">Default</SelectItem>
                    <SelectItem value="low-to-high">Price: Low to High</SelectItem>
                    <SelectItem value="high-to-low">Price: High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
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
