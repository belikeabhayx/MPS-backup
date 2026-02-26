import { BlogPost } from './types';
import { WP_API_URL } from './config';
import { resolveLanguage } from './language';

function getLanguageCategory(lang: string): number {
    switch (lang) {
        case 'en': return 1;
        case 'de': return 692;
        case 'fr': return 853; // currently empty on API, but mapped
        case 'nl': return 527;
        case 'es': return 854;
        default: return 1;
    }
}

export async function fetchBlogs(page: number = 1, perPage: number = 9, lang?: string): Promise<{ posts: BlogPost[], totalPages: number }> {
    try {
        const language = await resolveLanguage(lang);
        const categoryId = getLanguageCategory(language);
        const response = await fetch(`${WP_API_URL}?_embed&page=${page}&per_page=${perPage}&categories=${categoryId}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            throw new Error('Failed to fetch blogs');
        }

        const totalPagesHeader = response.headers.get('X-WP-TotalPages');
        const totalPages = totalPagesHeader ? parseInt(totalPagesHeader, 10) : 0;

        const posts: BlogPost[] = await response.json();
        return { posts, totalPages };
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return { posts: [], totalPages: 0 };
    }
}

export async function getBlogPost(slug: string, lang?: string): Promise<BlogPost | null> {
    try {
        const language = await resolveLanguage(lang);
        const categoryId = getLanguageCategory(language);
        const response = await fetch(`${WP_API_URL}?slug=${slug}&_embed&categories=${categoryId}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            throw new Error('Failed to fetch blog post');
        }

        const posts: BlogPost[] = await response.json();

        if (posts.length > 0) {
            return posts[0];
        }

        return null;
    } catch (error) {
        console.error('Error fetching blog post:', error);
        return null;
    }
}

export async function getAllPostSlugs(lang?: string): Promise<{ slug: string }[]> {
    let allSlugs: { slug: string }[] = [];
    let page = 1;
    const perPage = 100;

    const language = await resolveLanguage(lang);
    const categoryId = getLanguageCategory(language);

    while (true) {
        try {
            const response = await fetch(`${WP_API_URL}?_fields=slug&per_page=${perPage}&page=${page}&categories=${categoryId}`, { next: { revalidate: 60 } });

            if (!response.ok) {
                break;
            }

            const data = await response.json();

            if (!Array.isArray(data) || data.length === 0) {
                break;
            }

            allSlugs = [...allSlugs, ...data];

            if (data.length < perPage) {
                break;
            }

            page++;
        } catch (error) {
            console.error(`Error fetching slugs page ${page}:`, error);
            break;
        }
    }

    return allSlugs;
}
