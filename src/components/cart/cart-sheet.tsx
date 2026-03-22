"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2, Minus, Plus, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetClose
} from "@/components/ui/sheet"
import { useCartStore } from "@/store/useCartStore"
import { useEffect, useState, useRef } from "react"
import { useParams } from "next/navigation"
import { toast } from "sonner"
import { Input } from "../ui/input"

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

// Mock data for upsell
const UPSELL_PRODUCTS = [
    {
        id: "upsell-1",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 12.50,
        image: "/images/upsell-1.png", // specific images might not exist, use placeholders or existing product images if known. 
        // Using a placeholder approach or reused images for now. in real app valid images are needed.
        // I will use a generic placeholder or reuse an existing one if I knew it.
        // For now, I'll use a valid placeholder url if possible or just comments.
        // Actually, I'll use a placeholder text if image fails or just omit image src to be safe or use a known one.
        // Let's assume standard placeholder structure.
        slug: "volvo-penta-zinc-anode-855105"
    },
    {
        id: "upsell-2",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 12.50,
        image: "/images/upsell-2.png",
        slug: "volvo-penta-zinc-anode-855105-2"
    },
    {
        id: "upsell-3",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 12.50,
        image: "/images/upsell-3.png",
        slug: "volvo-penta-zinc-anode-855105-3"
    },
    {
        id: "upsell-4",
        title: "Volvo Penta Zinc Anode | 855105",
        price: 12.50,
        image: "/images/upsell-4.png",
        slug: "volvo-penta-zinc-anode-855105-4"
    }
]


export default function CartSheet() {
    const { items, updateQuantity, removeFromCart, isOpen, closeCart } = useCartStore()
    const [isMounted, setIsMounted] = useState(false)
    const [couponCode, setCouponCode] = useState("")
    const params = useParams()
    const lang = (params?.locale as string) || 'en'
    const [dict, setDict] = useState<Dictionary>({})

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

    useEffect(() => {
        setIsMounted(true)
    }, [])

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    // 21% VAT assumption from previous code or standard
    const vat = subtotal * 0.21
    // Total is subtotal (which usually includes tax in B2C or we add it? 
    // The previous code had "DHL Standard (Inc. 21% VAT)" but subtotal was sum of prices.
    // Let's assume prices include VAT for simplicity or follow the Image "Total".
    // In image: Subtotal €79.62, VAT €9.62, Total €79.62. 
    // This implies Subtotal INCLUDES VAT, and VAT line is just informative "Including VAT €9.62".
    // Let's calculate VAT from the total if it's inclusive. VAT = Total - (Total / 1.21)

    // However, looking at the image: Subtotal 79.62, Total 79.62. VAT 9.62.
    // 79.62 - 70 = 9.62. So 70 + 9.62 = 79.62. 
    // 9.62 / 70 = ~13.7% ? No.
    // 9.62 / 79.62 = 0.12.
    // Let's stick to the visual: Subtotal, VAT (informative), Total.
    const calculatedVat = subtotal - (subtotal / 1.21); // Assuming 21% VAT included

    const freeShippingThreshold = 50; // Example threshold
    const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100)
    const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)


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
                <div className="bg-[#2e3b84] px-6 py-3 text-white text-center items-center flex justify-center text-sm font-medium h-[29px] ">
                    {remainingForFreeShipping > 0 ? (
                        <span>
                            {t?.spendMore?.replace('{amount}', new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(remainingForFreeShipping)) || `Spend ${new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' }).format(remainingForFreeShipping)} to unlock free shipping`}
                        </span>
                    ) : (
                        <span>{t?.freeShipping || "You have unlocked free shipping!"}</span>
                    )}
                </div>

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
                                    {UPSELL_PRODUCTS.map((product) => (
                                        <div key={product.id} className="flex flex-col gap-2 shrink-0 min-w-[120px] w-[120px] group cursor-pointer">
                                            <div className="relative bg-[#F4F4F5] border border-slate-200 rounded-[10px] flex items-center justify-center overflow-hidden transition-all group-hover:border-[#2e3b84]">
                                                <button className="absolute top-[5px] left-[78px] bg-[#2e3b84] text-white w-[36px] h-[36px] flex items-center justify-center rounded-bl-[10px] z-10 transition-colors hover:bg-[#232d66] rounded-[8px]">
                                                    <Plus size={16} />
                                                </button>
                                                <div className="relative p-3 flex items-center justify-center h-[120px] w-[120px] rounded-[8px]">
                                                    <Image 
                                                        src={product.image} 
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
                            <div className="bg-[#F7F8FB] p-4 rounded-[8px] flex justify-center items-center gap-2 w-[387px] h-[61px]">
                                <Input
                                    placeholder="Enter coupon code"
                                    className="bg-white border-dashed border border-black/5 h-9 text-sm rounded-[8px]"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                />
                                <Button className="bg-[#2e3b84] hover:bg-[#232d66] h-9 text-xs px-4 rounded-[8px]">
                                    Apply
                                </Button>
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
                        <div className="flex justify-between items-center text-sm">
                            <span className="font-medium text-slate-900">{t?.vat || "VAT"}</span>
                            <span className="font-medium text-slate-700">€{calculatedVat.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-lg mt-2 pt-2 border-t border-slate-200">
                            <span className="font-bold text-slate-900">{t?.total || "Total"}</span>
                            <span className="font-bold text-slate-900">€{subtotal.toFixed(2)}</span>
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
