"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Star,
    Minus,
    Plus,
    Truck,
    HelpCircle,
    ChevronRight
} from "lucide-react";
import type { ProductResult } from "@/lib/api/types";
import { useCartStore } from "@/store/useCartStore";
import { useRouter, useParams } from "next/navigation";
import Breadcrumb from "@/components/listing/Breadcrumb";
import { toast } from "sonner";
import { SanitizedHTML } from "@/components/common/SanitizedHTML";

/**
 * Calculate hours remaining until 16:00 Amsterdam time on the next shipping day
 * @returns Object with hoursRemaining and shouldShowHours
 */
function getHoursUntilSixteenAmsterdam() {
    try {
        const now = new Date();
        
        // Use Intl to get Amsterdam time parts robustly
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: 'Europe/Amsterdam',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: false,
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            weekday: 'long'
        });
        
        const parts = formatter.formatToParts(now);
        const getPart = (type: string) => parts.find(p => p.type === type)?.value || '';
        
        const ams = {
            weekday: getPart('weekday'),
            year: parseInt(getPart('year')),
            month: parseInt(getPart('month')) - 1,
            day: parseInt(getPart('day')),
            hour: parseInt(getPart('hour')),
            minute: parseInt(getPart('minute')),
            second: parseInt(getPart('second'))
        };
        
        // This is Amsterdam's current date/time mapped to an object we can compare or modify
        const amsNow = new Date(ams.year, ams.month, ams.day, ams.hour, ams.minute, ams.second);
        
        // Default target is 16:00 today in Amsterdam
        let targetDate = new Date(ams.year, ams.month, ams.day, 16, 0, 0);
        
        // Determine the next shipping day's 16:00
        const isPastCutoff = ams.hour >= 16;
        let isShipsMonday = false;
        
        if ((ams.weekday === 'Friday' && isPastCutoff) || ams.weekday === 'Saturday' || ams.weekday === 'Sunday') {
            isShipsMonday = true;
        } else if (isPastCutoff) {
            // After cutoff (Mon-Thu) -> next is Tomorrow 16:00
            targetDate.setDate(targetDate.getDate() + 1);
        }
        
        // Calculate difference in milliseconds
        // Since both dates use the same local clock reference (amsNow and targetDate), 
        // their difference correctly represents the real hour difference.
        const diffMs = targetDate.getTime() - amsNow.getTime();
        const totalMinutesRemaining = Math.floor(diffMs / (1000 * 60));
        const hoursRemaining = Math.floor(totalMinutesRemaining / 60);
        const minutesRemaining = totalMinutesRemaining % 60;
        
        return {
            hoursRemaining,
            minutesRemaining,
            shouldShowHours: !isShipsMonday && (hoursRemaining > 0 || minutesRemaining > 0),
            isShipsMonday
        };
    } catch (error) {
        console.error('Error calculating Amsterdam time:', error);
        return {
            hoursRemaining: 0,
            minutesRemaining: 0,
            shouldShowHours: false,
            isShipsMonday: false
        };
    }
}

interface ProductPageProps {
    product: ProductResult;
    dict?: any;
}

