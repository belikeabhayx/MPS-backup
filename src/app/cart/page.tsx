"use client"

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Minus, Plus, Truck, Home } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { useCartStore } from '@/store/useCartStore'
import NormalFooter from '@/components/footer/footer'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";

export default function CartPage() {
    const { items, updateQuantity, removeFromCart } = useCartStore()
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
    const productCount = items.reduce((acc, item) => acc + item.quantity, 0)

    // Hydration fix for persistent store
    const [isMounted, setIsMounted] = useState(false)
    useEffect(() => {
        setIsMounted(true)
    }, [])

    if (!isMounted) {
        return null
    }

    const shippingCost = 6.95
    const vat = subtotal * 0.21 // Dummy VAT calculation based on 21%
    const totalIncBtw = subtotal + vat + shippingCost

    const handleClearCart = () => {
        items.forEach(item => removeFromCart(item.id))
    }

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>

            <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12 flex-1">
                {items.length === 0 ? (
                    <div className="text-center py-16 bg-slate-50 rounded-2xl max-w-2xl mx-auto border border-slate-100 mt-12">
                        <h2 className="text-2xl font-serif text-[#2e3b84] mb-4">Your Shopping Cart</h2>
                        <p className="text-slate-600 mb-8 px-4">Your cart is currently empty. Start finding the correct filter for your engine!</p>
                        <Link href="/">
                            <Button className="bg-[#2e3b84] hover:bg-[#232d66] px-8 py-6 rounded-lg text-base">Return to Shop</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                        {/* Left Column: Cart Items & Coupon */}
                        <div className="flex-1">
                            {/* Header Section */}
                            <div className="flex justify-between items-end mb-6">
                                <h1 className="text-4xl md:text-5xl font-serif text-[#313f8c] flex items-baseline gap-3 tracking-tight">
                                    Cart <span className="text-base md:text-[17px] font-sans text-slate-800 font-medium">({productCount} products)</span>
                                </h1>
                                <button
                                    onClick={handleClearCart}
                                    className="text-red-500 text-sm flex items-center gap-1 hover:underline font-medium mb-1.5"
                                >
                                    <Trash2 size={16} /> Clear cart
                                </button>
                            </div>

                            {/* Table Header */}
                            <div className="hidden md:grid grid-cols-12 gap-4 bg-[#f8f9fa] px-6 py-[18px] rounded-t-xl text-sm font-medium text-slate-800 border focus:outline-none border-b-0 border-slate-100">
                                <div className="col-span-6">Product</div>
                                <div className="col-span-2 text-left pl-4">Price</div>
                                <div className="col-span-2 text-center ml-2">Quantity</div>
                                <div className="col-span-2 text-right">Subtotal</div>
                            </div>

                            {/* Cart Items */}
                            <div className="border border-slate-100 rounded-b-xl overflow-hidden mb-12">
                                {items.map((item) => (
                                    <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-6 items-center bg-white border-b border-slate-100 last:border-b-0 relative">
                                        {/* Product */}
                                        <div className="col-span-1 md:col-span-6 flex gap-5 pr-0 md:pr-4">
                                            <div className="w-[84px] h-[84px] shrink-0 bg-[#f8f9fa] rounded-lg p-2 border border-slate-100 flex items-center justify-center relative">
                                                <Image src={item.image} alt={item.title} fill className="object-contain p-2" />
                                            </div>
                                            <div className="flex flex-col justify-center">
                                                <Link href={`/product/${item.slug}`} className="hover:text-[#313f8c] transition-colors">
                                                    <h3 className="font-serif text-[19px] text-slate-900 leading-tight">{item.title}</h3>
                                                </Link>
                                                <p className="text-[13px] text-slate-500 mt-1">Delivers in 7 days</p>
                                            </div>
                                        </div>

                                        {/* Mobile Labels Only */}
                                        <div className="grid grid-cols-3 gap-2 md:hidden text-xs text-slate-400 font-medium uppercase mb-2">
                                            <div className="text-left">Price</div>
                                            <div className="text-center">Quantity</div>
                                            <div className="text-right">Subtotal</div>
                                        </div>

                                        {/* Price */}
                                        <div className="col-span-1 md:col-span-2 text-left md:text-left pl-0 md:pl-4 text-slate-800 text-[15px] font-medium">
                                            €{item.price.toFixed(2)}
                                        </div>

                                        {/* Quantity */}
                                        <div className="col-span-1 md:col-span-2 flex items-center justify-start md:justify-center gap-[14px] ml-0 md:ml-2">
                                            <div className="flex items-center border border-slate-200 rounded-lg shrink-0">
                                                <button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors">
                                                    <Minus size={15} />
                                                </button>
                                                <span className="w-8 text-center text-[15px] font-medium text-slate-800">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2.5 hover:bg-slate-50 text-slate-600 transition-colors">
                                                    <Plus size={15} />
                                                </button>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id)} className="text-[#aeb5c2] hover:text-red-500 transition-colors md:block hidden shrink-0 mt-[1px]">
                                                <Trash2 size={20} strokeWidth={1.5} />
                                            </button>
                                        </div>

                                        {/* Subtotal */}
                                        <div className="col-span-1 md:col-span-2 text-left md:text-right text-slate-800 text-[15px] font-medium">
                                            €{(item.price * item.quantity).toFixed(2)}
                                        </div>

                                        {/* Mobile Trash Icon */}
                                        <button onClick={() => removeFromCart(item.id)} className="absolute top-6 right-6 text-[#aeb5c2] hover:text-red-500 transition-colors md:hidden">
                                            <Trash2 size={20} strokeWidth={1.5} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            {/* Continue Shopping Divider */}
                            <div className="flex flex-col items-center mb-12 mt-4">
                                <div className="flex items-center w-[280px] mb-8">
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                    <span className="text-[11px] text-slate-400 px-4 font-semibold uppercase tracking-wider">OR</span>
                                    <div className="h-px bg-slate-200 flex-1"></div>
                                </div>
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <span className="text-slate-800 font-medium text-[15px]">Want to order more?</span>
                                    <Link href="/">
                                        <Button className="bg-[#313f8c] hover:bg-[#232d66] rounded-md px-6 py-[22px] text-[15px] font-medium shadow-none">
                                            Continue Shopping
                                        </Button>
                                    </Link>
                                </div>
                            </div>

                            {/* Coupon Code Input */}
                            <div className="border border-slate-200 rounded-xl p-[7px] flex flex-col md:flex-row items-center gap-4 shadow-sm w-full">
                                <span className="text-slate-800 font-medium pl-5 shrink-0 text-[15px] w-full md:w-auto mt-2 md:mt-0">Coupon Code</span>
                                <input
                                    type="text"
                                    placeholder="Enter code"
                                    className="flex-1 bg-transparent outline-none px-4 text-[15px] w-full py-2 placeholder:text-slate-400"
                                />
                                <Button className="w-full md:w-auto bg-[#313f8c] hover:bg-[#232d66] rounded-[24px] px-[28px] py-[22px] text-[15px] font-medium shadow-none">
                                    Apply Coupon
                                </Button>
                            </div>
                        </div>

                        {/* Right Column: Savings & Totals */}
                        <div className="w-full lg:w-[380px] xl:w-[410px] shrink-0 mt-2 lg:mt-0">
                            {/* Free Shipping Banner */}
                            <div className="mb-[26px]">
                                <div className="flex items-center justify-end gap-[7px] mb-[10px]">
                                    <Truck size={19} className="text-[#46a75f]" />
                                    <span className="text-slate-700 text-[15px]">Besteed nog <span className="font-bold text-slate-800">30.40</span> voor <span className="text-[#46a75f] font-bold">gratis verzending</span></span>
                                </div>
                                <div className="w-full bg-[#eef8f3] rounded-full h-[10px] overflow-hidden">
                                    <div className="bg-[#46a75f] h-[10px] rounded-full" style={{ width: '65%' }}></div>
                                </div>
                            </div>

                            {/* Cart Totals Box */}
                            <div className="bg-[#f8f9fa] rounded-xl px-7 py-5 sticky top-4 border border-slate-100">
                                <h2 className="text-[26px] font-serif text-slate-900 mb-6">Cart Totals</h2>

                                <div className="flex justify-between items-center py-[14px] border-b border-slate-200">
                                    <span className="text-slate-800 font-medium text-[15px]">Subtotal</span>
                                    <span className="text-slate-600 text-[15px]">€{subtotal.toFixed(2)}</span>
                                </div>

                                <div className="py-6 border-b border-slate-200">
                                    <span className="text-slate-800 font-medium block mb-4 text-[15px]">Shipping</span>

                                    <div className="space-y-[18px]">
                                        <label className="flex items-center gap-[14px] cursor-pointer group">
                                            <input type="radio" name="shipping" className="w-[18px] h-[18px] accent-[#313f8c]" value="dhl" />
                                            <div className="flex items-center gap-2">
                                                <span className="font-bold italic text-red-600 bg-[#ffcc00] px-1.5 rounded-[3px] text-[11px] leading-[18px] uppercase tracking-tight">DHL</span>
                                                <span className="text-[13.5px] text-slate-800">DHL Standard (Inc. 21% VAT): €6.95</span>
                                            </div>
                                        </label>

                                        <label className="flex items-center gap-[14px] cursor-pointer group">
                                            <input type="radio" name="shipping" className="w-[18px] h-[18px] accent-[#313f8c]" value="local" />
                                            <div className="flex items-center gap-2 ml-1">
                                                <Home size={16} className="text-[#ec6608]" />
                                                <span className="text-[13.5px] text-slate-800">Local pickup</span>
                                            </div>
                                        </label>

                                        <label className="flex items-center gap-[14px] cursor-pointer group">
                                            <input type="radio" name="shipping" className="w-[18px] h-[18px] accent-[#313f8c]" value="postnl" defaultChecked />
                                            <div className="flex items-center gap-[6px]">
                                                <div className="font-bold text-white bg-[#ec6608] px-[4px] py-[2px] rounded-[3px] text-[9px] uppercase flex items-center leading-none tracking-tight">
                                                    post<span className="text-[#0d2157] bg-white px-[2px] ml-[2px] rounded-[1px] font-black tracking-tighter">nl</span>
                                                </div>
                                                <span className="text-[13.5px] text-slate-800 font-medium ml-1">Post NL (Inc. 21% VAT): €6.95</span>
                                            </div>
                                        </label>
                                    </div>

                                    <p className="text-[11px] text-slate-400 mt-[18px] font-medium">
                                        Shipping options will be updated during checkout.
                                    </p>
                                </div>

                                <div className="pt-5 pb-4 space-y-3.5 border-b border-slate-200">
                                    <div className="flex justify-between items-center whitespace-nowrap">
                                        <span className="text-slate-800 font-medium text-[15px]">Total (excl btw)</span>
                                        <span className="text-slate-600 text-[15px]">€{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center whitespace-nowrap">
                                        <span className="text-slate-800 font-medium text-[15px]">VAT</span>
                                        <span className="text-slate-600 text-[15px]">€{vat.toFixed(2)}</span>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-6 pb-6">
                                    <span className="text-slate-800 font-medium text-[15px]">Total (inc BTW)</span>
                                    <span className="font-medium text-slate-800 text-[22px]">€{totalIncBtw.toFixed(2)}</span>
                                </div>

                                <Link href="/checkout" className="block w-full">
                                    <Button className="w-full bg-[#313f8c] hover:bg-[#232d66] py-[26px] text-[15px] font-medium rounded-lg shadow-sm transition-all duration-200 group relative overflow-hidden">
                                        Proceed to checkout
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <NormalFooter />
        </div>
    )
}

