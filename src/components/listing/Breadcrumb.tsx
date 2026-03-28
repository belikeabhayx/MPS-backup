'use client';

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import DOMPurify from 'isomorphic-dompurify';
import parse from 'html-react-parser';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

import { translateCategoryHref } from '@/lib/i18n-utils';

interface BreadcrumbProps {
    currentCategory?: { name: string; slug?: string } | null;
    items?: BreadcrumbItem[];
    lang?: string;
}

interface Dictionary {
    breadcrumb?: {
        home?: string;
        productCategory?: string;
    };
}

const Breadcrumb = ({ currentCategory, items, lang: propLang }: BreadcrumbProps) => {
    const params = useParams();
    const lang = propLang || (params?.locale as string) || 'en';

    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.breadcrumb;

    return (
        <div className="py-2 relative z-10">
            <nav aria-label="Breadcrumb">
                <ol className="text-sm text-slate-500 font-satoshi flex items-center flex-wrap">
                    <li>
                        <Link href={lang === 'en' ? '/' : `/${lang}`} className="hover:text-slate-800 transition-colors pointer-events-auto inline-block py-1">
                            {t?.home || "Home"}
                        </Link>
                    </li>
                    {items ? (
                        items.map((item, index) => {
                            const labelRendered = parse(DOMPurify.sanitize(item.label));
                            return (
                                <React.Fragment key={index}>
                                    <li className="mx-2 text-slate-400">/</li>
                                    {item.href ? (
                                        <li>
                                            <Link href={item.href} className="hover:text-slate-800 transition-colors pointer-events-auto inline-block py-1">
                                                {item.label}
                                            </Link>
                                        </li>
                                    ) : (
                                        <li
                                            className="text-slate-800 font-medium max-w-[200px] md:max-w-full truncate"
                                            aria-current="page"
                                        >
                                            {labelRendered}
                                        </li>
                                    )}
                                </React.Fragment>
                            );
                        })
                    ) : (
                        <>
                            <li className="mx-2 text-slate-400">/</li>
                            {currentCategory ? (
                                <>
                                    <li>
                                        <Link href={translateCategoryHref("/product-category", lang)} className="hover:text-slate-800 transition-colors pointer-events-auto inline-block py-1">
                                            {t?.productCategory || "Product Category"}
                                        </Link>
                                    </li>
                                    <li className="mx-2 text-slate-400">/</li>
                                    <li
                                        className="text-slate-800 font-medium max-w-[200px] md:max-w-full truncate"
                                        aria-current="page"
                                    >
                                        {parse(DOMPurify.sanitize(currentCategory.name))}
                                    </li>
                                </>
                            ) : (
                                <li className="text-slate-800 font-medium max-w-[200px] md:max-w-full truncate" aria-current="page">{t?.productCategory || "Product Category"}</li>
                            )}
                        </>
                    )}
                </ol>
            </nav>
        </div>
    )
}

export default Breadcrumb
