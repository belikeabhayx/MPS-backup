"use client"

import React from 'react'
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationProps {
    currentPage?: number;
    totalPages?: number;
    onPageChange?: (page: number) => void;
}

const Pagination = ({ currentPage = 1, totalPages = 1, onPageChange }: PaginationProps) => {
    // If no onPageChange is provided (legacy/mock usage), we essentially disable interaction or keep it static
    const handlePageChange = (page: number) => {
        if (onPageChange && page >= 1 && page <= totalPages) {
            onPageChange(page);
        }
    };

    if (totalPages <= 1 && !onPageChange) {
        // Legacy mock render if needed, or just render nothing if single page?
        // The original code rendered 1, 2, Next. Let's keep it somewhat similar if strictly no props, 
        // but for our new usage we expect functional props.
        // Actually, let's just make it purely functional. 
        // If legacy usage passes nothing, it gets currentPage=1, totalPages=1.
        // We should probably just render nothing or a single disabled button?
        // Let's stick to a simple functional implementation.
    }

    const renderPageNumbers = () => {
        const pages = [];
        // Simple logic: show all if few, or window around current.
        // For now, let's show simple window or just all if small.
        // Given existing mock was simple, let's just show range around current.

        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);

        if (currentPage === 1) endPage = Math.min(totalPages, 3);
        if (currentPage === totalPages) startPage = Math.max(1, totalPages - 2);

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <Button
                    key={i}
                    variant={i === currentPage ? "default" : "ghost"}
                    className={`w-10 h-10 p-0 rounded-md font-medium text-sm ${i === currentPage ? "bg-[#3b4b8c] text-white hover:bg-[#2d3a6e]" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200"}`}
                    onClick={() => handlePageChange(i)}
                >
                    {i}
                </Button>
            );
        }
        return pages;
    };

    return (
        <div className="flex justify-center items-center gap-2 mt-12 mb-96 md:mb-8">
            <Button
                variant="outline"
                className="w-10 h-10 p-0 text-slate-600 rounded-md border-slate-200"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
            >
                <ChevronLeft className="h-4 w-4" />
            </Button>

            {renderPageNumbers()}

            <Button
                variant="ghost"
                className="h-10 px-4 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-md font-medium text-sm border border-slate-200 flex items-center gap-1"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
            >
                Next <ChevronRight className="h-4 w-4" />
            </Button>
        </div>
    )
}

export default Pagination
