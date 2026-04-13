"use client"

import React, { useEffect, useState, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Minus, Plus, Truck, Home, Loader2 } from 'lucide-react'
import { Skeleton } from "@/components/ui/skeleton"

import { useParams } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { translateProductHref } from '@/lib/i18n-utils'
import { useCartStore } from '@/store/useCartStore'
import { fetchLiveCartAction, fetchFreeShippingThreshold, applyCouponAction, removeCouponAction } from "@/lib/actions"
import { SanitizedHTML } from '@/components/common/SanitizedHTML';

// Type for translated product info cache
interface TranslatedProductCache {
    [productId: string]: {
        slug: string;
        title: string | null;
    };
}

interface Dictionary {
    cart?: {
        yourShoppingCart?: string;
        cartEmpty?: string;
        returnToShop?: string;
        product?: string;
        price?: string;
        quantity?: string;
        clearCart?: string;
        cart?: string;
        products?: string;
        or?: string;
        wantToOrderMore?: string;
        continueShopping?: string;
        couponCode?: string;
        enterCode?: string;
        applyCoupon?: string;
        cartTotals?: string;
        subtotal?: string;
        vat?: string;
        shippingEstimator?: string;
        proceedToCheckout?: string;
        totalExcl?: string;
        totalIncl?: string;
        shipping?: string;
        free?: string;
        freeShipping?: string;
        spendMore?: string;
        shipsIn7Days?: string;
        shipsIn2to3Days?: string;
        shipsToday?: string;
        shipsTomorrow?: string;
        shipsMonday?: string;
        outOfStock?: string;
    };
    product?: {
        shipsWithin?: string;
        shipsToday?: string;
        shipsTomorrow?: string;
        shipsMonday?: string;
        shipsInDays?: string;
        shippingDestination?: string;
        hour?: string;
        hours?: string;
        minute?: string;
        minutes?: string;
        and?: string;
        outOfStock?: string;
    };
}

interface ShippingRate {
    rate_id: string;
    name: string;
    price: string;
}

interface ShippingRateGroup {
    package_id: number;
    shipping_rates: ShippingRate[];
}

interface CartTotals {
    total_items: string;
    total_tax: string;
    total_discount: string;
    total_price: string;
    total_shipping: string;
    total_fees: string;
    currency_minor_unit: number;
}

interface CartCoupon {
    code: string;
    label: string;
    totals: {
        total_discount: string;
    };
}

interface CartData {
    totals: CartTotals;
    coupons: CartCoupon[];
    shipping_rates: ShippingRateGroup[];
}

function CartSkeleton() {
    return (
        <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12 flex-1 animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="flex-1">
                    <div className="flex justify-between items-end mb-6">
                        <Skeleton className="h-12 w-48" />
                        <Skeleton className="h-6 w-24" />
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="flex gap-4 p-4 border border-slate-100 rounded-xl">
                                <Skeleton className="h-24 w-24 rounded-lg" />
                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-6 w-2/3" />
                                    <Skeleton className="h-4 w-1/3" />
                                    <div className="flex gap-2">
                                        <Skeleton className="h-10 w-24" />
                                        <Skeleton className="h-10 w-10" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="w-full lg:w-[380px] xl:w-[410px] space-y-6">
                    <Skeleton className="h-[400px] w-full rounded-xl" />
                </div>
            </div>
        </div>
    );
}

