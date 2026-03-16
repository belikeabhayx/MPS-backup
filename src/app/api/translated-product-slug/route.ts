import { NextRequest, NextResponse } from 'next/server';
import { WC_API_BASE, getWcAuthHeader } from '@/lib/api/config';

/**
 * GET /api/translated-product-slug?slug=oliefilter-8692305&lang=de&fromLang=nl
 *
 * Uses WPML's `translations` field (included in wc/v3 product responses) to
 * find the translated product ID, then fetches that product to get its slug and title.
 *
 * `fromLang` is optional — when the current slug is non-English (e.g. Dutch),
 * we must query with wpml_language=<fromLang> so WPML can find it.
 *
 * The `translations` field looks like: { "en": "25911", "nl": "12345", "de": "35703" }
 *
 * Returns: { slug: "oelfilter-8692305", title: "Ölfilter 8692305" } or { slug: <original>, title: <original> } as fallback.
 */
export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const slug = searchParams.get('slug');
    const lang = searchParams.get('lang');
    const fromLang = searchParams.get('fromLang') || 'en';

    if (!slug || !lang) {
        return NextResponse.json({ error: 'Missing slug or lang' }, { status: 400 });
    }

    // If target language equals source, return as-is
    if (lang === fromLang) {
        return NextResponse.json({ slug });
    }

    try {
        const authHeader = getWcAuthHeader();

        // Step 1: Fetch the product by its current slug.
        // Use wpml_language=fromLang so WPML can find non-English slugs (e.g. Dutch `oliefilter-...`).
        // Fall back to no-lang query if not found (for English slugs).
        async function fetchBySlug(langParam?: string) {
            const params = new URLSearchParams({ slug: slug!, per_page: '1' });
            if (langParam) params.set('wpml_language', langParam);
            const res = await fetch(`${WC_API_BASE}/products?${params}`, {
                headers: { Authorization: authHeader },
                next: { revalidate: 3600 },
            });
            if (!res.ok) return [];
            return res.json() as Promise<Array<{ id: number; slug: string; name: string; translations?: Record<string, string> }>>;
        }

        let products = await fetchBySlug(fromLang);

        // If not found with fromLang, try without language filter (English default)
        if (!products.length && fromLang !== 'en') {
            products = await fetchBySlug();
        }

        if (!products.length) {
            return NextResponse.json({ slug }); // fallback
        }

        const product = products[0];
        const translations = product.translations;

        // Step 2: Use the translations map to find the target language product ID
        if (translations && translations[lang]) {
            const translatedId = translations[lang];

            // Step 3: Fetch the translated product by its ID
            const translatedRes = await fetch(`${WC_API_BASE}/products/${translatedId}`, {
                headers: { Authorization: authHeader },
                next: { revalidate: 3600 },
            });

            if (translatedRes.ok) {
                const translatedProduct: { id: number; slug: string; name: string } = await translatedRes.json();
                return NextResponse.json({ slug: translatedProduct.slug, title: translatedProduct.name });
            }
        }

        // Fallback: return original slug and title
        return NextResponse.json({ slug: product.slug, title: product.name });

    } catch (error) {
        console.error('Error resolving translated product slug:', error);
        return NextResponse.json({ slug, title: null }); // fallback
    }
}