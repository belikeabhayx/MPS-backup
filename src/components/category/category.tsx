import React from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from 'next/link'
import Image from 'next/image'

const PopularCategories = () => {
    return (
        <section className="py-16 bg-white max-w-7xl mx-auto">
            <div className="container mx-auto px-4">
                <div className="mb-10">
                    <h2 className="text-4xl md:text-5xl font-serif text-slate-900 mb-3">Popular Categories</h2>
                    <p className="text-slate-500 text-lg max-w-md font-satoshi">Quick access to the brands and <br /> systems you work with most.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {/* Featured Category Card - Engine Parts */}
                    <Card className="h-[337px] w-full border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden flex flex-col justify-between group">
                        <div className="absolute w-[182px] text-center top-0 left-6 bg-[#3b4b8c] text-white text-[10px] font-bold px-3 py-1.5 rounded-b-md z-10 tracking-wider">
                            FEATURED CATEGORY
                        </div>

                        <div className="pt-14 px-4 pb-2 relative z-10">
                            <h3 className="text-3xl text-slate-900 mb-3 font-serif">Engine Parts</h3>
                            <p className="text-slate-500 text-sm mb-4 font-satoshi">
                                All core components around your marine engine: cooling, exhaust, fuel, gaskets and more.
                            </p>
                            <Link href="#" className="inline-flex items-center text-[#3b4b8c] font-medium text-sm hover:underline group-hover:gap-2 transition-all">
                                Shop Now <ArrowRight className="ml-1 w-4 h-4" />
                            </Link>
                        </div>

                        <div className="mt-auto relative h-48 w-full flex justify-end items-end p-4">
                            {/* Visual placeholder for image until real assets are available */}
                            <div className="w-full h-full relative">
                                <Image
                                    src="/category/engine.png" // Temporary placeholder using available asset
                                    alt="Engine Parts"
                                    width={360}
                                    height={200}
                                    className="absolute bottom-[-90px] right-[-140px] max-w-none"
                                />
                            </div>
                        </div>
                    </Card>

                    {/* Service Parts Cards */}
                    {[1, 2, 3].map((item) => (
                        <Card key={item} className="h-[337px] w-full border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden flex flex-col justify-between group">
                            <div className="pt-14 px-4 pb-2 relative z-10">
                                <h3 className="text-3xl font-serif text-slate-900 mb-3">Service Parts</h3>
                                <p className="text-slate-500 text-sm mb-4 font-satoshi">
                                    Filters, oils, belts, impellers and complete service kits for your servicing.
                                </p>
                                <Link href="#" className="inline-flex items-center text-[#3b4b8c] font-medium text-sm hover:underline group-hover:gap-2 transition-all">
                                    Shop Now <ArrowRight className="ml-1 w-4 h-4" />
                                </Link>
                            </div>

                            <div className="mt-auto relative h-40 w-full flex justify-center items-end p-4">
                                <div className="w-full h-full relative">
                                    <Image
                                        src="/category/oil.png" // Temporary placeholder
                                        alt="Service Parts"
                                        height={100}
                                        width={300}
                                        className="absolute bottom-[-48px]"
                                    />
                                </div>
                            </div>
                        </Card>
                    ))}

                    {/* Browse All Categories Card */}
                    <Card className="h-full border border-[#0000001A] shadow-sm hover:shadow-md transition-shadow duration-300 bg-[#F8FAFC] flex flex-col justify-center items-center text-center p-6">
                        <h3 className="text-3xl font-serif text-slate-900 mb-6 leading-tight">
                            Browse all <br /> categories
                        </h3>
                        <Button className="bg-[#3b4b8c] hover:bg-[#2d3a6e] text-white rounded-md px-6 py-2 h-auto text-sm font-medium">
                            Browse all <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </Card>
                </div>
            </div>
        </section>
    )
}

export default PopularCategories