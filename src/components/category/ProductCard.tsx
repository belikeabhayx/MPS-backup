"use client"

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

interface ProductCardProps {
    id: string
    title: string
    price: number
    originalPrice?: number
    image: string
    condition: 'New' | 'Used'
    isOnSale?: boolean
    salePercentage?: number
    availability?: string
    brandLogos?: string
    slug: string
}

const ProductCard = ({
    id,
    title,
    price,
    originalPrice,
    image,
    condition,
    isOnSale,
    salePercentage,
    availability = "Available on backorder | Shipped in 3-4 days",
    brandLogos,
    slug
}: ProductCardProps) => {
    return (
        <Card className="group relative border border-slate-100 shadow-none hover:shadow-md transition-all duration-300 bg-white rounded-lg overflow-hidden flex flex-col w-full h-full">
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {isOnSale && (
                    <span className="bg-[#5ea85e] text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                        Sale {salePercentage}%
                    </span>
                )}
            </div>

            {/* Image Area */}
            <Link href={`/product/${slug}`} className="block">
                <div className="relative w-full aspect-square mx-auto bg-slate-50 p-4 flex items-center justify-center">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="rounded-2xl object-contain p-2"
                    />
                    {/* Pagination dots simulation */}
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-400"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                        <div className="w-1.5 h-1.5 rounded-full bg-slate-200"></div>
                    </div>
                </div>
            </Link>

            {/* Content */}
            <CardContent className="px-3 pt-2 pb-3 flex flex-col flex-1 font-satoshi">
                <p className="text-[10px] font-bold text-[#5cb85c] uppercase tracking-wide mb-1">
                    {condition}
                </p>

                <Link href={`/product/${slug}`}>
                    <h3 className="text-[10.92px] md:text-[15px] font-medium text-[#0f172a] leading-snug line-clamp-2 mb-1 shrink-0 hover:text-[#2e3b84] transition-colors">
                        {title}
                    </h3>
                </Link>

                <p className="text-[7.28px] md:text-[11px] text-gray-400 font-medium mb-3">
                    {availability}
                </p>

                <div className="mt-auto mb-4 flex items-baseline gap-2">
                    <span className="text-[17px] font-bold text-[#f0ad4e]">
                        {new Intl.NumberFormat('en-IE', {
                            style: 'currency',
                            currency: 'EUR',
                        }).format(price)}
                    </span>

                    {originalPrice && (
                        <span className="text-[12px] text-gray-400 line-through">
                            {new Intl.NumberFormat('en-IE', {
                                style: 'currency',
                                currency: 'EUR',
                            }).format(originalPrice)}
                        </span>
                    )}
                </div>

                <Button
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                    }}
                    className="w-[158.12px] h-[27.9px] md:w-full md:h-[48px] rounded-md bg-[#2e3b84] text-white text-[10px] md:text-sm font-medium shadow-sm transition-all hover:bg-[#232d66] hover:-translate-y-0.5"
                >
                    + Add to cart
                </Button>
            </CardContent>
        </Card>
    )
}

export default ProductCard
