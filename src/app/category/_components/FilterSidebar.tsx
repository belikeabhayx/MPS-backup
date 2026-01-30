"use client"

import React, { useState } from 'react'
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

const FilterSidebar = () => {
    // State for price range (mock)
    const [priceRange, setPriceRange] = useState([0, 200])

    return (
        <div className="bg-[#F8FAFC] p-6 rounded-lg w-full max-w-xs">
            <h2 className="text-xl font-serif text-slate-900 mb-6">Filter</h2>

            {/* Price Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-4">Filter by price</h3>
                <div className="relative pt-6 pb-2">
                    {/* Visual Slider Mockup */}
                    <div className="h-1 w-full bg-slate-200 rounded-full relative">
                        <div className="absolute left-0 right-[10%] h-full bg-[#3b4b8c] rounded-full"></div>
                        {/* Dot 1 (Left - Fixed at 0 for demo) */}
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 w-4 h-4 rounded-full bg-[#3b4b8c] border-2 border-white shadow-sm cursor-pointer"></div>
                        {/* Dot 2 (Right - Fixed at 90% for demo) */}
                        <div className="absolute top-1/2 -translate-y-1/2 right-[10%] w-4 h-4 rounded-full bg-[#3b4b8c] border-2 border-white shadow-sm cursor-pointer">
                            {/* Price Label Notification Style */}
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow-sm border border-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap">
                                €180
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex justify-between text-slate-500 text-sm mt-2">
                    <span>€0</span>
                    <span>€200</span>
                </div>
            </div>

            {/* Condition Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by condition</h3>
                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <Checkbox id="condition-new" />
                        <label
                            htmlFor="condition-new"
                            className="text-sm font-satoshi text-slate-600 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            New
                        </label>
                    </div>
                    <div className="flex items-center space-x-2">
                        <Checkbox id="condition-old" />
                        <label
                            htmlFor="condition-old"
                            className="text-sm font-satoshi text-slate-600 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            Old
                        </label>
                    </div>
                </div>
            </div>

            {/* Categories Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by categories</h3>
                <div className="space-y-3">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center space-x-2">
                                <Checkbox id={`cat-${i}`} defaultChecked={i === 1} />
                                <label
                                    htmlFor={`cat-${i}`}
                                    className="text-sm font-satoshi text-slate-600 group-hover:text-[#3b4b8c] transition-colors"
                                >
                                    Around the engine
                                </label>
                            </div>
                            <span className="text-xs text-slate-400 font-medium">(250)</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Brands Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by brands</h3>
                <div className="space-y-3">
                    {['Nami', 'Sole', 'Vetus'].map((brand) => (
                        <div key={brand} className="flex items-center space-x-2">
                            <Checkbox id={`brand-${brand}`} />
                            <label
                                htmlFor={`brand-${brand}`}
                                className="text-sm font-satoshi text-slate-600"
                            >
                                {brand}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* Models Filter */}
            <div className="mb-8">
                <h3 className="text-base font-medium text-slate-900 mb-3">Filter by models</h3>
                <div className="space-y-3">
                    {['2000 series (2001—2003)', 'MD series (MD1—MD7)', 'Other models'].map((model) => (
                        <div key={model} className="flex items-center space-x-2">
                            <Checkbox id={`model-${model}`} />
                            <label
                                htmlFor={`model-${model}`}
                                className="text-sm font-satoshi text-slate-600"
                            >
                                {model}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FilterSidebar
