"use client"

import { useState } from 'react'
import { Slider } from "@/components/ui/slider"

interface PriceFilterProps {
    initialMinPrice: number;
    initialMaxPrice: number;
    rangeMin: number;
    rangeMax: number;
    step?: number;
    onApply: (min: number, max: number) => void;
    dict?: any;
}

const PriceFilter = ({
    initialMinPrice,
    initialMaxPrice,
    rangeMin,
    rangeMax,
    step = 1,
    onApply,
    dict,
}: PriceFilterProps) => {
    const [priceRange, setPriceRange] = useState([initialMinPrice, initialMaxPrice])

    const handlePriceChange = (value: number[]) => {
        setPriceRange(value)
    }

    const handleCommit = () => {
        onApply(priceRange[0], priceRange[1])
    }

    return (
        <div className="mb-8">
            <h3 className="text-base font-medium text-slate-900 mb-4">{dict?.productListing?.filters?.price || "Filter by price"}</h3>
            <div className="relative pt-6 pb-2">
                <Slider
                    defaultValue={[initialMinPrice, initialMaxPrice]}
                    min={rangeMin}
                    max={rangeMax}
                    step={step}
                    value={priceRange}
                    onValueChange={handlePriceChange}
                    onValueCommit={handleCommit}
                    className="my-4"
                />
            </div>
            <div className="flex justify-between text-slate-500 text-sm mt-2">
                <span>€{priceRange[0]}</span>
                <span>€{priceRange[1]}</span>
            </div>
        </div>
    )
}

export default PriceFilter
