'use client';

import { useState, useTransition } from "react";
import { ChevronDown } from "lucide-react";
import { setLanguage } from "@/app/actions/language";
import { useRouter } from "next/navigation";
import { translateCategoryHref, translateProductHref, translateAboutUsHref, translateContactUsHref, translateCartHref, translateCheckoutHref, translateMyAccountHref, translateSignUpHref, translateBlogsHref, translateLegalPageHref } from "@/lib/i18n-utils";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const LANGUAGES = [
    { code: 'en', label: 'English', short: 'En' },
    { code: 'nl', label: 'Dutch', short: 'Nl' },
    { code: 'de', label: 'German', short: 'De' },
    { code: 'es', label: 'Spanish', short: 'Es' },
];

function FlagIcon({ code }: { code: string }) {
    if (code === 'en') {
        return (
            <div className="relative w-5 h-3.5 bg-blue-900 overflow-hidden border border-gray-200 shrink-0">
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-[2px] bg-red-600 rotate-12 absolute scale-150"></div>
                    <div className="w-full h-[2px] bg-red-600 -rotate-12 absolute scale-150"></div>
                    <div className="w-full h-1 bg-white absolute"></div>
                    <div className="h-full w-1 bg-white absolute"></div>
                    <div className="w-full h-[6px] bg-red-600 absolute"></div>
                    <div className="h-full w-[6px] bg-red-600 absolute"></div>
                </div>
            </div>
        );
    }
    if (code === 'nl') {
        return (
            <div className="relative w-5 h-3.5 overflow-hidden border border-gray-200 shrink-0 flex flex-col">
                <div className="h-1/3 w-full bg-[#AE1C28]"></div>
                <div className="h-1/3 w-full bg-white"></div>
                <div className="h-1/3 w-full bg-[#21468B]"></div>
            </div>
        );
    }
    if (code === 'de') {
        return (
            <div className="relative w-5 h-3.5 overflow-hidden border border-gray-200 shrink-0 flex flex-col">
                <div className="h-1/3 w-full bg-black"></div>
                <div className="h-1/3 w-full bg-[#DD0000]"></div>
                <div className="h-1/3 w-full bg-[#FFCE00]"></div>
            </div>
        );
    }
    if (code === 'es') {
        return (
            <div className="relative w-5 h-3.5 overflow-hidden border border-gray-200 shrink-0 flex flex-col">
                <div className="h-1/4 w-full bg-[#AA151B]"></div>
                <div className="h-2/4 w-full bg-[#F1BF00]"></div>
                <div className="h-1/4 w-full bg-[#AA151B]"></div>
            </div>
        );
    }
    return null;
}


