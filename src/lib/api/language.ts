import { cookies, headers } from 'next/headers';
import { cache } from 'react';

export const VALID_LOCALES = ['en', 'de', 'es', 'nl'] as const;
export type ValidLocale = typeof VALID_LOCALES[number];

function isValidLocale(locale: any): locale is ValidLocale {
    return VALID_LOCALES.includes(locale);
}

/**
 * Cached version of getLanguage to prevent duplicate executions
 * within the same request. Uses React.cache for per-request deduplication.
 */
export const getLanguage = cache(async function getLanguage() {
    try {
        const headersList = await headers();
        const headerLocale = headersList.get('x-next-locale');
        if (headerLocale) {
            return headerLocale;
        }

        const cookieStore = await cookies();
        const locale = cookieStore.get('NEXT_LOCALE')?.value;
        return isValidLocale(locale) ? locale : 'en';
    } catch (e: any) {
        // During static generation (ISR/SSG), headers() and cookies() throw DYNAMIC_SERVER_USAGE.
        // We should return a default value instead of throwing, to allow static generation to complete.
        if (e && typeof e === 'object' && 'digest' in e && e.digest === 'DYNAMIC_SERVER_USAGE') {
            // Return default language for static generation
            return 'en' as const;
        }
        return 'en' as const;
    }
});

/**
 * Resolve the active language, preferring an explicit override when provided.
 * Falls back to the cookie-based language (or "en") when no override is given.
 * Cached to prevent duplicate executions within the same request.
 */
export const resolveLanguage = cache(async function resolveLanguage(lang?: string) {
    if (lang && isValidLocale(lang)) {
        return lang;
    }
    return getLanguage();
});
