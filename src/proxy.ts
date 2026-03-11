import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

const locales = ['en', 'de', 'es', 'nl']
const defaultLocale = 'en'

// Define inverse mapping to know base paths for translated slugs
const reverseCategoryMap: Record<string, string> = {
    '/nl/product-categorie': 'nl',
    '/de/produkt-kategorie': 'de',
    '/es/categoria-producto': 'es',
};

const reverseProductMap: Record<string, string> = {
    '/nl/product': 'nl',
    '/de/produkt': 'de',
    '/es/producto': 'es',
};

const reverseAboutUsMap: Record<string, string> = {
    '/de/ueber-uns': 'de',
    '/nl/over-ons': 'nl',
    '/es/sobre-nosotros': 'es',
};

const reverseContactUsMap: Record<string, string> = {
    '/de/kontaktieren-sie-uns': 'de',
    '/nl/neem-contact-met-ons-op': 'nl',
    '/es/contacta-con-nosotros': 'es',
};

const reverseCartMap: Record<string, string> = {
    '/de/wagen': 'de',
    '/nl/winkelwagen': 'nl',
    '/es/carrito': 'es',
};

const reverseCheckoutMap: Record<string, string> = {
    '/de/zur-kasse': 'de',
    '/nl/kassa': 'nl',
    '/es/pago': 'es',
};

const reverseMyAccountMap: Record<string, string> = {
    '/de/mein-konto': 'de',
    '/nl/mijn-account': 'nl',
    '/es/mi-cuenta': 'es',
};

const reverseSignUpMap: Record<string, string> = {
    '/de/registrieren': 'de',
    '/nl/aanmelden': 'nl',
    '/es/registrarse': 'es',
};

const reverseBlogsMap: Record<string, string> = {
    '/de/blog': 'de',
};

const reverseLegalPageMap: Record<string, string> = {
    '/de/rechtliches': 'de',
    '/nl/juridisch': 'nl',
    '/es/legal': 'es',
};

const reversePrivacyPolicyMap: Record<string, string> = {
    '/nl/privacybeleid': 'nl',
    '/de/datenschutzbestimmungen': 'de',
    '/es/politica-de-privacidad': 'es',
};

const reverseLegalNoticeMap: Record<string, string> = {
    '/nl/wettelijke-kennisgeving': 'nl',
    '/de/rechtlicher-hinweis': 'de',
    '/es/aviso-legal': 'es',
};

const reverseCookiePolicyMap: Record<string, string> = {
    '/nl/cookiebeleid': 'nl',
    '/de/cookie-richtlinie': 'de',
    '/es/politica-de-cookies': 'es',
};

const reversePaymentDeliveryMap: Record<string, string> = {
    '/nl/betaling-levering': 'nl',
    '/de/zahlung-lieferung': 'de',
    '/es/pago-y-entrega': 'es',
};

const reverseTermsConditionsMap: Record<string, string> = {
    '/nl/algemene-voorwaarden': 'nl',
    '/de/bedingungen-und-konditionen': 'de',
    '/es/condiciones-generales': 'es',
};

const reverseRightOfWithdrawalMap: Record<string, string> = {
    '/nl/herroepingsrecht': 'nl',
    '/de/recht-auf-widerruf': 'de',
    '/es/derecho-de-desistimiento': 'es',
};


// All translated slug maps for exclusion from locale-detection
const allTranslatedMaps = [
    reverseCartMap, reverseCheckoutMap, reverseMyAccountMap,
    reverseSignUpMap, reverseBlogsMap, reverseLegalPageMap,
    reversePrivacyPolicyMap, reverseLegalNoticeMap, reverseCookiePolicyMap,
    reversePaymentDeliveryMap, reverseTermsConditionsMap, reverseRightOfWithdrawalMap,
];

