import { NextRequest, NextResponse } from 'next/server';

const WP_POSTS_API = `${process.env.NEXT_PUBLIC_WOOCOMMERCE_URL}/wp-json/wp/v2/posts`;

/**
 * GET /api/translated-blog-slug?slug=volvo-penta-d2-series-maintenance&lang=de&fromLang=en
 *
 * WPML trick: querying `posts?lang=<target>&include[]=<source_id>` causes WPML to
 * automatically return the translated post for that ID in the target language.
 *
 * Steps:
 *   1. Fetch the post by slug (with optional fromLang) to get its WordPress post ID.
 *   2. Fetch posts?lang=<target>&include[]=<id> — WPML resolves this to the translated post.
 *   3. Extract the slug from the translated post.
 *
 * Returns: { slug: "volvo-penta-d2-serie-wartung-und-haeufige-fehler" } or { slug: <original> } as fallback.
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
        // Step 1: Find the source post by slug to get its ID and exact publish date.
        // WPML synchronizes publish dates across translations, which is crucial for
        // mapping back to the default English post.
        async function fetchPostBySlug(langParam?: string): Promise<{ id: number; slug: string; date: string } | null> {
            const params = new URLSearchParams({ slug: slug!, per_page: '1', _fields: 'id,slug,date' });
            if (langParam) params.set('lang', langParam);
            const res = await fetch(`${WP_POSTS_API}?${params}`, {
                next: { revalidate: 3600 },
            });
            if (!res.ok) return null;
            const posts = await res.json();
            return posts[0] || null;
        }

        let sourcePost = await fetchPostBySlug(fromLang);

        // Fallback: try without lang filter in case it was created without one
        if (!sourcePost && fromLang !== 'en') {
            sourcePost = await fetchPostBySlug();
        }

        if (!sourcePost) {
            return NextResponse.json({ slug }); // fallback to original
        }

        // --- WPML TRICK FOR `en` (Default Language) ---
        // WPML ignores `lang=en` in `include[]` queries. To translate BACK to English,
        // we must match the exact publish date among all English posts.
        if (lang === 'en') {
            const enRes = await fetch(`${WP_POSTS_API}?per_page=100&_fields=id,slug,date`, {
                next: { revalidate: 3600 },
            });
            if (enRes.ok) {
                const enPosts: Array<{ id: number; slug: string; date: string }> = await enRes.json();
                const matchedEnPost = enPosts.find((p) => p.date === sourcePost!.date);
                if (matchedEnPost) {
                    return NextResponse.json({ slug: matchedEnPost.slug });
                }
            }
            return NextResponse.json({ slug }); // fallback
        }

        // --- WPML TRICK FOR OTHER LANGUAGES ---
        // Query posts with target lang + include[] the source ID.
        // WPML automatically returns the translated post for that trid group.
        const translatedRes = await fetch(
            `${WP_POSTS_API}?lang=${lang}&include[]=${sourcePost.id}&per_page=1&_fields=id,slug`,
            { next: { revalidate: 3600 } }
        );

        if (translatedRes.ok) {
            const translatedPosts: Array<{ id: number; slug: string }> = await translatedRes.json();
            if (translatedPosts.length && translatedPosts[0].slug) {
                return NextResponse.json({ slug: translatedPosts[0].slug });
            }
        }

        // Fallback: return original slug
        return NextResponse.json({ slug });

    } catch (error) {
        console.error('Error resolving translated blog slug:', error);
        return NextResponse.json({ slug }); // fallback
    }
}