export default function LanguageSwitcher({ currentLang }: { currentLang: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isPending, startTransition] = useTransition();

    const activeLang = LANGUAGES.find(l => l.code === currentLang) || LANGUAGES[0];

    const handleLanguageChange = (lang: string) => {
        setIsOpen(false);
        startTransition(async () => {
            await setLanguage(lang);

            // Check if current path is a category or product path to translate it
            const currentPath = window.location.pathname;
            const search = window.location.search;

            const isCategory = currentPath.startsWith('/product-category') ||
                currentPath.startsWith('/en/product-category') ||
                currentPath.startsWith('/nl/product-categorie') ||
                currentPath.startsWith('/de/produkt-kategorie') ||
                currentPath.startsWith('/es/categoria-producto');

            const isProduct = currentPath.startsWith('/product') ||
                currentPath.startsWith('/en/product') ||
                currentPath.startsWith('/nl/product') ||
                currentPath.startsWith('/de/produkt') ||
                currentPath.startsWith('/es/producto');

            const isAboutUs = ['/about-us', '/de/ueber-uns', '/nl/over-ons', '/es/sobre-nosotros']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            const isContactUs = ['/contact-us', '/de/kontaktieren-sie-uns', '/nl/neem-contact-met-ons-op', '/es/contacta-con-nosotros']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            const isCart = ['/cart', '/de/wagen', '/nl/winkelwagen', '/es/carrito']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            const isCheckout = ['/checkout', '/de/zur-kasse', '/nl/kassa', '/es/pago']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            const isMyAccount = ['/my-account', '/de/mein-konto', '/nl/mijn-account', '/es/mi-cuenta']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            const isSignUp = ['/sign-up', '/signup', '/de/registrieren', '/nl/aanmelden', '/es/registrarse']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            // Blog base paths (listing pages only — exact match)
            const blogBases: Record<string, string> = {
                en: '/blogs',
                nl: '/nl/blogs',
                de: '/de/blog',
                es: '/es/blogs',
            };
            const blogBasePaths = Object.values(blogBases);

            // Is this a blog listing page (exact match) or a blog post page (has slug after base)?
            const matchedBlogBase = blogBasePaths.find(base => currentPath === base || currentPath.startsWith(base + '/'));
            const isBlogs = !!matchedBlogBase;
            const isBlogPost = isBlogs && matchedBlogBase !== undefined && currentPath !== matchedBlogBase;

            const isLegal = ['/legal-page', '/de/rechtliches', '/nl/juridisch', '/es/legal']
                .some(slug => currentPath === slug || currentPath.startsWith(slug + '/'));

            if (isAboutUs) {
                window.location.href = `${translateAboutUsHref(currentPath, lang)}${search}`;
            } else if (isContactUs) {
                window.location.href = `${translateContactUsHref(currentPath, lang)}${search}`;
            } else if (isCart) {
                window.location.href = `${translateCartHref(currentPath, lang)}${search}`;
            } else if (isCheckout) {
                window.location.href = `${translateCheckoutHref(currentPath, lang)}${search}`;
            } else if (isMyAccount) {
                window.location.href = `${translateMyAccountHref(currentPath, lang)}${search}`;
            } else if (isSignUp) {
                window.location.href = `${translateSignUpHref(currentPath, lang)}${search}`;
            } else if (isBlogs && isBlogPost) {
                // Extract the blog post slug from the current path
                const blogSlug = currentPath.substring(matchedBlogBase!.length).replace(/^\//, '');

                // Detect current language from path
                const fromLang = Object.entries(blogBases).find(([, base]) =>
                    currentPath === base || currentPath.startsWith(base + '/')
                )?.[0] ?? 'en';

                let translatedSlug = blogSlug;
                if (blogSlug) {
                    try {
                        const res = await fetch(`/api/translated-blog-slug?slug=${encodeURIComponent(blogSlug)}&lang=${lang}&fromLang=${fromLang}`);
                        if (res.ok) {
                            const data = await res.json();
                            if (data.slug) translatedSlug = data.slug;
                        }
                    } catch {
                        // fallback to original slug
                    }
                }

                const newBase = blogBases[lang] ?? blogBases['en'];
                window.location.href = `${newBase}/${translatedSlug}${search}`;
            } else if (isBlogs) {
                window.location.href = `${translateBlogsHref(currentPath, lang)}${search}`;
            } else if (isLegal) {
                window.location.href = `${translateLegalPageHref(currentPath, lang)}${search}`;
            } else if (isCategory) {
                const newHref = translateCategoryHref(currentPath, lang);
                window.location.href = `${newHref}${search}`;
            } else if (isProduct) {
                // Extract the current product slug and detect current language from path prefix
                const productPrefixMap: Record<string, string> = {
                    '/en/product': 'en',
                    '/nl/product': 'nl',
                    '/de/produkt': 'de',
                    '/es/producto': 'es',
                    '/product': 'en',
                };
                const allProductPrefixes = Object.keys(productPrefixMap).sort((a, b) => b.length - a.length);

                let currentSlug = '';
                let fromLang = 'en';
                for (const prefix of allProductPrefixes) {
                    if (currentPath.startsWith(prefix)) {
                        currentSlug = currentPath.substring(prefix.length).replace(/^\//, '');
                        fromLang = productPrefixMap[prefix];
                        break;
                    }
                }

                // Fetch the WPML-translated slug from the API, passing the current language
                // so the API can find non-English slugs (e.g. Dutch oliefilter-... → German oelfilter-...)
                let translatedSlug = currentSlug;
                if (currentSlug) {
                    try {
                        const res = await fetch(`/api/translated-product-slug?slug=${encodeURIComponent(currentSlug)}&lang=${lang}&fromLang=${fromLang}`);
                        if (res.ok) {
                            const data = await res.json();
                            if (data.slug) translatedSlug = data.slug;
                        }
                    } catch {
                        // fallback to original slug
                    }
                }

                const newPrefix = {
                    en: '/en/product',
                    nl: '/nl/product',
                    de: '/de/produkt',
                    es: '/es/producto',
                }[lang] ?? '/en/product';

                window.location.href = `${newPrefix}/${translatedSlug}${search}`;
            } else {
                const segments = currentPath.split('/');
                const hasLocalePrefix = LANGUAGES.some(l => l.code === segments[1]);
                if (hasLocalePrefix) {
                    segments[1] = lang;
                    window.location.href = `${segments.join('/')}${search}`;
                } else {
                    const separator = currentPath === '/' || currentPath === '' ? '' : (currentPath.startsWith('/') ? '' : '/');
                    const cleanPath = currentPath === '/' ? '' : currentPath;
                    window.location.href = `/${lang}${separator}${cleanPath}${search}`;
                }
            }
        });
    };

    return (
        <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
            <DropdownMenuTrigger asChild>
                <button
                    disabled={isPending}
                    className={`relative z-0 md:z-101 flex items-center gap-2 bg-[#F3F5FC] px-3 py-1.5 rounded text-sm text-[#0F0F0F] font-medium transition-opacity outline-none ${isPending ? 'opacity-50' : 'opacity-100 hover:bg-[#E5E9F5]'}`}
                >
                    <FlagIcon code={activeLang.code} />
                    <span>{activeLang.short}</span>
                    <ChevronDown className={`w-3.5 h-3.5 mt-px transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-32 z-100 mt-2">
                {LANGUAGES.map((lang) => (
                    <DropdownMenuItem
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="flex items-center gap-3 cursor-pointer py-2"
                    >
                        <FlagIcon code={lang.code} />
                        {lang.label}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
