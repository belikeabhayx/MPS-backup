"use client"

import React, { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { SanitizedHTML } from '@/components/common/SanitizedHTML';
import { Card, CardContent } from "@/components/ui/card"
import { translateProductHref } from '@/lib/i18n-utils'
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { useCartStore } from '@/store/useCartStore'
import { toast } from 'sonner'

interface ProductCardProps {
    id: string
    title: string
    price: number
    originalPrice?: number
    image: string
    images?: string[]
    condition: 'New' | 'Used'
    isOnSale?: boolean
    salePercentage?: number
    availability?: string
    brandLogos?: string
    slug: string
    stockQuantity?: number | null
    stockStatus?: string
}

const ProductCard = ({
    id,
    title,
    price,
    originalPrice,
    image,
    images: propImages,
    condition,
    isOnSale,
    salePercentage,
    availability = "Available on backorder | Shipped in 3-4 days",
    brandLogos,
    slug,
    stockQuantity,
    stockStatus
}: ProductCardProps) => {
    const currentImageIndexArr = useState(0);
    const currentImageIndex = currentImageIndexArr[0];
    const setCurrentImageIndex = currentImageIndexArr[1];
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const images = propImages && propImages.length > 0 ? propImages : [image];
    const addToCart = useCartStore((state) => state.addToCart)
    const params = useParams()
    const lang = (params?.locale as string) || 'en'
    const productUrl = translateProductHref(`/product/${slug}`, lang)
    // Only truly out of stock if stockStatus is 'outofstock' OR availability is 'Out of Stock'
    // Products on backorder can still be ordered even with stockQuantity === 0
    const isOutOfStock = stockStatus === 'outofstock' || availability === 'Out of Stock';
    


    const handleMouseEnter = () => {
        if (images.length > 1) {
            intervalRef.current = setInterval(() => {
                setCurrentImageIndex((prev) => (prev + 1) % images.length);
            }, 1000);
        }
    };

    const handleMouseLeave = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
        setCurrentImageIndex(0);
    };

    return (
        <Card
            className="group relative border border-slate-100 shadow-none hover:shadow-md transition-all duration-300 bg-white rounded-lg overflow-hidden flex flex-col w-full h-full"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {isOnSale && (
                    <span className="bg-[#2b7a2b] text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-wide">
                        Sale {salePercentage}%
                    </span>
                )}
            </div>

            {/* Image Area */}
            <Link href={productUrl} className="block">
                <div className="relative w-full aspect-square mx-auto bg-slate-50 p-4 flex items-center justify-center">
                    <Image
                        src={images[currentImageIndex]}
                        alt={title}
                        fill
                        className="rounded-2xl object-contain p-2 transition-opacity duration-300"
                    />
                    {/* Pagination dots simulation */}
                    {images.length > 1 && (
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                            {images.slice(0, 3).map((_, idx) => (
                                <div
                                    key={idx}
                                    className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${idx === currentImageIndex % 3 ? 'bg-slate-500' : 'bg-slate-300'
                                        }`}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </Link>

            {/* Content */}
            <CardContent className="px-3 pt-2 pb-3 flex flex-col flex-1 font-satoshi">
                <p className="text-[10px] font-bold text-[#2b7a2b] uppercase tracking-wide mb-1">
                    {condition}
                </p>

                <Link href={productUrl}>
                    <h3 className="text-[10.92px] md:text-[15px] font-medium text-[#0f172a] leading-snug line-clamp-2 mb-1 shrink-0 hover:text-[#2e3b84] transition-colors">
                        {title}
                    </h3>
                </Link>

                <SanitizedHTML 
                    tag="p"
                    className="text-[7.28px] md:text-[11px] text-gray-500 font-medium mb-3"
                    content={availability}
                />

                <div className="mt-auto mb-4 flex items-baseline gap-2">
                    <span className="text-[17px] font-bold text-[#b45309]">
                        {new Intl.NumberFormat('en-IE', {
                            style: 'currency',
                            currency: 'EUR',
                        }).format(price)}
                    </span>

                    {originalPrice && (
                        <span className="text-[12px] text-gray-500 line-through">
                            {new Intl.NumberFormat('en-IE', {
                                style: 'currency',
                                currency: 'EUR',
                            }).format(originalPrice)}
                        </span>
                    )}
                </div>

                <Button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (isOutOfStock) {
                            toast.error('This product is out of stock.');
                            return;
                        }
                        addToCart({
                            id,
                            title,
                            price,
                            image: images[0],
                            slug,
                            stockQuantity: stockQuantity ?? null,
                            stockStatus: stockStatus,
                            availability: availability,
                            isOutOfStock: isOutOfStock
                        })
                    }}
                    className="w-[158.12px] h-[27.9px] md:w-full md:h-[48px] rounded-md bg-[#2e3b84] text-white text-[10px] md:text-sm font-medium shadow-sm transition-all hover:bg-[#232d66] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isOutOfStock ? 'Out of Stock' : '+ Add to cart'}
                </Button>
            </CardContent>
        </Card>
    )
}

export default ProductCard