// Get the preferred locale, similar to how Next.js docs suggest
function getLocale(request: NextRequest): string {
    // Check if there is any supported locale in the pathname
    const { pathname } = request.nextUrl
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    if (pathnameHasLocale) return ''

    // Check translated slugs
    for (const [prefix] of Object.entries(reverseCategoryMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            return '';
        }
    }
    for (const [prefix] of Object.entries(reverseProductMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            return '';
        }
    }
    for (const [prefix] of Object.entries(reverseAboutUsMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            return '';
        }
    }
    for (const [prefix] of Object.entries(reverseContactUsMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            return '';
        }
    }
    for (const map of allTranslatedMaps) {
        for (const [prefix] of Object.entries(map)) {
            if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
                return '';
            }
        }
    }
    // English sign-up alias
    if (pathname === '/sign-up') return '';

    // 1. Check if a cookie exists for the locale
    const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value
    if (cookieLocale && locales.includes(cookieLocale)) {
        return cookieLocale
    }

    // 2. Negotiator expects plain object so we need to transform headers
    const negotiatorHeaders: Record<string, string> = {}
    request.headers.forEach((value, key) => (negotiatorHeaders[key] = value))

    // 3. Use negotiator and intl-localematcher to get best locale
    const languages = new Negotiator({ headers: negotiatorHeaders }).languages()

    try {
        return match(languages, locales, defaultLocale)
    } catch (error) {
        return defaultLocale
    }
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl

    // Skip Next.js internal paths and static files
    if (
        pathname.includes('.') ||
        pathname.startsWith('/api/') ||
        pathname.startsWith('/_next/') ||
        pathname === '/favicon.ico' ||
        pathname === '/manifest.ts' // Add any other root files to exclude
    ) {
        return NextResponse.next()
    }

    // 1. Rewrite localized category URLs to the internal /[locale]/product-category route
    for (const [prefix, lang] of Object.entries(reverseCategoryMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            const internalPath = pathname.replace(prefix, `/${lang}/product-category`);

            const requestHeaders = new Headers(request.headers);
            requestHeaders.set('x-next-locale', lang);

            const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), {
                request: { headers: requestHeaders }
            });

            const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
            if (localeCookie !== lang) {
                response.cookies.set('NEXT_LOCALE', lang, { path: '/', maxAge: 30 * 24 * 60 * 60 });
            }
            return response;
        }
    }

    // Rewrite localized product URLs to the internal /[locale]/product route
    for (const [prefix, lang] of Object.entries(reverseProductMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            const internalPath = pathname.replace(prefix, `/${lang}/product`);

            const requestHeaders = new Headers(request.headers);
            requestHeaders.set('x-next-locale', lang);

            const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), {
                request: { headers: requestHeaders }
            });

            const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
            if (localeCookie !== lang) {
                response.cookies.set('NEXT_LOCALE', lang, { path: '/', maxAge: 30 * 24 * 60 * 60 });
            }
            return response;
        }
    }

    // Rewrite localized about-us URLs to the internal /[locale]/about-us route
    for (const [prefix, lang] of Object.entries(reverseAboutUsMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            const internalPath = pathname.replace(prefix, `/${lang}/about-us`);

            const requestHeaders = new Headers(request.headers);
            requestHeaders.set('x-next-locale', lang);

            const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), {
                request: { headers: requestHeaders }
            });

            const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
            if (localeCookie !== lang) {
                response.cookies.set('NEXT_LOCALE', lang, { path: '/', maxAge: 30 * 24 * 60 * 60 });
            }
            return response;
        }
    }

    // Rewrite localized contact-us URLs to the internal /[locale]/contact-us route
    for (const [prefix, lang] of Object.entries(reverseContactUsMap)) {
        if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
            const internalPath = pathname.replace(prefix, `/${lang}/contact-us`);
            const requestHeaders = new Headers(request.headers);
            requestHeaders.set('x-next-locale', lang);
            const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), { request: { headers: requestHeaders } });
            const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
            if (localeCookie !== lang) response.cookies.set('NEXT_LOCALE', lang, { path: '/', maxAge: 30 * 24 * 60 * 60 });
            return response;
        }
    }

    // Generic helper for simple page rewrites
    const simpleRewrites: Array<[Record<string, string>, string]> = [
        [reverseCartMap, 'cart'],
        [reverseCheckoutMap, 'checkout'],
        [reverseMyAccountMap, 'my-account'],
        [reverseSignUpMap, 'signup'],
        [reverseBlogsMap, 'blogs'],
        [reverseLegalPageMap, 'legal-page'],
        [reversePrivacyPolicyMap, 'privacy-policy'],
        [reverseLegalNoticeMap, 'legal-notice'],
        [reverseCookiePolicyMap, 'cookie-policy'],
        [reversePaymentDeliveryMap, 'payment-delivery'],
        [reverseTermsConditionsMap, 'terms-conditions'],
        [reverseRightOfWithdrawalMap, 'right-of-withdrawal'],
    ];
    for (const [map, internalPage] of simpleRewrites) {
        for (const [prefix, lang] of Object.entries(map)) {
            if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
                const internalPath = pathname.replace(prefix, `/${lang}/${internalPage}`);
                const requestHeaders = new Headers(request.headers);
                requestHeaders.set('x-next-locale', lang);
                const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), { request: { headers: requestHeaders } });
                const localeCookie = request.cookies.get('NEXT_LOCALE')?.value;
                if (localeCookie !== lang) response.cookies.set('NEXT_LOCALE', lang, { path: '/', maxAge: 30 * 24 * 60 * 60 });
                return response;
            }
        }
    }

    // English /sign-up alias → internally serves /en/signup
    if (pathname === '/sign-up') {
        const requestHeaders = new Headers(request.headers);
        requestHeaders.set('x-next-locale', 'en');
        const response = NextResponse.rewrite(new URL(`/en/signup${request.nextUrl.search}`, request.url), { request: { headers: requestHeaders } });
        response.cookies.set('NEXT_LOCALE', 'en', { path: '/' });
        return response;
    }

    // Check if there is any supported locale in the pathname
    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    )

    if (pathnameHasLocale) {
        const locale = pathname.split('/')[1]

        // If it's the default locale (en), redirect to the path without locale prefix
        if (locale === defaultLocale) {
            const newPathname = pathname.replace(`/${defaultLocale}`, '') || '/'
            request.nextUrl.pathname = newPathname
            const response = NextResponse.redirect(request.nextUrl)
            response.cookies.set('NEXT_LOCALE', defaultLocale, { path: '/' })
            return response
        }

        // For other locales, allow the request
        const cookieLocale = request.cookies.get('NEXT_LOCALE')?.value

        const requestHeaders = new Headers(request.headers)
        requestHeaders.set('x-next-locale', locale)

        const response = NextResponse.next({
            request: {
                headers: requestHeaders,
            },
        })
        if (locale !== cookieLocale) {
            response.cookies.set('NEXT_LOCALE', locale, { path: '/' })
        }
        return response
    }

    // Redirect if there is no locale
    const locale = getLocale(request)

    // If the locale is the default (en), rewrite to /en internally without showing prefix
    if (locale === defaultLocale) {
        const requestHeaders = new Headers(request.headers)
        requestHeaders.set('x-next-locale', defaultLocale)
        const internalPath = `/${defaultLocale}${pathname}`
        const response = NextResponse.rewrite(new URL(internalPath + request.nextUrl.search, request.url), {
            request: { headers: requestHeaders }
        })
        response.cookies.set('NEXT_LOCALE', defaultLocale, { path: '/' })
        return response
    }

    // For non-default locales, redirect with prefix
    request.nextUrl.pathname = `/${locale}${pathname}`
    const response = NextResponse.redirect(request.nextUrl)
    response.cookies.set('NEXT_LOCALE', locale, { path: '/' })
    return response
}

export const config = {
    // Matcher ignoring `/_next/` and `/api/`
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
