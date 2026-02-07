'use client'
import React from 'react'
import BlogCard from './BlogCard'
import { Button } from "@/components/ui/button"

const BlogsHomepage = () => {
    const blogPosts = Array(9).fill(null).map((_, i) => ({
        id: i + 1,
        title: "Thermal batter: What is it and how does it work?",
        description: "Oil filters for Volvo Penta, Yanmar, Vetus, Nanni and other marine diesel engines. Use the filters to quickly find the correct filter for your engine and keep your oil system in top condition.",
        image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
        date: "23rd Jan,2026",
        author: {
            name: "Jacob",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&faces=1"
        }
    }));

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
                    {blogPosts.map((post) => (
                        <BlogCard key={post.id} post={post} />
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 mt-40">
                    <Button
                        variant="default"
                        className="w-10 h-10 p-0 bg-[#2e3b84] hover:bg-[#2e3b84]/90 text-white rounded-md"
                    >
                        1
                    </Button>
                    <Button
                        variant="ghost"
                        className="w-10 h-10 p-0 text-gray-600 hover:text-[#2e3b84]"
                    >
                        2
                    </Button>
                    <Button
                        variant="outline"
                        className="px-4 h-10 text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-[#2e3b84] flex items-center gap-1"
                    >
                        Next
                        <span className="text-xs">›</span>
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default BlogsHomepage