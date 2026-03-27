"use client"

import { Suspense } from 'react'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import {
    Pagination as ShadcnPagination,
    PaginationContent as ShadcnPaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination"

interface PaginationProps {
    totalPages?: number;
}

const PaginationContent = ({ totalPages = 1 }: PaginationProps) => {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    // Get current page - check path first, then query param
    const pathMatch = pathname.match(/\/page\/(\d+)$/);
    const currentPage = pathMatch ? parseInt(pathMatch[1]) : (parseInt(searchParams.get('page') || '1'));

    // Helper to generate the correct URL for a page
    const generatePageUrl = (page: number) => {
        const isProductCategory = pathname.includes('/product-category') ||
            pathname.includes('/product-categorie') ||
            pathname.includes('/produkt-kategorie') ||
            pathname.includes('/categoria-producto');

        if (isProductCategory) {
            // For product category, use path-based pagination
            // Remove any existing /page/X segment, preserve query params (filters)
            const basePath = pathname.replace(/\/page\/\d+$/, '').split('?')[0];
            const params = new URLSearchParams(searchParams.toString());
            params.delete('page'); // page is now encoded in the path
            const qs = params.toString();
            return `${basePath}/page/${page}${qs ? `?${qs}` : ''}`;
        } else {
            // For other pages (like blogs), use query params
            const params = new URLSearchParams(searchParams.toString())
            params.set('page', page.toString())
            return `${pathname}?${params.toString()}`;
        }
    };

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            const url = generatePageUrl(page);
            // Use replace: false to add to history, scroll: true to scroll to top
            router.push(url, { scroll: true });
        }
    };

    if (totalPages <= 1) {
        return null;
    }

    // Logic to generate page numbers to display (copied from BlogPagination)
    const generatePaginationItems = () => {
        const pages: (number | string)[] = [];

        if (totalPages <= 7) {
            // If 7 or fewer pages, show all
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Complex logic for > 7 pages
            if (currentPage <= 4) {
                // Near start: 1, 2, 3, 4, 5, ..., total
                for (let i = 1; i <= 5; i++) {
                    pages.push(i);
                }
                pages.push('ellipsis');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 3) {
                // Near end: 1, ..., total-4, total-3, total-2, total-1, total
                pages.push(1);
                pages.push('ellipsis');
                for (let i = totalPages - 4; i <= totalPages; i++) {
                    pages.push(i);
                }
            } else {
                // Middle: 1, ..., current-1, current, current+1, ..., total
                pages.push(1);
                pages.push('ellipsis');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('ellipsis');
                pages.push(totalPages);
            }
        }
        return pages;
    };

    const pages = generatePaginationItems();

    return (
        <div className="mt-12 mb-20 md:mb-8">
            <ShadcnPagination>
                <ShadcnPaginationContent>
                    <PaginationItem>
                        <PaginationPrevious
                            href={generatePageUrl(currentPage - 1)}
                            onClick={(e) => {
                                e.preventDefault();
                                if (currentPage > 1) handlePageChange(currentPage - 1);
                            }}
                            className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                    </PaginationItem>

                    {pages.map((page, index) => {
                        if (page === 'ellipsis') {
                            return (
                                <PaginationItem key={`ellipsis-${index}`}>
                                    <PaginationEllipsis />
                                </PaginationItem>
                            );
                        }

                        return (
                            <PaginationItem key={page}>
                                <PaginationLink
                                    href={generatePageUrl(page as number)}
                                    isActive={currentPage === page}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handlePageChange(page as number);
                                    }}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        );
                    })}

                    <PaginationItem>
                        <PaginationNext
                            href={generatePageUrl(currentPage + 1)}
                            onClick={(e) => {
                                e.preventDefault();
                                if (currentPage < totalPages) handlePageChange(currentPage + 1);
                            }}
                            className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                        />
                    </PaginationItem>
                </ShadcnPaginationContent>
            </ShadcnPagination>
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
