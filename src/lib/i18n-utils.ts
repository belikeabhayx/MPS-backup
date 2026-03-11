import categorySlugMap from './category-slug-map.json';

export async function getDictionary(locale: string) {
    try {
        const dict = await import(`@/locales/${locale}.json`);
        return dict.default || dict;
    } catch (error) {
        // Fallback to English if locale file not found
        const dict = await import(`@/locales/en.json`);
        return dict.default || dict;
    }
}

export const productCategoryMapping: Record<string, string> = {
    en: '/product-category',
    nl: '/nl/product-categorie',
    de: '/de/produkt-kategorie',
    es: '/es/categoria-producto',
};

export const productMapping: Record<string, string> = {
    en: '/product',
    nl: '/nl/product',
    de: '/de/produkt',
    es: '/es/producto',
};

export const aboutUsMapping: Record<string, string> = {
    en: '/about-us',
    de: '/de/ueber-uns',
    nl: '/nl/over-ons',
    es: '/es/sobre-nosotros',
};

export function translateAboutUsHref(href: string, lang: string): string {
    const allSlugs = Object.values(aboutUsMapping);
    const isAboutUs = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isAboutUs) return href;
    return aboutUsMapping[lang] ?? aboutUsMapping['en'];
}

export const contactUsMapping: Record<string, string> = {
    en: '/contact-us',
    de: '/de/kontaktieren-sie-uns',
    nl: '/nl/neem-contact-met-ons-op',
    es: '/es/contacta-con-nosotros',
};

export function translateContactUsHref(href: string, lang: string): string {
    const allSlugs = Object.values(contactUsMapping);
    const isContactUs = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isContactUs) return href;
    return contactUsMapping[lang] ?? contactUsMapping['en'];
}

export const cartMapping: Record<string, string> = {
    en: '/cart',
    de: '/de/wagen',
    nl: '/nl/winkelwagen',
    es: '/es/carrito',
};

export function translateCartHref(href: string, lang: string): string {
    const allSlugs = Object.values(cartMapping);
    const isCart = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isCart) return href;
    return cartMapping[lang] ?? cartMapping['en'];
}

export const checkoutMapping: Record<string, string> = {
    en: '/checkout',
    de: '/de/zur-kasse',
    nl: '/nl/kassa',
    es: '/es/pago',
};

export function translateCheckoutHref(href: string, lang: string): string {
    const allSlugs = Object.values(checkoutMapping);
    const isCheckout = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isCheckout) return href;
    return checkoutMapping[lang] ?? checkoutMapping['en'];
}

export const myAccountMapping: Record<string, string> = {
    en: '/my-account',
    de: '/de/mein-konto',
    nl: '/nl/mijn-account',
    es: '/es/mi-cuenta',
};

export function translateMyAccountHref(href: string, lang: string): string {
    const allSlugs = Object.values(myAccountMapping);
    const isMyAccount = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isMyAccount) return href;
    return myAccountMapping[lang] ?? myAccountMapping['en'];
}

export const signUpMapping: Record<string, string> = {
    en: '/sign-up',
    de: '/de/registrieren',
    nl: '/nl/aanmelden',
    es: '/es/registrarse',
};

export function translateSignUpHref(href: string, lang: string): string {
    const allSlugs = Object.values(signUpMapping);
    const isSignUp = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isSignUp) return href;
    return signUpMapping[lang] ?? signUpMapping['en'];
}

export const blogsMapping: Record<string, string> = {
    en: '/blogs',
    de: '/de/blog',
    nl: '/nl/blogs',
    es: '/es/blogs',
};

export function translateBlogsHref(href: string, lang: string): string {
    const allSlugs = Object.values(blogsMapping);
    const matchedBase = allSlugs.find(slug => href === slug || href.startsWith(slug + '/'));
    if (!matchedBase) return href;

    // Extract the path after the base blogs slug (e.g. the post slug)
    const remainder = href.substring(matchedBase.length); // e.g. "/my-post-slug" or ""
    const newBase = blogsMapping[lang] ?? blogsMapping['en'];
    return `${newBase}${remainder}`;
}

export const legalPageMapping: Record<string, string> = {
    en: '/legal-page',
    de: '/de/rechtliches',
    nl: '/nl/juridisch',
    es: '/es/legal',
};

