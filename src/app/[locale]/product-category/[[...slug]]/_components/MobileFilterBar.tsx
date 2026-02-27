"use client"

import { useState } from 'react'
import { SlidersHorizontal, ArrowUpDown, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import FilterSidebar from './FilterSidebar'
import type { Category, Brand, AttributeTerm } from '@/lib/api/types'

interface MobileFilterBarProps {
    categories?: Category[];
    brands?: Brand[];
    subcategories?: Category[];
    conditions?: AttributeTerm[];
    models?: AttributeTerm[];
    oemTypes?: AttributeTerm[];
    priceRange?: { minPrice: number; maxPrice: number };
}

const MobileFilterBar = ({ categories = [], brands = [], subcategories = [], conditions = [], models = [], oemTypes = [], priceRange }: MobileFilterBarProps) => {
    const [activeTab, setActiveTab] = useState<'filter' | 'sort' | null>(null)

    // Close handler
    const closeSheet = () => setActiveTab(null)

    return (
        <>
            {/* Floating Action Bar */}
            <div className="sticky bottom-6 z-40 md:hidden w-full flex justify-center pointer-events-none">
                <div className="flex items-center bg-[#FF9900] text-white rounded-full p-1 shadow-lg cursor-pointer pointer-events-auto">
                    <button
                        onClick={() => setActiveTab('filter')}
                        className="flex items-center gap-2 px-6 py-3 border-r border-orange-400 font-medium"
                    >
                        <SlidersHorizontal size={18} />
                        <span>Filter</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('sort')}
                        className="flex items-center gap-2 px-6 py-3 font-medium"
                    >
                        <ArrowUpDown size={18} />
                        <span>Sort</span>
                    </button>
                </div>
            </div>

            {/* Backdrop / Overlay */}
            <AnimatePresence>
                {activeTab && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.5 }}
                        exit={{ opacity: 0 }}
                        onClick={closeSheet}
                        className="fixed inset-0 bg-black z-50 md:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Bottom Sheet Drawer */}
            <AnimatePresence>
                {activeTab && (
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-2xl shadow-xl max-h-[85vh] overflow-y-auto md:hidden"
                    >
                        {/* Drawer Header */}
                        <div className="sticky top-0 bg-white z-10 p-4 border-b flex justify-between items-center">
                            <h2 className="text-lg font-serif font-bold text-slate-900">
                                {activeTab === 'filter' ? 'Filter Options' : 'Sort Products'}
                            </h2>
                            <button onClick={closeSheet} className="p-2 text-slate-500 hover:text-slate-800">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Drawer Content */}
                        <div className="p-6 pb-24">
                            {activeTab === 'filter' ? (
                                // Reuse existing sidebar component
                                <div className="filter-sidebar-wrapper">
                                    <FilterSidebar
                                        categories={categories}
                                        brands={brands}
                                        subcategories={subcategories}
                                        conditions={conditions}
                                        models={models}
                                        oemTypes={oemTypes}
                                        priceRange={priceRange}
                                    />
                                </div>
                            ) : (
                                // Sort Options
                                <div className="space-y-4">
                                    <div className="flex flex-col gap-2">
                                        <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 font-satoshi text-slate-700 font-medium">
                                            Price: Low to High
                                        </button>
                                        <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 font-satoshi text-slate-700 font-medium">
                                            Price: High to Low
                                        </button>
                                        <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 font-satoshi text-slate-700 font-medium">
                                            Newest Arrivals
                                        </button>
                                        <button className="w-full text-left p-3 rounded-lg hover:bg-slate-50 font-satoshi text-slate-700 font-medium">
                                            Best Sellers
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default MobileFilterBar
