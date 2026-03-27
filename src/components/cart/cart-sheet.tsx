"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2, Minus, Plus, ShoppingCart, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose
} from "@/components/ui/sheet"
import { useCartStore } from "@/store/useCartStore"
import { useEffect, useState, useRef, useCallback } from "react"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { Input } from "../ui/input"
import { fetchLiveCartAction, applyCouponAction, fetchProductsAction, fetchFreeShippingThreshold } from "@/lib/actions"

interface Dictionary {
    cart?: {
        myCart?: string;
        empty?: string;
        emptyDescription?: string;
        startShopping?: string;
        subtotal?: string;
        vat?: string;
        total?: string;
        viewCart?: string;
        checkout?: string;
        deliveryIn?: string;
        freeShipping?: string;
        spendMore?: string;
        stockLimit?: string;
    };
}


export default function CartSheet() {
    const { items, updateQuantity, removeFromCart, isOpen, closeCart } = useCartStore()
    const [isMounted, setIsMounted] = useState(false)
    const [couponCode, setCouponCode] = useState("")
    const params = useParams()
    const lang = (params?.locale as string) || 'en'
    const [dict, setDict] = useState<Dictionary>({})

    const [apiCartData, setApiCartData] = useState<any>(null)
    const [cartToken, setCartToken] = useState<string>(() => {
        if (typeof window !== 'undefined') return localStorage.getItem('wc_cart_token') || '';
        return '';
    })
    const [nonce, setNonce] = useState<string>('')
    const [isCartLoading, setIsCartLoading] = useState(false)
    const [couponLoading, setCouponLoading] = useState(false)
    const [couponError, setCouponError] = useState<string | null>(null)
    const [couponSuccess, setCouponSuccess] = useState<string | null>(null)
    const [upsellProducts, setUpsellProducts] = useState<any[]>([])

    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [isDragging, setIsDragging] = useState(false)
    const [startX, setStartX] = useState(0)
    const [scrollLeftState, setScrollLeftState] = useState(0)

    useEffect(() => {
        const el = scrollContainerRef.current
        if (!el) return

        const onWheel = (e: WheelEvent) => {
            if (e.deltaY === 0) return
            e.preventDefault()
            el.scrollLeft += e.deltaY
        }
        
        el.addEventListener('wheel', onWheel, { passive: false })
        return () => el.removeEventListener('wheel', onWheel)
    }, [isOpen, isMounted])

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!scrollContainerRef.current) return
        setIsDragging(true)
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft)
        setScrollLeftState(scrollContainerRef.current.scrollLeft)
    }
    const handleMouseLeave = () => setIsDragging(false)
    const handleMouseUp = () => setIsDragging(false)
    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !scrollContainerRef.current) return
        e.preventDefault()
        const x = e.pageX - scrollContainerRef.current.offsetLeft
        const walk = (x - startX) * 2
        scrollContainerRef.current.scrollLeft = scrollLeftState - walk
    }

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default))
    }, [lang])

    const t = dict?.cart

    const [freeShippingThreshold, setFreeShippingThreshold] = useState<number | null>(null);

    useEffect(() => {
        setIsMounted(true)
        fetchFreeShippingThreshold().then(setFreeShippingThreshold);
    }, [])

    const loadApiCart = useCallback(async (tokenOverride?: string) => {
        if (items.length === 0) return;
        setIsCartLoading(true);
        try {
            const res = await fetchLiveCartAction(items, tokenOverride || cartToken || undefined);
            if (res.success && res.data) {
                const newToken = res.cartToken || '';
                if (newToken) {
                    setCartToken(newToken);
                    localStorage.setItem('wc_cart_token', newToken);
                }
                setNonce(res.nonce || '');
                setApiCartData(res.data);
            }
        } finally {
            setIsCartLoading(false);
        }
    }, [items, cartToken]);

    useEffect(() => {
        if (isMounted && isOpen) {
            const timer = setTimeout(() => {
                loadApiCart();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isMounted, isOpen, items, loadApiCart]);

    useEffect(() => {
        async function loadUpsell() {
            try {
                const res = await fetchProductsAction('', 1, 4, undefined, undefined, undefined, undefined, 'popularity', 'desc', lang);
                if (res?.products && res.products.length > 0) {
                    setUpsellProducts(res.products);
                }
            } catch (e) {
                console.error(e);
            }
        }
        if (isOpen) {
            loadUpsell();
        }
    }, [lang, isOpen]);

    const handleApplyCoupon = async () => {
        if (!couponCode.trim()) return;
        if (!cartToken || !nonce) {
            setCouponError("Cart session not ready. Please wait.");
            return;
        }
        setCouponLoading(true);
        setCouponError(null);
        setCouponSuccess(null);
        const res = await applyCouponAction(couponCode.trim(), cartToken, nonce, lang);
        if (res.success) {
            setCouponSuccess(`Coupon "${couponCode.trim()}" applied!`);
            setCouponCode("");
            if (res.cartToken) {
                setCartToken(res.cartToken);
                localStorage.setItem('wc_cart_token', res.cartToken);
            }
            if (res.nonce) setNonce(res.nonce);
            await loadApiCart(res.cartToken);
        } else {
            setCouponError(res.error || "Invalid coupon code.");
        }
        setCouponLoading(false);
    }

    const baseSubtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const minorUnit = apiCartData?.totals?.currency_minor_unit ?? 2
    
    const subtotal = apiCartData 
        ? parseInt(apiCartData.totals?.total_items || '0', 10) / (10 ** minorUnit) 
        : baseSubtotal

    const calculatedVat = apiCartData 
        ? parseInt(apiCartData.totals?.total_tax || '0', 10) / (10 ** minorUnit) 
        : (baseSubtotal - (baseSubtotal / 1.21))

    const discount = apiCartData?.totals?.total_discount 
        ? parseInt(apiCartData.totals.total_discount, 10) / (10 ** minorUnit) 
        : 0

    const total = apiCartData 
        ? parseInt(apiCartData.totals?.total_price || '0', 10) / (10 ** minorUnit) 
        : baseSubtotal

    const shippingTotal = apiCartData?.totals?.total_shipping
        ? parseInt(apiCartData.totals.total_shipping, 10) / (10 ** minorUnit)
        : 0

    const fees = apiCartData?.totals?.total_fees
        ? parseInt(apiCartData.totals.total_fees, 10) / (10 ** minorUnit)
        : 0

    const cartTotalForShipping = apiCartData
        ? parseInt(apiCartData.totals?.total_items || '0', 10) / (10 ** minorUnit)
        : baseSubtotal;

    const remainingForFreeShipping = freeShippingThreshold !== null ? Math.max(0, freeShippingThreshold - cartTotalForShipping) : 0;


    if (!isMounted) return null

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
            <SheetContent className="w-full sm:max-w-md flex flex-col h-full p-0 gap-0 border-l border-slate-200 shadow-2xl z-[90]">
                {/* Header */}
                <SheetHeader className="px-6 py-5 border-b border-slate-100 flex flex-row items-center justify-between space-y-0">
                    <SheetTitle className="font-serif text-3xl font-normal text-slate-900">
                        {t?.myCart || "My Cart"}
                    </SheetTitle>
                    {/* Close button is handled by Sheet primitive but we can add a custom one if needed or rely on default X */}
                </SheetHeader>

                {/* Free Shipping Banner */}
                {freeShippingThreshold !== null && (
                    <div className="bg-[#2e3b84] px-6 py-3 text-white text-center items-center flex justify-center text-sm font-medium h-[29px] ">
                        {remainingForFreeShipping > 0 ? (
                            <span dangerouslySetInnerHTML={{
                                __html: t?.spendMore?.replace(
                                    '{amount}', 
                                    `<strong>€${remainingForFreeShipping.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>`
                                ) || `Spend <strong>€${remainingForFreeShipping.toLocaleString(lang === 'nl' ? 'nl-NL' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> to unlock <strong>free shipping</strong>`
                            }} />
                        ) : (
                            <span dangerouslySetInnerHTML={{ __html: t?.freeShipping || "<strong>You have unlocked free shipping!</strong>" }} />
                        )}
                    </div>
                )}

                <div className="flex-1 overflow-y-auto scrollbar-minimal">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4 p-6">
                            <div className="bg-slate-50 p-6 rounded-full">
                                <ShoppingCart className="w-10 h-10 text-slate-300" />
                            </div>
                            <div className="space-y-1">
                                <p className="font-medium text-slate-900">{t?.empty || "Your cart is empty"}</p>
                                <p className="text-sm text-slate-500">{t?.emptyDescription || "Looks like you haven't added anything yet."}</p>
                            </div>
                            <SheetClose asChild>
                                <Button variant="outline" onClick={closeCart} className="mt-4">
                                    {t?.startShopping || "Start Shopping"}
                                </Button>
                            </SheetClose>
                        </div>
                    ) : (
                        <div className="p-6 space-y-8">
                            {/* Cart Items */}
                            <div className="space-y-6">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4 relative group">
                                        {/* Remove Button - Absolute top right or aligned */}
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="absolute top-0 right-0 text-slate-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                        {/* Image */}
                                        <div className="relative w-20 h-20 shrink-0 border border-[#0000001A] rounded-[8px] bg-white p-2">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-contain rounded-[8px]"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 pr-6"> {/* Padding right for delete button */}
                                            <div className="mb-1">
                                                <h4
                                                    className="font-serif text-[15px] text-slate-900 leading-tight mb-1"
                                                    dangerouslySetInnerHTML={{ __html: item.title }}
                                                />
                                                <div className="text-lg font-medium text-slate-700">
                                                    €{item.price.toFixed(2)}
                                                </div>
                                                {/* <p className="text-xs text-slate-400 mt-1">
                                                    {t?.deliveryIn || "Delivery in 2 days"}
                                                </p> */}
                                            </div>

                                            {/* Quantity Control */}
                                            <div className="flex items-center mt-3">
                                                <div className="flex items-center border border-slate-200 rounded-[8px] text-sm px-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="px-2 py-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="min-w-[20px] text-center font-medium text-slate-900">{item.quantity}</span>
                                                    <button
                                                        onClick={() => {
                                                            if (item.stockQuantity !== null && item.quantity >= item.stockQuantity) {
                                                                const errorMsg = t?.stockLimit?.replace('{maxStock}', item.stockQuantity.toString())
                                                                    || `You cannot add more than ${item.stockQuantity} items to your cart.`;
                                                                toast.error(errorMsg);
                                                                return;
                                                            }
                                                            updateQuantity(item.id, item.quantity + 1);
                                                        }}
                                                        className="px-2 py-1 text-slate-500 hover:text-slate-900"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Upsell Section */}
                            <div className="pt-4">
                                <h3 className="font-medium text-slate-900 mb-4 font-satoshi text-[18px]">You may also like</h3>
                                <div className="grid grid-cols-2 gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                </div>
                                <div 
                                    ref={scrollContainerRef}
                                    className={`flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide select-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                                    onMouseDown={handleMouseDown}
                                    onMouseLeave={handleMouseLeave}
                                    onMouseUp={handleMouseUp}
                                    onMouseMove={handleMouseMove}
                                >
                                    {upsellProducts.map((product: any) => (
                                        <div key={product.id} className="flex flex-col gap-2 shrink-0 min-w-[120px] w-[120px] group cursor-pointer">
                                            <div className="relative bg-[#F4F4F5] border border-slate-200 rounded-[10px] flex items-center justify-center overflow-hidden transition-all group-hover:border-[#2e3b84]">
                                                <button 
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation();
                                                        const p = {
                                                            id: product.id.toString(),
                                                            title: product.title || product.name,
                                                            price: parseFloat(product.price),
                                                            image: product.image || (product.images && product.images.length > 0 ? product.images[0] : '/placeholder.png'),
                                                            slug: product.slug,
                                                            stockQuantity: product.stockQuantity ?? null
                                                        };
                                                        if (p.stockQuantity !== null && p.stockQuantity <= 0) {
                                                            toast.error("Product is out of stock.");
                                                            return;
                                                        }
                                                        useCartStore.getState().addToCart(p);
                                                        toast.success("Added to cart");
                                                    }}
                                                    className="absolute top-[5px] left-[78px] bg-[#2e3b84] text-white w-[36px] h-[36px] flex items-center justify-center rounded-bl-[10px] z-10 transition-colors hover:bg-[#232d66] rounded-[8px]"
                                                >
                                                    <Plus size={16} />
                                                </button>
                                                <div className="relative p-3 flex items-center justify-center h-[120px] w-[120px] rounded-[8px]">
                                                    <Image 
                                                        src={product.image || (product.images && product.images.length > 0 ? product.images[0] : '/placeholder.png')} 
                                                        alt={product.title} 
                                                        fill 
                                                        draggable={false}
                                                        className="object-contain mix-blend-multiply drop-shadow-sm pointer-events-none" 
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <p className="text-[11px] leading-[1.3] text-slate-800 font-medium line-clamp-2">{product.title}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>


                            {/* Coupon Section */}
                            <div className="bg-[#F7F8FB] p-4 rounded-[8px] flex flex-col justify-center items-start gap-2 w-[387px] min-h-[61px]">
                                <div className="flex w-full gap-2">
                                    <Input
                                        placeholder="Enter coupon code"
                                        className="bg-white border-dashed border border-black/5 h-9 text-sm rounded-[8px] flex-1"
                                        value={couponCode}
                                        onChange={(e) => setCouponCode(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                handleApplyCoupon();
                                            }
                                        }}
                                    />
                                    <Button onClick={handleApplyCoupon} disabled={couponLoading || !couponCode.trim()} className="bg-[#2e3b84] hover:bg-[#232d66] h-9 text-xs px-4 rounded-[8px] w-[70px]">
                                        {couponLoading ? <Loader2 size={16} className="animate-spin" /> : "Apply"}
                                    </Button>
                                </div>
                                {couponError && <p className="text-red-500 text-[11px] leading-tight m-0">{couponError}</p>}
                                {couponSuccess && <p className="text-green-600 text-[11px] leading-tight m-0">{couponSuccess}</p>}
                            </div>

                        </div>
                    )}
                </div>

                {/* Footer Totals */}
                {items.length > 0 && (
                    <div className="border-t border-slate-100 p-6 bg-slate-50/30 space-y-3">
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium text-slate-900">{t?.subtotal || "Subtotal"}</span>
                            <span className="font-medium text-slate-700">€{subtotal.toFixed(2)}</span>
                        </div>
                        {discount > 0 && (
                            <div className="flex justify-between items-center text-sm text-green-600">
                                <span className="font-medium">Discount</span>
                                <span className="font-medium">-€{discount.toFixed(2)}</span>
                            </div>
                        )}
                        {shippingTotal > 0 && (
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-medium text-slate-900">Shipping</span>
                                <span className="font-medium text-slate-700">€{shippingTotal.toFixed(2)}</span>
                            </div>
                        )}
                        {fees > 0 && (
                            <div className="flex justify-between items-center text-sm">
                                <span className="font-medium text-slate-900">Fees</span>
                                <span className="font-medium text-slate-700">€{fees.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium text-slate-900">{t?.vat || "VAT"}</span>
                            <span className="font-medium text-slate-700">€{calculatedVat.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-lg mt-2 pt-2 border-t border-slate-200">
                            <span className="font-bold text-slate-900">{t?.total || "Total"}</span>
                            <span className="font-bold text-slate-900">€{total.toFixed(2)}</span>
                        </div>

                        <div className="flex gap-3 mt-4">
                            <Link href="/cart" onClick={closeCart} className="flex-1">
                                <Button variant="outline" className="w-full h-12 font-medium text-base rounded-full border-[#2e3b84] text-[#2e3b84] hover:bg-[#2e3b84] hover:text-white transition-all">
                                    {t?.viewCart || "View Cart"}
                                </Button>
                            </Link>
                            <Link href="/checkout" onClick={closeCart} className="flex-1">
                                <Button className="w-full h-12 bg-[#2e3b84] hover:bg-[#232d66] text-white font-medium text-base rounded-full shadow-lg hover:shadow-xl transition-all">
                                    {t?.checkout || "Checkout"}
                                </Button>
                            </Link>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}