export function translateLegalPageHref(href: string, lang: string): string {
    const allSlugs = Object.values(legalPageMapping);
    const isLegal = allSlugs.some(slug => href === slug || href.startsWith(slug + '/'));
    if (!isLegal) return href;
    return legalPageMapping[lang] ?? legalPageMapping['en'];
}

export const privacyPolicyMapping: Record<string, string> = {
    en: '/privacy-policy',
    nl: '/nl/privacybeleid',
    de: '/de/datenschutzbestimmungen',
    es: '/es/politica-de-privacidad',
};

export const legalNoticeMapping: Record<string, string> = {
    en: '/legal-notice',
    nl: '/nl/wettelijke-kennisgeving',
    de: '/de/rechtlicher-hinweis',
    es: '/es/aviso-legal',
};

export const cookiePolicyMapping: Record<string, string> = {
    en: '/cookie-policy',
    nl: '/nl/cookiebeleid',
    de: '/de/cookie-richtlinie',
    es: '/es/politica-de-cookies',
};

export const paymentDeliveryMapping: Record<string, string> = {
    en: '/payment-delivery',
    nl: '/nl/betaling-levering',
    de: '/de/zahlung-lieferung',
    es: '/es/pago-y-entrega',
};

export const termsConditionsMapping: Record<string, string> = {
    en: '/terms-conditions',
    nl: '/nl/algemene-voorwaarden',
    de: '/de/bedingungen-und-konditionen',
    es: '/es/condiciones-generales',
};

export const rightOfWithdrawalMapping: Record<string, string> = {
    en: '/right-of-withdrawal',
    nl: '/nl/herroepingsrecht',
    de: '/de/recht-auf-widerruf',
    es: '/es/derecho-de-desistimiento',
};



export function translateCategoryHref(href: string, lang: string) {
    if (!href.startsWith('/product-category') && !href.startsWith('/en/product-category') && !href.startsWith('/nl/product-categorie') && !href.startsWith('/de/produkt-kategorie') && !href.startsWith('/es/categoria-producto')) {
        return href;
    }

    let slugPath = href;
    // Include /en/product-category since the app uses /en/ locale prefix for English
    const prefixes = ['/en/product-category', ...Object.values(productCategoryMapping)].sort((a, b) => b.length - a.length);
    for (const prefix of prefixes) {
        if (href.startsWith(prefix)) {
            slugPath = href.substring(prefix.length);
            break;
        }
    }

    let segments = slugPath.split('/').filter(Boolean);

    const typecastMap = categorySlugMap as any;
    const translatedSegments = segments.map(segment => {
        // 1. Find the English key for this segment
        let enKey = segment;
        if (typecastMap.to_en && typecastMap.to_en[segment]) {
            enKey = typecastMap.to_en[segment];
        }

        // 2. Translate English key to target language
        if (lang === 'en') {
            return enKey;
        } else if (typecastMap.en_to && typecastMap.en_to[lang] && typecastMap.en_to[lang][enKey]) {
            return typecastMap.en_to[lang][enKey];
        }

        return enKey;
    });

    const newPrefix = productCategoryMapping[lang] || productCategoryMapping.en;
    const newSlug = translatedSegments.length > 0 ? '/' + translatedSegments.join('/') : '';

    const trailingSlash = href.endsWith('/') && newSlug !== '' ? '/' : '';
    return `${newPrefix}${newSlug}${trailingSlash}`;
}

// All product URL prefixes including locale-prefixed English
const allProductPrefixes = [
    '/en/product',
    '/nl/product',
    '/de/produkt',
    '/es/producto',
    '/product',
];

export function translateProductHref(href: string, lang: string) {
    const matchesProduct = allProductPrefixes.some(p => href.startsWith(p));
    if (!matchesProduct) return href;

    let slug = href;
    // Sort by length descending so longer prefixes match first (e.g. /en/product before /product)
    const prefixes = allProductPrefixes.slice().sort((a, b) => b.length - a.length);
    for (const prefix of prefixes) {
        if (href.startsWith(prefix)) {
            slug = href.substring(prefix.length);
            break;
        }
    }

    const newPrefix = productMapping[lang] || productMapping.en;
    if (!slug.startsWith('/') && slug.length > 0) {
        slug = '/' + slug;
    }
    return `${newPrefix}${slug}`;
}
