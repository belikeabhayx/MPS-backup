"use client";

import React, { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/category/ProductCard';
import Pagination from '@/app/category/_components/Pagination';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '@/app/product/_components/contactUs';
import Footer from '@/components/footer/homeFooter';
import { fetchProducts, ProductResult } from '@/lib/api';

function SearchResultsContent() {
    const searchParams = useSearchParams();
    const query = searchParams.get('q') || '';

    const [products, setProducts] = useState<ProductResult[]>([]);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const perPage = 24;

    useEffect(() => {
        // Reset to page 1 when query changes
        setCurrentPage(1);
    }, [query]);

    useEffect(() => {
        const loadProducts = async () => {
            setLoading(true);
            try {
                const data = await fetchProducts(query, currentPage, perPage);
                setProducts(data.products);
                setTotal(data.total);
                setTotalPages(data.totalPages);
            } catch (error) {
                console.error("Error loading products:", error);
                setProducts([]);
                setTotal(0);
                setTotalPages(0);
            } finally {
                setLoading(false);
            }
        };

        if (query) {
            loadProducts();
        } else {
            setProducts([]);
            setTotal(0);
            setTotalPages(0);
            setLoading(false);
        }
    }, [query, currentPage]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const startItem = (currentPage - 1) * perPage + 1;
    const endItem = Math.min(currentPage * perPage, total);


    return (
        <div className="bg-white min-h-screen pb-20 mt-10">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col gap-8">
                    {/* Header Section */}
                    <div className="mb-4">
                        <h1 className="text-2xl md:text-5xl font-serif text-[#3b4b8c] mb-4 font-medium">
                            Search results for: '{query}'
                        </h1>
                        {!loading && total > 0 && (
                            <p className="text-[#00000099] text-sm md:text-lg font-medium leading-relaxed font-satoshi">
                                Items {startItem}-{endItem} of {total}
                            </p>
                        )}
                    </div>

                    {/* Product Grid */}
                    {loading ? (
                        <div className="py-20 text-center text-gray-500 font-satoshi">
                            <p className="text-xl">Loading products...</p>
                        </div>
                    ) : products.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} {...product} />
                                ))}
                            </div>

                            {totalPages > 1 && (
                                <Pagination
                                    currentPage={currentPage}
                                    totalPages={totalPages}
                                    onPageChange={handlePageChange}
                                />
                            )}
                        </>
                    ) : (
                        <div className="py-20 text-center text-gray-500 font-satoshi">
                            <p className="text-xl">No products found matching your search.</p>
                            <p className="mt-2 text-sm">Try checking your spelling or use different keywords.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SearchResultPage() {
    return (
        <>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>

            <Suspense fallback={<div className="container mx-auto px-4 py-20 text-center">Loading search results...</div>}>
                <SearchResultsContent />
            </Suspense>

            <div className='hidden md:block'>
                <ContactUs />
            </div>
            <div className="hidden md:block">
                <NormalFooter />
            </div>
            <div className="block md:hidden">
                <Footer />
            </div>
        </>
    );
}
