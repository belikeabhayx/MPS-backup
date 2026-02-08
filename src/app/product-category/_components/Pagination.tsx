"use client"

import { Suspense } from 'react'
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useRouter, useSearchParams } from 'next/navigation'

interface PaginationProps {
    totalPages?: number;
    // We don't need onPageChange prop anymore as we control via URL
}

const PaginationContent = ({ totalPages = 1 }: PaginationProps) => {
    const router = useRouter()
    const searchParams = useSearchParams()

    // Get current page from URL, default to 1
    const currentPage = parseInt(searchParams.get('page') || '1');

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            const params = new URLSearchParams(searchParams.toString())
            params.set('page', page.toString())
            router.push(`?${params.toString()}`, { scroll: true })
        }
    };

    if (totalPages <= 1) {
        return null;
    }

    const renderPageNumbers = () => {
        const pages = [];
        let startPage = Math.max(1, currentPage - 1);
        let endPage = Math.min(totalPages, currentPage + 1);

        if (currentPage === 1) endPage = Math.min(totalPages, 3);
        if (currentPage === totalPages) startPage = Math.max(1, totalPages - 2);

        // Adjust for boundaries
        if (startPage < 1) startPage = 1;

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

const Pagination = (props: PaginationProps) => {
    return (
        <Suspense fallback={null}>
            <PaginationContent {...props} />
        </Suspense>
    )
}

export default Pagination
