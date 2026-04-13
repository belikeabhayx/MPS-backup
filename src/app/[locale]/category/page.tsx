import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { SanitizedHTML } from '@/components/common/SanitizedHTML';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { fetchCategories } from '@/lib/api/categories';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import Navbar from '@/components/navbar/navbar';
import NavMenu from '@/components/navbar/client-nav-menu';
import UpperStrip from '@/components/navbar/upperStrip';
import Footer from '@/components/footer/homeFooter';
import SortDropdown from '@/components/listing/SortDropdown';
import Pagination from '@/components/listing/Pagination';
import Review from '@/components/listing/Review';

// Force dynamic rendering for category listing
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CategoryPage(
    props: {
        params: Promise<{ locale: string }>;
        searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
    }
) {
    const params = await props.params;
    const locale = params.locale;
    const searchParams = await props.searchParams;
    const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1;
    const orderby = typeof searchParams.orderby === 'string' ? searchParams.orderby : 'default';
    const order = typeof searchParams.order === 'string' ? searchParams.order : 'asc';

    const [dict, menuItems, initialCategories] = await Promise.all([
        getDictionary(locale),
        getDynamicNavMenu(locale),
        fetchCategories(locale)
    ]);

    // Filter out categories like 'Uncategorized' if needed and ensure they have some count to show
    let categories = initialCategories.filter(c => c.slug !== 'uncategorized');

    // Sorting logic
    if (orderby === 'price' || orderby === 'name') {
        categories.sort((a, b) => {
            if (order === 'desc') return b.name.localeCompare(a.name);
            return a.name.localeCompare(b.name);
        });
    } else if (orderby === 'date') {
        categories.sort((a, b) => b.id - a.id);
    } else {
        categories.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Pagination
    const itemsPerPage = 10;
    const totalPages = Math.ceil(categories.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const currentCategories = categories.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className="flex flex-col min-h-screen bg-white">
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={locale} />
            </div>

            <main className="grow bg-white">
                <div className="container mx-auto px-4 max-w-7xl py-8 md:py-12">
                    <h1 className="text-3xl md:text-5xl font-serif text-[#1e2548] mb-4">
                        {dict?.categoryPage?.title || dict?.home?.popular || "Categories"}
                    </h1>

                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                        <p className="text-slate-500 max-w-2xl font-satoshi text-base">
                            {dict?.categoryPage?.description}
                        </p>
                        <div className="shrink-0">
                            <SortDropdown dict={dict} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-8 lg:gap-5 mb-12">
                        {currentCategories.map((category, index) => {
                            const categoryPaths: Record<string, string> = {
                                en: 'product-category',
                                nl: 'product-categorie',
                                de: 'produkt-kategorie',
                                es: 'categoria-producto'
                            };
                            const categoryPathSegment = categoryPaths[locale] || 'product-category';
                            return (
                                <Link href={`/${locale}/${categoryPathSegment}/${category.slug}`} key={category.id} className="group block h-full">
                                    <Card className="h-[232px] md:h-[337px] w-full border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden flex flex-col justify-between group">
                                        <div className="pt-8 md:pt-6 px-4 md:px-6 pb-2 relative z-10">
                                            <SanitizedHTML 
                                                tag="h3"
                                                className="text-[19.55px] md:text-2xl font-serif text-slate-900 mb-2 md:mb-3 group-hover:text-[#2e3b84] transition-colors line-clamp-2"
                                                content={category.name}
                                            />
                                            <div 
                                                className="text-slate-500 text-[9.64px] md:text-sm mb-3 md:mb-4 font-satoshi line-clamp-2 md:line-clamp-3"
                                            >
                                                {category.description ? category.description.replace(/<[^>]*>?/gm, ' ').trim() : (dict?.productListing?.itemsAvailable?.replace('{count}', category.count.toString()) || `${category.count} items available in this category.`)}
                                            </div>
                                            <div className="inline-flex items-center text-[#3b4b8c] font-medium text-[10px] md:text-sm group-hover:underline group-hover:gap-2 transition-all">
                                                {dict?.common?.shopNow || "Shop Now"} <ArrowRight className="ml-1 w-3 h-3 md:w-4 md:h-4" />
                                            </div>
                                        </div>

                                        <div className="mt-auto relative h-32 md:h-40 w-full flex justify-center items-end p-4">
                                            <div className="w-full h-full relative flex justify-center items-end">
                                                {index === 0 ? (
                                                    <Image
                                                        src={category.image?.src || "/category/engine.png"}
                                                        alt={category.image?.alt || category.name}
                                                        width={320}
                                                        height={200}
                                                        className="absolute bottom-[-120px] right-[-96px] md:bottom-[-90px] md:right-[-140px] max-w-none w-[208px] md:w-[320px] h-[300px] object-contain"
                                                    />
                                                ) : (
                                                    <Image
                                                        src={category.image?.src || "/category/oil.png"}
                                                        alt={category.image?.alt || category.name}
                                                        width={240}
                                                        height={200}
                                                        className="absolute bottom-[-48px] object-contain"
                                                    />
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            );
                        })}
                    </div>

                    {totalPages > 1 && (
                        <Pagination totalPages={totalPages} />
                    )}
                </div>

                <div className="mt-12 py-8">
                    <Review />
                </div>

                {/* Decorative padding for CTA overlap */}
                <div className="h-[180px] md:h-[240px] w-full bg-white relative">
                    {/* The CTA is overlaid here by the Footer component */}
                </div>
            </main>

            <Footer ctaBackground="#FFFFFF" />
        </div>
    );
}