export default function ProductPage({ product, dict }: ProductPageProps) {
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const addToCart = useCartStore((state) => state.addToCart);
    const cartItems = useCartStore((state) => state.items);
    const router = useRouter();
    const params = useParams();
    const lang = (params?.locale as string) || 'en';

    const t = dict?.cart;
    const p = dict?.product;

    const images = product.images && product.images.length > 0 ? product.images : [product.image];

    const currentCartItem = cartItems.find(item => item.id === product.id);
    const currentCartQuantity = currentCartItem?.quantity || 0;

    // WC Store API uses 9999 as sentinel for unlimited/backorder quantity
    const WC_UNLIMITED_SENTINEL = 9999;
    const availabilityStr = product.availability || '';
    const productAllowsBackorder = availabilityStr.includes('Available on backorder');

    // Try to extract the physical stock count from the availability string.
    // WC Store API availability text for mixed products looks like:
    //   "Available on backorder | 1 in stock (can be backordered)"
    // The numeric stockQuantity (add_to_cart.maximum) is unreliable when backorders are enabled.
    const stockInAvailabilityStr = availabilityStr.match(/(\d+)\s+in\s+stock/i);
    const parsedPhysicalStock = stockInAvailabilityStr ? parseInt(stockInAvailabilityStr[1], 10) : null;

    // Physical stock: prefer parsed-from-string over the numeric field,
    // which WC often leaves at 9999 (sentinel) for backorder-enabled products.
    const physicalStockCount =
        parsedPhysicalStock != null
            ? parsedPhysicalStock
            : (product.stockQuantity != null &&
               product.stockQuantity > 0 &&
               product.stockQuantity < WC_UNLIMITED_SENTINEL
                ? product.stockQuantity
                : null);

    const hasRealPhysicalStock = physicalStockCount != null && physicalStockCount > 0;

    // If product allows backorder (pure or mixed), never cap quantity
    // For pure in-stock with no backorder, cap at stockQuantity
    const maxStock = productAllowsBackorder
        ? Infinity
        : (product.stockQuantity && product.stockQuantity > 0 ? product.stockQuantity : Infinity);

    const availableToAdd = Math.max(0, maxStock - currentCartQuantity);

    const handleQuantityChange = (type: "inc" | "dec") => {
        if (type === "dec" && quantity > 1) {
            setQuantity(prev => prev - 1);
        } else if (type === "inc") {
            if (quantity < availableToAdd) {
                setQuantity(prev => prev + 1);
            }
        }
    };

    const getAvailabilityText = (availability: string) => {
        if (!availability) return '';
        if (availability === 'Out of Stock') return p?.outOfStock || 'Out of Stock';
        if (availability === 'In Stock') return p?.inStock || 'In Stock';
        if (availability === 'Available on backorder') return p?.availableOnBackorder || 'Available on backorder';
        if (availability.startsWith('Available on backorder | ')) {
            return `${p?.availableOnBackorder || 'Available on backorder'} | ${availability.split(' | ')[1]}`;
        }
        return availability; 
    };

    const isOutOfStock = product.stockStatus === 'outofstock' || product.availability === 'Out of Stock';

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900 pb-[40px] mt-0 lg:mt-[50px] xl:mt-0">
            <div className="max-w-fit mx-auto md:px-6 lg:px-0 flex flex-col lg:flex-row">

                {/* Left Column: Image Gallery */}
                <div className="relative w-full lg:w-[538px] lg:h-[510px] xl:w-[810px] xl:h-[810px] shrink-0">
                    {/* Main Image Container */}
                    <div className="relative w-full h-full bg-white border border-gray-200 overflow-hidden flex items-center justify-center group">

                        {/* Main Image */}
                        <img
                            src={images[activeImage]}
                            alt={product.title}
                            className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
                        />

                        {/* Next Arrow */}
                        {images.length > 1 && (
                            <button
                                onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors z-20"
                            >
                                <ChevronRight className="w-5 h-5 text-gray-700" />
                            </button>
                        )}

                        {/* Thumbnails Overlay */}
                        {images.length > 1 && (
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-3 overflow-x-auto pb-2 p-2 max-w-full justify-center">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`w-16 h-16 border overflow-hidden bg-white p-1 shrink-0
                          ${activeImage === idx ? 'border-[#2B3481] border-2 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-contain" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Product Details */}
                <div className="flex flex-col gap-6 w-full lg:w-[485px] xl:w-[635px] xl:min-h-[866px] bg-[#F7F8FB] p-5 shrink-0">

                    {/* Breadcrumbs */}
                    <div className="py-2 text-xs text-gray-500">
                        <Breadcrumb currentCategory={{ name: product.title, slug: product.slug }} />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                        <div className="flex text-[#2B3481]">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-current" />
                            ))}
                        </div>
                        <span className="text-sm text-black">{p?.rated?.replace('{rating}', '5').replace('{count}', '2000') || 'Rated 5 star by 2000+ people'}</span>
                    </div>

                    {/* Title */}
                    <SanitizedHTML 
                        tag="h1"
                        className="text-2xl md:text-2xl lg:text-3xl xl:text-4xl font-serif font-bold text-gray-900 leading-tight"
                        content={product.title}
                    />

                    {/* Description */}
                    <div className="text-gray-600 leading-6 text-md">
                        <SanitizedHTML 
                            className="mb-3 font-satoshi line-clamp-3"
                            content={product.description || ''}
                        />
                        <a href="#overview-description" className="text-xs font-bold text-black underline hover:text-blue-900 transition-colors uppercase tracking-wide">
                            {p?.knowMore || 'Know more'}
                        </a>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-3 mt-2">
                        <span className="text-3xl font-bold text-[#2B3481]">
                            {new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(product.price)}
                        </span>
                        {product.originalPrice && (
                            <span className="text-lg text-gray-400 line-through decoration-gray-400 decoration-1">
                                {new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(product.originalPrice)}
                            </span>
                        )}
                    </div>

                    {/* Stock Status */}
                    <div className="flex items-center gap-2 text-sm">
                        <div className={`w-3 h-3 rounded-full ${isOutOfStock ? 'bg-red-500' : 'bg-green-500'}`}></div>
                        <SanitizedHTML 
                            tag="span"
                            className={`${isOutOfStock ? 'text-red-600' : 'text-green-600'} font-medium`}
                            content={getAvailabilityText(product.availability)}
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-4 mt-4">
                        <div className="flex flex-col md:flex-row gap-3 w-full">

                            {/* Quantity */}
                            <div className="flex items-center justify-between md:justify-start border border-gray-300 bg-white h-[48px] rounded-lg w-full md:w-auto">
                                <button
                                    onClick={() => handleQuantityChange("dec")}
                                    className="px-4 h-full hover:bg-gray-50 text-gray-600 transition-colors"
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <input
                                    type="text"
                                    value={quantity}
                                    readOnly
                                    className="w-12 text-center text-base font-medium focus:outline-none"
                                />
                                <button
                                    onClick={() => handleQuantityChange("inc")}
                                    disabled={quantity >= availableToAdd}
                                    className={`px-4 h-full transition-colors ${quantity >= availableToAdd ? 'text-gray-300 cursor-not-allowed' : 'hover:bg-gray-50 text-gray-600'}`}
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Add to Cart */}
                            <Button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={() => {
                                    if (isOutOfStock) {
                                        toast.error(p?.outOfStock || 'This product is out of stock.');
                                        return;
                                    }
                                    if (quantity + currentCartQuantity > maxStock) {
                                        const errorMsg = t?.stockLimit?.replace('{maxStock}', maxStock.toString())
                                            || `You cannot add more than ${maxStock} items to your cart.`;
                                        toast.error(errorMsg);
                                        return;
                                    }
                                    addToCart({
                                        id: product.id,
                                        title: product.title,
                                        price: product.price,
                                        image: images[0],
                                        slug: product.slug,
                                        stockQuantity: product.stockQuantity ?? null,
                                        stockStatus: product.stockStatus,
                                        availability: product.availability,
                                        isOutOfStock: isOutOfStock
                                    }, quantity);
                                }}
                                className="w-full md:w-auto md:flex-1 bg-[#263586] hover:bg-[#1f2666] text-white h-[48px] font-medium text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isOutOfStock ? (p?.outOfStock || 'Out of Stock') : (p?.addToCart || '+ Add to cart')}
                            </Button>

                            {/* Buy Now */}
                            <Button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={() => {
                                    if (isOutOfStock) {
                                        toast.error(p?.outOfStock || 'This product is out of stock.');
                                        return;
                                    }
                                    if (quantity + currentCartQuantity > maxStock) {
                                        const errorMsg = t?.stockLimit?.replace('{maxStock}', maxStock.toString())
                                            || `You cannot add more than ${maxStock} items to your cart.`;
                                        toast.error(errorMsg);
                                        return;
                                    }
                                    addToCart({
                                        id: product.id,
                                        title: product.title,
                                        price: product.price,
                                        image: images[0],
                                        slug: product.slug,
                                        stockQuantity: product.stockQuantity ?? null,
                                        stockStatus: product.stockStatus,
                                        availability: product.availability,
                                        isOutOfStock: isOutOfStock
                                    }, quantity);
                                    router.push('/cart');
                                }}
                                variant="outline"
                                className="w-full md:w-auto md:flex-1 border-[#263586] border-2 text-[#263586] h-[48px] font-medium text-sm hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isOutOfStock ? (p?.outOfStock || 'Out of Stock') : (p?.buyNow || 'Buy Now')}
                            </Button>
                        </div>

                        {/* Shipping Info */}
                        {(() => {
                            // Use component-scope vars: productAllowsBackorder, hasRealPhysicalStock, physicalStockCount

                            // Pure backorder: availability mentions backorder AND no real physical stock
                            const isBackorderOnly = productAllowsBackorder && !hasRealPhysicalStock;

                            // Mixed: availability mentions backorder AND there IS real physical stock
                            // e.g. "Available on backorder | 1 in stock (can be backordered)"
                            const isMixed = !isOutOfStock && productAllowsBackorder && hasRealPhysicalStock;

                            // For mixed: does the selected quantity exceed the real physical stock count?
                            const exceedsStock = isMixed && quantity > (physicalStockCount ?? 0);

                            // Decide whether to show backorder message or shipping timer
                            const showBackorderMsg = isBackorderOnly || exceedsStock;

                            const countries = p?.shippingDestination || "Benelux and most EU destinations";

                            if (isOutOfStock) {
                                return (
                                    <div className="flex items-start gap-2 text-xs p-3 w-full h-auto min-h-[42px] bg-white rounded-2xl text-red-600">
                                        <Truck className="w-5 h-5 shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">{p?.outOfStock || "Out of Stock"}</span>
                                    </div>
                                );
                            }

                            if (showBackorderMsg) {
                                return (
                                    <div className="flex items-start gap-2 text-xs p-3 w-full h-auto min-h-[42px] bg-white rounded-2xl text-green-600">
                                        <Truck className="w-5 h-5 shrink-0 mt-0.5" />
                                        <span className="leading-relaxed">
                                            {p?.shipsInDays || "Ships in 2-3 working days"}
                                        </span>
                                    </div>
                                );
                            }

                            // In-stock path: show countdown timer
                            const { hoursRemaining, minutesRemaining, shouldShowHours, isShipsMonday } = getHoursUntilSixteenAmsterdam();

                            return (
                                <div className="flex items-start gap-2 text-xs p-3 w-full h-auto min-h-[42px] bg-white rounded-2xl text-green-600">
                                    <Truck className="w-5 h-5 shrink-0 mt-0.5" />
                                    <span className="leading-relaxed">{(() => {
                                        if (isShipsMonday) {
                                            return (p?.shipsMonday || "Ships Monday ({countries}).")
                                                .replace('{countries}', countries);
                                        }
                                        if (shouldShowHours && (hoursRemaining > 0 || minutesRemaining > 0)) {
                                            const timeParts = [];
                                            if (hoursRemaining > 0) {
                                                const hourText = hoursRemaining === 1 ? (p?.hour || 'hour') : (p?.hours || 'hours');
                                                timeParts.push(`${hoursRemaining} ${hourText}`);
                                            }
                                            if (minutesRemaining > 0) {
                                                const minuteText = minutesRemaining === 1 ? (p?.minute || 'minute') : (p?.minutes || 'minutes');
                                                timeParts.push(`${minutesRemaining} ${minuteText}`);
                                            }
                                            const timeString = timeParts.join(` ${p?.and || 'and'} `);
                                            if (p?.shipsWithin) {
                                                return p.shipsWithin
                                                    .replace('{time}', timeString)
                                                    .replace('{countries}', countries);
                                            }
                                            return `Ships within ${timeString} if ordered before 16:00 (${countries}).`;
                                        }
                                        return (p?.shipsToday || "Ships Today if ordered before 16:00 ({countries}).")
                                            .replace('{countries}', countries);
                                    })()}</span>
                                </div>
                            );
                        })()}
                    </div>

                    {/* Payment Methods */}
                    <div className="mt-2">
                        <img src="/delivery.png" alt="Payment Methods" className="h-[46px] w-[309px] object-contain" />
                    </div>

                    {/* Specs Table */}
                    <div className="rounded-2xl overflow-hidden grid grid-cols-[140px_1fr] sm:grid-cols-[240px_1fr] w-full max-w-[510px] h-auto">
                        {/* Row 1 */}
                        <div className="bg-gray-200 px-4 sm:px-6 py-3 text-[10px] sm:text-xs font-bold text-gray-900 uppercase tracking-wide flex items-center whitespace-normal">
                            {p?.condition || 'Condition:'}
                        </div>
                        <div className="bg-white px-4 sm:px-6 py-3 text-sm text-gray-700 flex items-center break-words whitespace-normal">
                            {product.condition}
                        </div>

                        {/* Row 2 */}
                        <div className="bg-gray-200 px-4 sm:px-6 py-3 text-[10px] sm:text-xs font-bold text-gray-900 uppercase tracking-wide flex items-center whitespace-normal">
                            {p?.oemOrAftermarket || 'OEM or Aftermarket:'}
                        </div>
                        <div className="bg-white px-4 sm:px-6 py-3 text-sm text-gray-700 flex items-center break-words whitespace-normal">
                            {product.attributes?.find(attr => attr.name.toLowerCase().includes('oem') || attr.name.toLowerCase().includes('brand'))?.terms?.[0]?.name || 'Aftermarket'}
                        </div>

                        {/* Row 3 */}
                        <div className="bg-gray-200 px-4 sm:px-6 py-3 text-[10px] sm:text-xs font-bold text-gray-900 uppercase tracking-wide flex items-center whitespace-normal">
                            {p?.brand || 'Brand:'}
                        </div>
                        <div className="bg-white px-4 sm:px-6 py-3 text-sm text-gray-700 flex items-center break-words whitespace-normal">
                            {product.brands?.[0]?.name || product.attributes?.find(attr => attr.name.toLowerCase() === 'brand' || attr.name.toLowerCase() === 'manufacturer')?.terms?.[0]?.name || 'N/A'}
                        </div>

                        {/* Row 4 */}
                        <div className="bg-gray-200 px-4 sm:px-6 py-3 text-[10px] sm:text-xs font-bold text-gray-900 uppercase tracking-wide flex items-center whitespace-normal">
                            {p?.partNumber || 'Part Number:'}
                        </div>
                        <div className="bg-white px-4 sm:px-6 py-3 text-sm text-gray-700 flex items-center break-words whitespace-normal">
                            {product.sku || 'N/A'}
                        </div>
                    </div>

                    {/* Help Section */}
                    <div className="border border-gray-300 px-3 py-2 flex items-center gap-3 bg-white w-full max-w-[501px] h-auto min-h-[42px] font-satoshi rounded-full">
                        <div className="bg-black text-white rounded-full p-1.5 shrink-0 flex items-center justify-center">
                            <HelpCircle className="w-4 h-4" />
                        </div>
                        <div>
                            <p className="text-xs md:text-sm text-[#00000099] leading-snug">
                                {p?.notSure || 'Not sure if this filter fits your engine? Send us your engine serial number — we will confirm before you order.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}