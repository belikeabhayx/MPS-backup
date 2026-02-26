import { cookies, headers } from 'next/headers';

export async function getLanguage() {
    try {
        const headersList = await headers();
        const headerLocale = headersList.get('x-next-locale');
        if (headerLocale) {
            return headerLocale;
        }

        const cookieStore = await cookies();
        const locale = cookieStore.get('NEXT_LOCALE')?.value;
        return locale || 'en';
    } catch (e) {
        // If cookies() or headers() is called in an unsupported scope
        // default to 'en'.
        return 'en';
    }
}

/**
 * Resolve the active language, preferring an explicit override when provided.
 * Falls back to the cookie-based language (or "en") when no override is given.
 */
export async function resolveLanguage(lang?: string) {
    if (lang && lang.length > 0) {
        return lang;
    }
    return getLanguage();
}