export default function CartClient() {
    const { items, updateQuantity, removeFromCart } = useCartStore()
    const productCount = items.reduce((acc, item) => acc + item.quantity, 0)
    const params = useParams()
    const lang = (params?.locale as string) || 'en'
    const [dict, setDict] = useState<Dictionary>({})
    // Cache for translated product info: productId -> {slug, title} for current language
    const [translatedProducts, setTranslatedProducts] = useState<TranslatedProductCache>({})
    const [isLoadingTranslations, setIsLoadingTranslations] = useState(false)

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default))
    }, [lang])

    // Fetch translated product info when cart items or language changes
    useEffect(() => {
        const fetchTranslatedProducts = async () => {
            if (items.length === 0) {
                setTranslatedProducts({})
                return
            }

            setIsLoadingTranslations(true)
            const newCache: TranslatedProductCache = {}

            // Fetch translated info for each cart item
            await Promise.all(
                items.map(async (item) => {
                    try {
                        // The stored slug is in the language it was added in
                        // We need to detect what language the stored slug belongs to
                        // For simplicity, we assume the stored slug is in English or we fetch by slug
                        const res = await fetch(`/api/translated-product-slug?slug=${encodeURIComponent(item.slug)}&lang=${lang}`)
                        if (res.ok) {
                            const data = await res.json()
                            newCache[item.id] = {
                                slug: data.slug || item.slug,
                                title: data.title || null
                            }
                        } else {
                            newCache[item.id] = { slug: item.slug, title: null }
                        }
                    } catch {
                        // Fallback to original
                        newCache[item.id] = { slug: item.slug, title: null }
                    }
                })
            )

            setTranslatedProducts(newCache)
            setIsLoadingTranslations(false)
        }

        fetchTranslatedProducts()
    }, [items, lang])

    const t = dict?.cart
    const p = dict?.product

    // --- Dynamic API Data ---
    const [cartToken, setCartToken] = useState<string>(() => {
        // Fix #2: Restore cartToken from localStorage so WC session is maintained across reloads
        if (typeof window !== 'undefined') return localStorage.getItem('wc_cart_token') || '';
        return '';
    });
    const [nonce, setNonce] = useState<string>('');
    const [apiCartData, setApiCartData] = useState<CartData | null>(null);
    const [isCartLoading, setIsCartLoading] = useState(false);
    const [shippingMethod, setShippingMethod] = useState("");

    // Fix #7: Coupon state
    const [couponCode, setCouponCode] = useState("");
    const [couponLoading, setCouponLoading] = useState(false);
    const [couponError, setCouponError] = useState<string | null>(null);
    const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

    // Dynamic free shipping threshold fetched from WooCommerce shipping zones API
    const [freeShippingThreshold, setFreeShippingThreshold] = useState<number | null>(null);

    // Hydration fix for persistent store
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => {
        setIsMounted(true);
        // Fetch free shipping threshold from WC API (result cached 1 hour server-side)
        fetchFreeShippingThreshold().then(setFreeShippingThreshold);
    }, [])

    // Get shipping message based on stock status and Amsterdam time
    const getShippingMessage = useCallback((item: any) => {
        if (!isMounted) return t?.shipsIn7Days || "Delivers in 7 days";

        const availabilityStr: string = item.availability || '';
        const productAllowsBackorder = availabilityStr.includes('Available on backorder');

        // Mixed-stock detection: parse physical stock count from WC availability string
        // e.g. "Available on backorder | 1 in stock (can be backordered)"
        const stockMatch = availabilityStr.match(/(\d+)\s+in\s+stock/i);
        const parsedPhysicalStock = stockMatch ? parseInt(stockMatch[1], 10) : null;
        const hasRealPhysicalStock = parsedPhysicalStock != null && parsedPhysicalStock > 0;

        // Mixed: backorder enabled AND real physical stock exists
        const isMixed = productAllowsBackorder && hasRealPhysicalStock;

        if (isMixed) {
            // Show backorder message only when cart quantity exceeds the real physical stock
            if (item.quantity > (parsedPhysicalStock ?? 0)) {
                return t?.shipsIn2to3Days || "Ships in 2 - 3 working days";
            }
            // Quantity is within physical stock — fall through to today/tomorrow
        } else if (productAllowsBackorder) {
            // Pure backorder (no physical stock)
            return t?.shipsIn2to3Days || "Ships in 2 - 3 working days";
        }

        // Get current time in Amsterdam
        const countries = p?.shippingDestination || "Benelux and most EU destinations";
        const now = new Date();
        const amsterdamTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/Amsterdam" }));
        const currentHour = amsterdamTime.getHours();
        const currentMinutes = amsterdamTime.getMinutes();
        const currentTimeInMinutes = currentHour * 60 + currentMinutes;
        const cutoffTimeInMinutes = 16 * 60; // 16:00 in minutes

        const currentDayStr = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Amsterdam", weekday: "long" }).format(now);
        const isPastCutoff = currentTimeInMinutes >= cutoffTimeInMinutes;

        if ((currentDayStr === "Friday" && isPastCutoff) || currentDayStr === "Saturday" || currentDayStr === "Sunday") {
            return (p?.shipsMonday || t?.shipsMonday || "Ships on Monday").replace('{countries}', countries);
        }

        // Check if before 16:00 Amsterdam time
        if (!isPastCutoff) {
            return (p?.shipsToday || t?.shipsToday || "Ships today").replace('{countries}', countries);
        } else {
            return (p?.shipsTomorrow || t?.shipsTomorrow || "Ships tomorrow").replace('{countries}', countries);
        }
    }, [isMounted, t, p]);

    const loadApiCart = useCallback(async (tokenOverride?: string) => {
        if (items.length === 0) return;
        setIsCartLoading(true);

        // Fix #1: Use fetchLiveCartAction (proper Server Action wrapper)
        const res = await fetchLiveCartAction(items, tokenOverride || cartToken || undefined, undefined, undefined, shippingMethod);

        if (res.success && res.data) {
            const newToken = res.cartToken || '';
            const newNonce = res.nonce || '';
            setCartToken(newToken);
            setNonce(newNonce);
            // Fix #2: Persist cartToken
            if (newToken) localStorage.setItem('wc_cart_token', newToken);
            const data = res.data as unknown as CartData;
            setApiCartData(data);

            // Auto-select first option if none chosen
            if (!shippingMethod && data.shipping_rates?.[0]?.shipping_rates?.length > 0) {
                setShippingMethod(data.shipping_rates[0].shipping_rates[0].rate_id);
            }
        }
        setIsCartLoading(false);
    }, [items, cartToken, shippingMethod]);

    useEffect(() => {
        if (!isMounted) return;
        const timer = setTimeout(() => {
            loadApiCart();
        }, 500);
        return () => clearTimeout(timer);
    }, [isMounted, items, shippingMethod]);

    const handleClearCart = () => {
        items.forEach(item => removeFromCart(item.id))
        localStorage.removeItem('wc_cart_token');
        setApiCartData(null);
        setCartToken('');
    }

    // Fix #7: Apply coupon via WC Store API
    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) return;
        if (!cartToken || !nonce) {
            setCouponError('Cart session not ready. Please wait a moment or refresh.');
            return;
        }

        setCouponLoading(true);
        setCouponError(null);
        setCouponSuccess(null);

        const res = await applyCouponAction(couponCode.trim(), cartToken, nonce, lang);

        if (res.success) {
            setCouponSuccess(`Coupon "${couponCode.trim()}" applied!`);
            setCouponCode(""); // Clear input on success

            // Capture updated tokens if provided
            if (res.cartToken) {
                setCartToken(res.cartToken);
                localStorage.setItem('wc_cart_token', res.cartToken);
            }
            if (res.nonce) setNonce(res.nonce);

            // Re-fetch cart to reflect discount
            await loadApiCart(res.cartToken);
        } else {
            setCouponError(res.error || 'Invalid coupon code.');
        }

        setCouponLoading(false);
    };

    const handleRemoveCoupon = async (code: string) => {
        if (!cartToken || !nonce) return;

        setCouponLoading(true);
        const res = await removeCouponAction(code, cartToken, nonce, lang);

        if (res.success) {
            setCouponSuccess(`Coupon "${code}" removed.`);
            setCouponError(null);

            // Capture updated tokens if provided
            if (res.cartToken) {
                setCartToken(res.cartToken);
                localStorage.setItem('wc_cart_token', res.cartToken);
            }
            if (res.nonce) setNonce(res.nonce);

            await loadApiCart(res.cartToken);
        } else {
            setCouponError(res.error || 'Failed to remove coupon.');
        }
        setCouponLoading(false);
    };

    if (!isMounted) return <CartSkeleton />;

    return (
        <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12 flex-1">
            {items.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl max-w-2xl mx-auto border border-slate-100 mt-12">
                    <h2 className="text-2xl font-serif text-[#2e3b84] mb-4">{t?.yourShoppingCart || "Your Shopping Cart"}</h2>
                    <p className="text-slate-600 mb-8 px-4">{t?.cartEmpty || "Your cart is currently empty. Start finding the correct filter for your engine!"}</p>
                    <Link href="/">
                        <Button className="bg-[#2e3b84] hover:bg-[#232d66] px-8 py-6 rounded-lg text-base">{t?.returnToShop || "Return to Shop"}</Button>
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                    {/* Left Column: Cart Items & Coupon */}
                    <div className="flex-1">
                        {/* Header Section */}
                        <div className={`flex ${lang === 'nl' || lang === 'de' ? 'flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8 md:mb-6' : 'justify-between items-end mb-6'}`}>
                            <h1 className={`${lang === 'nl' || lang === 'de' ? 'text-3xl sm:text-4xl md:text-5xl' : 'text-4xl md:text-5xl'} font-serif text-[#313f8c] flex items-baseline gap-3 tracking-tight`}>
                                {t?.cart || "Cart"} <span className="text-base md:text-[17px] font-sans text-slate-800 font-medium">({productCount} {t?.products || "products"})</span>
                            </h1>
                            <button
                                onClick={handleClearCart}
                                className={`text-red-500 text-sm flex items-center gap-1 hover:underline font-medium ${lang === 'nl' || lang === 'de' ? 'md:mb-1.5 self-start md:self-auto' : 'mb-1.5'}`}
                            >
                                <Trash2 size={16} /> {t?.clearCart || "Clear cart"}
                            </button>
                        </div>

                        {/* Free Shipping Banner - threshold fetched live from WC shipping zones API */}
                        {freeShippingThreshold !== null && (() => {
                            const minorUnit = apiCartData?.totals?.currency_minor_unit ?? 2;
                            const cartTotal = apiCartData
                                ? parseInt(apiCartData.totals?.total_items ?? '0', 10) / (10 ** minorUnit)
                                : items.reduce((acc, i) => acc + i.price * i.quantity, 0);
                            const remaining = Math.max(0, freeShippingThreshold! - cartTotal);
                            const progressPct = Math.min(100, (cartTotal / freeShippingThreshold!) * 100);
                            return (
                                <div className="mb-[26px] md:hidden">
                                    <div className="flex items-center justify-start gap-[8px] mb-[10px] text-[#1b9c4b]">
                                        <Truck size={22} strokeWidth={2.2} className="shrink-0" />
                                        {remaining > 0 ? (
                                            <SanitizedHTML
                                                tag="span"
                                                className="text-[16px] translate-y-px"
                                                content={
                                                    t?.spendMore?.replace(
                                                        '{amount}',
                                                        `<strong>${remaining.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>`
                                                    ) || `Spend <strong>${remaining.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> to unlock <strong>free shipping</strong>`
                                                }
                                            />
                                        ) : (
                                            <span className="font-bold text-[16px] translate-y-px">{t?.freeShipping || "🎉 You have free shipping!"}</span>
                                        )}
                                    </div>
                                    <div className="w-full bg-[#edf7f1] rounded-full h-[10px] overflow-hidden relative">
                                        <div
                                            className="bg-[#1b9c4b] h-[10px] rounded-full transition-all duration-500 absolute left-0 top-0 bottom-0"
                                            style={{ width: `${progressPct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Table Header (Desktop) */}
                        <div className="hidden md:grid grid-cols-12 gap-4 bg-[#f8f9fa] px-6 py-[18px] rounded-t-[8px] text-sm font-medium text-slate-800 border focus:outline-none border-b-0 border-slate-100">
                            <div className="col-span-6 lg:col-span-5">{t?.product || "Product"}</div>
                            <div className="col-span-2 text-left pl-4">{t?.price || "Price"}</div>
                            <div className="col-span-2 lg:col-span-3 text-center ml-2">{t?.quantity || "Quantity"}</div>
                            <div className="col-span-2 text-right">Subtotal</div>
                        </div>

                        {/* Mobile Table Header */}
                        <div className="flex md:hidden justify-between items-center bg-[#f8f9fa] px-6 py-4 rounded-[12px] text-lg font-normal text-slate-900 mb-6 font-serif">
                            <div>{t?.product || "Product"}</div>
                            <div>{t?.price || "Price"}</div>
                        </div>

                        <div className="border border-slate-100 md:rounded-b-xl overflow-hidden mb-8 md:mb-12">
                            {items.map((item) => (
                                <div key={item.id} className="flex flex-col md:grid md:grid-cols-12 gap-4 px-4 md:px-6 py-6 items-start md:items-center bg-white border-b border-slate-100 last:border-b-0 relative">
                                    {/* Desktop Product Section (Hidden on Mobile) */}
                                    <div className="hidden md:flex md:col-span-6 lg:col-span-5 gap-5 pr-4">
                                        <div className="w-[84px] h-[84px] shrink-0 bg-[#f8f9fa] rounded-lg p-2 border border-slate-100 flex items-center justify-center relative">
                                            <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                                        </div>
                                        <div className="flex flex-col justify-center">
                                            <Link
                                                href={translateProductHref(`/product/${translatedProducts[item.id]?.slug || item.slug}`, lang)}
                                                className="hover:text-[#313f8c] transition-colors"
                                            >
                                                <SanitizedHTML
                                                    tag="h3"
                                                    className="font-serif text-[19px] text-slate-900 leading-tight"
                                                    content={translatedProducts[item.id]?.title || item.title}
                                                />
                                            </Link>
                                            <p className="text-[13px] text-slate-500 mt-1">{getShippingMessage(item)}</p>
                                        </div>
                                    </div>

                                    {/* Mobile Responsive Layout */}
                                    <div className="flex md:hidden flex-col w-full">
                                        <div className="flex justify-between items-start gap-3 w-full">
                                            <div className="flex gap-4 flex-1">
                                                <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] shrink-0 bg-[#f8f9fa] rounded-lg p-2 border border-slate-100 flex items-center justify-center relative">
                                                    <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                                                </div>
                                                <div className="flex flex-col justify-between py-0.5 flex-1">
                                                    <div>
                                                        <Link
                                                            href={translateProductHref(`/product/${translatedProducts[item.id]?.slug || item.slug}`, lang)}
                                                            className="hover:text-[#313f8c] transition-colors"
                                                        >
                                                            <SanitizedHTML
                                                                tag="h3"
                                                                className="font-serif text-[18px] sm:text-[22px] text-slate-900 leading-tight mb-1"
                                                                content={translatedProducts[item.id]?.title || item.title}
                                                            />
                                                        </Link>
                                                        <p className="text-[13px] text-slate-500">{getShippingMessage(item)}</p>
                                                    </div>

                                                    <div className="flex items-center gap-4 sm:gap-6 mt-3 sm:mt-4">
                                                        <div className="flex items-center border border-slate-200 rounded-xl shrink-0 h-[44px] sm:h-[48px] px-1 sm:px-2 bg-white">
                                                            <button
                                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                                disabled={item.quantity <= 1}
                                                                className="p-2 sm:p-3 hover:bg-slate-50 text-slate-600 transition-colors"
                                                            >
                                                                <Minus size={20} strokeWidth={2.5} />
                                                            </button>
                                                            <span className="w-8 sm:w-10 text-center text-[16px] sm:text-[18px] font-medium text-slate-800">{item.quantity}</span>
                                                            <button
                                                                onClick={() => {
                                                                    if (
                                                                        item.stockQuantity !== null &&
                                                                        item.stockQuantity > 0 &&
                                                                        item.quantity >= item.stockQuantity
                                                                    ) {
                                                                        const errorMsg = t?.outOfStock?.replace('{maxStock}', item.stockQuantity.toString())
                                                                            || `You cannot add more than ${item.stockQuantity} items to your cart.`;
                                                                        // alert(errorMsg);
                                                                        return;
                                                                    }
                                                                    updateQuantity(item.id, item.quantity + 1);
                                                                }}
                                                                className="p-2 sm:p-3 hover:bg-slate-50 text-slate-600 transition-colors"
                                                            >
                                                                <Plus size={20} strokeWidth={2.5} />
                                                            </button>
                                                        </div>
                                                        <button onClick={() => removeFromCart(item.id)} className="text-[#ced4da] hover:text-red-500 transition-colors">
                                                            <Trash2 size={24} strokeWidth={1} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="text-right pt-2 text-[16px] sm:text-[18px] font-serif text-slate-900">
                                                €{item.price.toFixed(2)}
                                            </div>
                                        </div>

                                        {/* Subtotal row: label beneath picture, price beneath unit price */}
                                        <div className="flex justify-between items-center mt-5 pt-3 border-t border-slate-50">
                                            <div className="w-[100px] sm:w-[120px] text-center">
                                                <span className="text-slate-400 text-[13px] font-medium uppercase tracking-tight">{t?.subtotal || "Subtotal"}</span>
                                            </div>
                                            <div className="text-right text-slate-900 font-serif font-medium text-[20px]">
                                                €{(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Desktop Price (Hidden on Mobile) */}
                                    <div className="hidden md:block md:col-span-2 text-left pl-4 text-slate-800 text-[15px] font-medium">
                                        €{item.price.toFixed(2)}
                                    </div>

                                    {/* Desktop Quantity (Hidden on Mobile) */}
                                    <div className="hidden md:flex md:col-span-2 lg:col-span-3 items-center justify-center gap-[14px] lg:gap-2 ml-2">
                                        <div className="flex items-center border border-slate-200 rounded-lg shrink-0">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors">
                                                <Minus size={15} />
                                            </button>
                                            <span className="w-8 text-center text-[15px] font-medium text-slate-800">{item.quantity}</span>
                                            <button 
                                                onClick={() => {
                                                    if (
                                                        item.stockQuantity !== null &&
                                                        item.stockQuantity > 0 &&
                                                        item.quantity >= item.stockQuantity
                                                    ) {
                                                        const errorMsg = t?.outOfStock?.replace('{maxStock}', item.stockQuantity.toString())
                                                            || `You cannot add more than ${item.stockQuantity} items to your cart.`;
                                                        // alert(errorMsg);
                                                        return;
                                                    }
                                                    updateQuantity(item.id, item.quantity + 1);
                                                }} 
                                                className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors"
                                            >
                                                <Plus size={15} />
                                            </button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="text-[#aeb5c2] hover:text-red-500 transition-colors shrink-0 mt-px">
                                            <Trash2 size={20} strokeWidth={1.5} />
                                        </button>
                                    </div>

                                    {/* Desktop Subtotal (Hidden on Mobile) */}
                                    <div className="hidden md:block md:col-span-2 text-right text-slate-800 text-[15px] font-medium">
                                        €{(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Continue Shopping Divider */}
                        <div className="flex flex-col items-center mb-12 mt-4">
                            <div className="flex items-center w-[280px] mb-8">
                                <div className="h-px bg-slate-200 flex-1"></div>
                                <span className="text-[11px] text-slate-400 px-4 font-semibold uppercase tracking-wider">{t?.or || "OR"}</span>
                                <div className="h-px bg-slate-200 flex-1"></div>
                            </div>
                            <div className="flex flex-col sm:flex-row items-center gap-4">
                                <span className="text-slate-800 font-medium text-[15px]">{t?.wantToOrderMore || "Want to order more?"}</span>
                                <Link href="/">
                                    <Button className="bg-[#313f8c] hover:bg-[#232d66] rounded-md px-6 py-[22px] text-[15px] font-medium shadow-none">
                                        {t?.continueShopping || "Continue Shopping"}
                                    </Button>
                                </Link>
                            </div>
                        </div>

                        {/* Applied Coupons List */}
                        {apiCartData?.coupons && apiCartData.coupons.length > 0 && (
                            <div className="mb-4 flex flex-wrap gap-2 px-2">
                                {apiCartData.coupons.map((c: CartCoupon) => (
                                    <div key={c.code} className="bg-green-100 text-green-600 px-4 py-2 rounded-lg flex items-center gap-3 text-[14px] font-medium border border-[#e0e7ff] animate-in fade-in slide-in-from-top-1">
                                        <span className="uppercase tracking-wider font-bold">{c.label || c.code}</span>
                                        <button
                                            onClick={() => handleRemoveCoupon(c.code)}
                                            className="text-green-600 hover:text-red-500 transition-colors ml-1 p-0.5"
                                            disabled={couponLoading}
                                            title="Remove coupon"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Coupon Code Input */}
                        <div className="border border-slate-200 rounded-[16px] md:rounded-[8px] p-[20px] flex flex-col gap-3 md:gap-0 md:flex-row md:items-center w-full xl:w-[783px]">
                            <span className="text-[#1A1A1A] font-medium text-[20px] md:text-[16px] font-satoshi text-center md:text-left md:pr-5 md:shrink-0 md:w-auto">
                                {t?.couponCode || "Coupon Code"}
                            </span>

                            <div className="flex items-center border border-[#E6E6E6] rounded-full p-1 gap-1 flex-1 w-full xl:w-[623px] h-[52px]">
                                <input
                                    type="text"
                                    placeholder={t?.enterCode || "Enter code"}
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleApplyCoupon()}
                                    className="flex-1 outline-none px-4 text-[14px] md:text-[15px] placeholder:text-slate-400 min-w-0"
                                />
                                <Button
                                    onClick={handleApplyCoupon}
                                    disabled={couponLoading || !couponCode.trim()}
                                    className="bg-[#313f8c] hover:bg-[#232d66] rounded-full px-5 md:px-8 py-2.5 md:py-[14px] text-[16px] md:text-[16px] font-medium shadow-none disabled:opacity-60 h-auto font-satoshi md:-mr-[4px] placeholder:font-satoshi placeholder:text-[#999999]"
                                >
                                    {couponLoading ? <Loader2 size={16} className="animate-spin" /> : (t?.applyCoupon || 'Apply Coupon')}
                                </Button>
                            </div>
                        </div>
                        {/* Coupon feedback messages */}
                        {couponError && <SanitizedHTML tag="p" className="text-red-500 text-sm mt-2 px-2" content={couponError} />}
                        {couponSuccess && <SanitizedHTML tag="p" className="text-green-600 text-sm mt-2 px-2" content={couponSuccess} />}
                    </div>

                    {/* Right Column: Savings & Totals */}
                    <div className="w-full lg:w-[380px] xl:w-[410px] shrink-0 mt-2 lg:mt-0">
                        {/* Free Shipping Banner - threshold fetched live from WC shipping zones API */}
                        {freeShippingThreshold !== null && (() => {
                            const minorUnit = apiCartData?.totals?.currency_minor_unit ?? 2;
                            const cartTotal = apiCartData
                                ? parseInt(apiCartData.totals?.total_items ?? '0', 10) / (10 ** minorUnit)
                                : items.reduce((acc, i) => acc + i.price * i.quantity, 0);
                            const remaining = Math.max(0, freeShippingThreshold! - cartTotal);
                            const progressPct = Math.min(100, (cartTotal / freeShippingThreshold!) * 100);
                            return (
                                <div className="mb-[26px] hidden md:block">
                                    <div className="flex items-center justify-start gap-[8px] mb-[10px] text-[#1b9c4b]">
                                        <Truck size={22} strokeWidth={2.2} className="shrink-0" />
                                        {remaining > 0 ? (
                                            <SanitizedHTML
                                                tag="span"
                                                className="text-[16px] translate-y-px"
                                                content={
                                                    t?.spendMore?.replace(
                                                        '{amount}',
                                                        `<strong>${remaining.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>`
                                                    ) || `Spend <strong>${remaining.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> to unlock <strong>free shipping</strong>`
                                                }
                                            />
                                        ) : (
                                            <span className="font-bold text-[16px] translate-y-px">{t?.freeShipping || "🎉 You have free shipping!"}</span>
                                        )}
                                    </div>
                                    <div className="w-full bg-[#edf7f1] rounded-full h-[10px] overflow-hidden relative">
                                        <div
                                            className="bg-[#1b9c4b] h-[10px] rounded-full transition-all duration-500 absolute left-0 top-0 bottom-0"
                                            style={{ width: `${progressPct}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })()}

                        {/* Cart Totals Box */}
                        <div className="bg-[#f8f9fa] rounded-[8px] px-7 py-5 sticky top-4 border border-slate-100">
                            <h2 className="text-[26px] font-serif text-slate-900 mb-6">{t?.cartTotals || "Cart Totals"}</h2>

                            <div className="flex justify-between items-center py-[14px] border-b border-slate-200 text-sm">
                                <span className="text-slate-800 font-medium">{t?.subtotal || "Subtotal"}</span>
                                <span className="text-slate-600">
                                    {apiCartData ? `€${(parseInt(apiCartData.totals?.total_items, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : (
                                        isCartLoading ? <Skeleton className="h-5 w-16" /> : '€0.00'
                                    )}
                                </span>
                            </div>

                            {/* Transparent breakdown of all bill components coming from WC totals */}
                            {apiCartData?.totals && (
                                <div className="pt-4 pb-2 space-y-2 text-sm border-b border-slate-200">
                                    {/* Coupon / discount breakdown */}
                                    {apiCartData.coupons && apiCartData.coupons.length > 0 ? (
                                        apiCartData.coupons.map((coupon: CartCoupon) => (
                                            <div key={coupon.code} className="flex justify-between items-center text-green-600">
                                                <span className="font-medium flex items-center gap-2">
                                                    {t?.couponCode || "Coupon"}: <span className="uppercase">{coupon.code}</span>
                                                </span>
                                                <span>
                                                    -€{(
                                                        parseInt(coupon.totals.total_discount, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        ))
                                    ) : (
                                        /* Fallback to generic discount total if no individual coupons found but discount > 0 */
                                        apiCartData.totals.total_discount &&
                                        parseInt(apiCartData.totals.total_discount, 10) > 0 && (
                                            <div className="flex justify-between items-center">
                                                <span className="text-slate-800 font-medium">
                                                    {t?.couponCode || "Discounts"}
                                                </span>
                                                <span className="text-green-600">
                                                    -€{(
                                                        parseInt(apiCartData.totals.total_discount, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        )
                                    )}

                                    {/* Shipping total (if WC returned a concrete shipping amount) */}
                                    {apiCartData.totals.total_shipping &&
                                        parseInt(apiCartData.totals.total_shipping, 10) > 0 && (
                                            <div className="flex justify-between items-center">
                                                <span className="text-slate-800 font-medium">
                                                    {t?.shipping || "Shipping"}
                                                </span>
                                                <span className="text-slate-600">
                                                    €{(
                                                        parseInt(apiCartData.totals.total_shipping, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        )}

                                    {/* Additional fees if present */}
                                    {apiCartData.totals.total_fees &&
                                        parseInt(apiCartData.totals.total_fees, 10) > 0 && (
                                            <div className="flex justify-between items-center">
                                                <span className="text-slate-800 font-medium">Fees</span>
                                                <span className="text-slate-600">
                                                    €{(
                                                        parseInt(apiCartData.totals.total_fees, 10) /
                                                        10 ** apiCartData.totals.currency_minor_unit
                                                    ).toFixed(2)}
                                                </span>
                                            </div>
                                        )}
                                </div>
                            )}

                            <div className={`py-6 border-b border-slate-200 ${isCartLoading ? 'opacity-50 pointer-events-none' : ''}`}>
                                <span className="text-slate-800 font-medium block mb-4 text-[15px]">{t?.shippingEstimator || "Shipping Estimator"}</span>

                                <div className="space-y-[18px]">
                                    {apiCartData?.shipping_rates?.[0]?.shipping_rates?.map((opt: ShippingRate) => {
                                        // Map shipping method names to images
                                        const getShippingImage = (methodName: string) => {
                                            const name = methodName.toLowerCase();
                                            if (name.includes('dhl')) return { src: '/ship/dhl.svg', width: 72, height: 16 };
                                            if (name.includes('post')) return { src: '/ship/post.svg', width: 24, height: 24 };
                                            return { src: '/ship/own.svg', width: 20, height: 20 }; // default image
                                        };

                                        const shippingImg = getShippingImage(opt.name);

                                        return (
                                            <label
                                                key={opt.rate_id}
                                                onClick={() => setShippingMethod(opt.rate_id)}
                                                className="flex items-center gap-[14px] cursor-pointer group"
                                            >
                                                <input
                                                    type="radio"
                                                    name="shipping"
                                                    className="w-[18px] h-[18px] accent-[#313f8c]"
                                                    value={opt.rate_id}
                                                    checked={shippingMethod === opt.rate_id}
                                                    onChange={() => setShippingMethod(opt.rate_id)}
                                                />
                                                <div className="flex items-center gap-[6px]">
                                                    <Image
                                                        src={shippingImg.src}
                                                        alt={opt.name}
                                                        width={shippingImg.width}
                                                        height={shippingImg.height}
                                                        className="object-contain"
                                                    />
                                                    <span className="text-[13.5px] text-slate-800 font-medium ml-1">
                                                        {opt.name} {opt.price !== "0" && `(€${(parseInt(opt.price, 10) / 100).toFixed(2)})`}
                                                    </span>
                                                </div>
                                            </label>
                                        );
                                    })}

                                    {(!apiCartData?.shipping_rates || apiCartData.shipping_rates.length === 0) && (
                                        <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-md border border-slate-100 italic">
                                            {t?.shipping || "Proceed to checkout to enter your address and calculate accurate shipping rates."}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="pt-5 pb-4 space-y-3.5 border-b border-slate-200 relative">
                                {isCartLoading && (
                                    <div className="absolute inset-0 bg-white/60 flex items-center justify-center backdrop-blur-[1px] z-10">
                                        <Loader2 className="animate-spin text-[#2e3b84]" size={20} />
                                    </div>
                                )}
                                <div className="flex justify-between items-center whitespace-nowrap">
                                    <span className="text-slate-800 font-medium text-[15px]">Total (excl VAT)</span>
                                    <span className="text-slate-600 text-[15px]">
                                        {apiCartData ? `€${((parseInt(apiCartData.totals?.total_price, 10) - parseInt(apiCartData.totals?.total_tax, 10)) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : (
                                            isCartLoading ? <Skeleton className="h-5 w-16" /> : '€0.00'
                                        )}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center whitespace-nowrap">
                                    <span className="text-slate-800 font-medium text-[15px]">{t?.vat || "VAT"}</span>
                                    <span className="text-slate-600 text-[15px]">
                                        {apiCartData ? `€${(parseInt(apiCartData.totals?.total_tax, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : (
                                            isCartLoading ? <Skeleton className="h-5 w-16" /> : '€0.00'
                                        )}
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-6 pb-6">
                                <span className="text-slate-800 font-medium text-[15px]">{t?.totalIncl || "Total (inc BTW)"}</span>
                                <span className="font-medium text-slate-800 text-[22px]">
                                    {apiCartData ? `€${(parseInt(apiCartData.totals?.total_price, 10) / (10 ** apiCartData.totals?.currency_minor_unit)).toFixed(2)}` : (
                                        isCartLoading ? <Skeleton className="h-8 w-24" /> : '€0.00'
                                    )}
                                </span>
                            </div>

                            <Link href="/checkout" className="block w-full">
                                <Button className="w-full bg-[#313f8c] hover:bg-[#232d66] py-[26px] text-[15px] font-medium rounded-lg shadow-sm transition-all duration-200 group relative overflow-hidden">
                                    {t?.proceedToCheckout || "Proceed to checkout"}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}