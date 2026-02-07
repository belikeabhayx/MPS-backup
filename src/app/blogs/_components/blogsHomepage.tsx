'use client'
import React, { useState } from 'react'
import BlogCard from './BlogCard'
import { Button } from "@/components/ui/button"
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { fetchBlogs } from '@/lib/api'
import { Skeleton } from "@/components/ui/skeleton"
import BlogPagination from './blogPagination'

const BlogsHomepage = () => {
    const [page, setPage] = useState(1);

    const { data, isLoading, isError } = useQuery({
        queryKey: ['blogs', page],
        queryFn: () => fetchBlogs(page, 9),
        placeholderData: keepPreviousData,
    });

    const totalPages = data?.totalPages || 1;

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setPage(newPage);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="w-full bg-white px-4 py-16 mb-64">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-5xl font-serif text-[#263586]">Blogs</h2>
                    <p className="text-[#00000099] max-w-3xl mx-auto text-sm md:text-lg">
                        Oil filters for Volvo Penta, Yanmar, Vetus, Nanni and other marine diesel engines. Use the filters to
                        quickly find the correct filter for your engine and keep your oil system in top condition.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 lg:gap-y-28 mb-16">
                    {isLoading && !data ? (
                        // Skeleton loading state
                        Array(6).fill(null).map((_, i) => (
                            <div key={i} className="flex flex-col gap-4">
                                <Skeleton className="h-[200px] w-full rounded-sm" />
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        ))
                    ) : isError ? (
                        <div className="col-span-full text-center text-red-500 py-20">
                            Failed to load blogs. Please try again later.
                        </div>
                    ) : (
                        data?.posts.map((post) => (
                            <BlogCard key={post.id} post={post} />
                        ))
                    )}
                </div>

                {/* Pagination */}
                <div className="mt-40">
                    <BlogPagination
                        currentPage={page}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>
            </div>
        </div>
    )
}

export default BlogsHomepage