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
import { useEffect, useState } from "react"

export default function CartSheet() {
    const { items, updateQuantity, removeFromCart, isOpen, closeCart } = useCartStore()
    const [isMounted, setIsMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        setIsMounted(true)
    }, [])

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    if (!isMounted) return null

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
            <SheetContent className="w-full sm:max-w-md flex flex-col h-full p-0 gap-0">
                <SheetHeader className="p-6 border-b">
                    <SheetTitle className="flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5" />
                        Shopping Cart ({items.length})
                    </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                            <div className="bg-slate-50 p-6 rounded-full">
                                <ShoppingCart className="w-10 h-10 text-slate-300" />
                            </div>
                            <div className="space-y-1">
                                <p className="font-medium text-slate-900">Your cart is empty</p>
                                <p className="text-sm text-slate-500">Looks like you haven&apos;t added anything yet.</p>
                            </div>
                            <SheetClose asChild>
                                <Button variant="outline" onClick={closeCart} className="mt-4">
                                    Start Shopping
                                </Button>
                            </SheetClose>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-4 group">
                                    <div className="relative w-24 h-24 shrink-0 bg-slate-50 rounded-lg border border-slate-100 overflow-hidden">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-contain p-2 mix-blend-multiply"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div className="space-y-1">
                                            <h4 className="font-medium text-sm line-clamp-2 text-slate-900 group-hover:text-[#2e3b84] transition-colors leading-snug">
                                                {item.title}
                                            </h4>
                                            <p className="text-sm font-bold text-[#2e3b84]">
                                                €{item.price.toFixed(2)}
                                            </p>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center border border-slate-200 rounded-lg h-8 bg-white">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="w-8 h-full flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors disabled:opacity-50 disabled:hover:bg-transparent rounded-l-lg"
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="w-8 text-center text-xs font-semibold tabular-nums">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="w-8 h-full flex items-center justify-center hover:bg-slate-50 text-slate-600 transition-colors rounded-r-lg"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-slate-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-md transition-all"
                                                title="Remove item"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="border-t p-6 bg-slate-50/50 space-y-4">
                        <div className="space-y-2">
                            <div className="flex justify-between items-center text-slate-600">
                                <span>Subtotal</span>
                                <span>€{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between items-center text-slate-600">
                                <span>Shipping</span>
                                <span className="text-green-600 font-medium">Free</span>
                            </div>
                            <div className="flex justify-between items-center font-bold text-lg pt-2 border-t text-slate-900">
                                <span>Total</span>
                                <span>€{subtotal.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Link href="/cart" onClick={closeCart} className="w-full">
                                <Button variant="outline" className="w-full h-11 border-slate-300 hover:bg-slate-50 hover:text-slate-900">
                                    View Cart
                                </Button>
                            </Link>
                            <Button className="w-full h-11 bg-[#2e3b84] hover:bg-[#232d66] shadow-md hover:shadow-lg transition-all">
                                Checkout
                            </Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    )
}
