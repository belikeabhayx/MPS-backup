"use client"

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Minus, Plus } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useCartStore } from '@/store/useCartStore'
import NormalFooter from '@/components/footer/footer'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";

export default function CartPage() {
    const { items, updateQuantity, removeFromCart } = useCartStore()
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    // Hydration fix for persistent store
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => {
        // eslint-disable-next-line
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return null // or a loading spinner
    }

    const shippingCost = 6.95 // Default shipping cost for now

    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
                <h1 className="text-3xl md:text-4xl font-bold text-[#2e3b84] mb-4">Your Shopping Cart</h1>
                <p className="text-gray-600 mb-8 max-w-2xl">
                    Oil filters for Volvo Penta, Yanmar, Vetus, Nanni and other marine diesel engines. Use the filters to quickly find the correct filter for your engine and keep your oil system in top condition.
                </p>

                {items.length === 0 ? (
                    <div className="text-center py-12 bg-slate-50 rounded-lg">
                        <h2 className="text-xl text-gray-600 mb-4">Your cart is currently empty.</h2>
                        <Link href="/">
                            <Button className="bg-[#2e3b84] hover:bg-[#232d66]">Return to Shop</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items List */}
                        <div className="flex-1">
                            <div className="hidden md:grid grid-cols-12 gap-4 bg-slate-50 p-4 rounded-t-lg font-medium text-sm text-gray-700">
                                <div className="col-span-6 md:col-span-5">Product</div>
                                <div className="col-span-2 text-center">Price</div>
                                <div className="col-span-2 text-center">Quantity</div>
                                <div className="col-span-2 text-right">Subtotal</div>
                                <div className="col-span-1 text-center"></div>
                            </div>

                            <div className="divide-y divide-slate-100 border border-slate-100 rounded-b-lg">
                                {items.map((item) => (
                                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 items-center bg-white relative">
                                        {/* Product Info */}
                                        <div className="col-span-1 md:col-span-5 flex items-center gap-4">
                                            <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0 bg-slate-50 rounded-md p-1 border border-slate-200">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    fill
                                                    className="object-contain p-1"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <Link href={`/product/${item.slug}`} className="hover:text-[#2e3b84] transition-colors">
                                                    <h3 className="font-medium text-slate-800 line-clamp-2 md:line-clamp-none">{item.title}</h3>
                                                </Link>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-red-500 text-xs md:text-sm mt-1 flex items-center gap-1 hover:underline md:hidden"
                                                >
                                                    <Trash2 size={12} /> Remove
                                                </button>
                                            </div>
                                        </div>

                                        {/* Price */}
                                        <div className="col-span-1 md:col-span-2 text-left md:text-center text-slate-600 font-medium md:before:content-none before:content-['Price:_'] before:text-gray-400 before:mr-2">
                                            €{item.price.toFixed(2)}
                                        </div>

                                        {/* Quantity */}
                                        <div className="col-span-1 md:col-span-2 flex items-center justify-start md:justify-center">
                                            <div className="flex items-center border border-slate-200 rounded-md">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2 hover:bg-slate-50 text-slate-600 transition-colors"
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <Minus size={14} />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2 hover:bg-slate-50 text-slate-600 transition-colors"
                                                >
                                                    <Plus size={14} />
                                                </button>
                                            </div>
                                        </div>

                                        {/* Subtotal */}
                                        <div className="col-span-1 md:col-span-2 text-left md:text-right font-bold text-slate-800 md:before:content-none before:content-['Subtotal:_'] before:text-gray-400 before:mr-2">
                                            €{(item.price * item.quantity).toFixed(2)}
                                        </div>

                                        {/* Actions */}
                                        <div className="hidden md:flex col-span-1 items-center justify-center">
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors"
                                                title="Remove item"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8">
                                <p className="text-sm text-[#2e3b84] font-medium cursor-pointer hover:underline">
                                    Have a coupon? Click to apply
                                </p>
                            </div>
                        </div>

                        {/* Cart Totals */}
                        <div className="w-full lg:w-[380px] shrink-0">
                            <div className="bg-slate-50 rounded-lg p-6 sticky top-4">
                                <h2 className="text-xl font-bold text-slate-800 mb-6">Cart Totals</h2>

                                <div className="flex justify-between items-center py-3 border-b border-slate-200">
                                    <span className="font-medium text-slate-600">Subtotal</span>
                                    <span className="font-medium text-slate-800">€{subtotal.toFixed(2)}</span>
                                </div>

                                <div className="py-4 border-b border-slate-200 space-y-4">
                                    <span className="font-medium text-slate-600 block mb-2">Shipping</span>

                                    <label className="flex items-start gap-3 cursor-pointer group">
                                        <div className="mt-1">
                                            <input type="radio" name="shipping" className="accent-[#2e3b84]" defaultChecked />
                                        </div>
                                        <div className="text-sm">
                                            <span className="text-slate-700 font-medium">DHL Standard (Inc. 21% VAT): €{shippingCost}</span>
                                        </div>
                                    </label>

                                    <label className="flex items-start gap-3 cursor-pointer group">
                                        <div className="mt-1">
                                            <input type="radio" name="shipping" className="accent-[#2e3b84]" />
                                        </div>
                                        <div className="text-sm">
                                            <span className="text-slate-700 font-medium">Local pickup</span>
                                        </div>
                                    </label>

                                    <label className="flex items-start gap-3 cursor-pointer group">
                                        <div className="mt-1">
                                            <input type="radio" name="shipping" className="accent-[#2e3b84]" />
                                        </div>
                                        <div className="text-sm">
                                            <span className="text-slate-700 font-medium">Post NL (Inc. 21% VAT): €6.95</span>
                                        </div>
                                    </label>

                                    <p className="text-xs text-slate-400 mt-2">
                                        Shipping options will be updated during checkout.
                                    </p>
                                </div>

                                <div className="flex justify-between items-center py-4 mb-6">
                                    <span className="font-bold text-slate-800">Total</span>
                                    <span className="font-bold text-slate-800 text-xl">€{(subtotal + shippingCost).toFixed(2)}</span>
                                </div>

                                <Link href="/checkout">
                                    <Button className="w-full bg-[#2e3b84] hover:bg-[#232d66] py-6 text-base font-medium">
                                        Proceed to checkout
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <NormalFooter />
        </>
    )
}
