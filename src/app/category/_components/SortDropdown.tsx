"use client"

import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const SortDropdown = () => {
    return (
        <div className="hidden md:flex items-center gap-3 mb-8">
            <span className="text-slate-900 font-medium whitespace-nowrap">Sort by</span>
            <Select defaultValue="low-to-high">
                <SelectTrigger className="w-[140px] h-10 border-slate-200 bg-white shadow-sm rounded-full font-medium">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="low-to-high">Low to High</SelectItem>
                    <SelectItem value="high-to-low">High to Low</SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                </SelectContent>
            </Select>
        </div>
    )
}

export default SortDropdown
