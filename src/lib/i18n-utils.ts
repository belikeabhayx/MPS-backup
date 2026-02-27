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

export function translateCategoryHref(href: string, lang: string) {
    if (!href.startsWith('/product-category') && !href.startsWith('/nl/product-categorie') && !href.startsWith('/de/produkt-kategorie') && !href.startsWith('/es/categoria-producto')) {
        return href;
    }

    let slug = href;
    for (const prefix of Object.values(productCategoryMapping)) {
        if (href.startsWith(prefix)) {
            slug = href.substring(prefix.length);
            break;
        }
    }

    const newPrefix = productCategoryMapping[lang] || productCategoryMapping.en;
    // ensure no double slashes if slug starts with / or is empty
    if (!slug.startsWith('/') && slug.length > 0) {
        slug = '/' + slug;
    }
    return `${newPrefix}${slug}`;
}

export function translateProductHref(href: string, lang: string) {
    if (!href.startsWith('/product') && !href.startsWith('/nl/product') && !href.startsWith('/de/produkt') && !href.startsWith('/es/producto')) {
        return href;
    }

    let slug = href;
    // We sort the prefixes by length descending to match /nl/product before /product if needed, 
    // though the base mapping should be fine if we just check accurately.
    const prefixes = Object.values(productMapping).sort((a, b) => b.length - a.length);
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
