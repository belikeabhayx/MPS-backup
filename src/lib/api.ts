export interface WordPressPost {
    id: number;
    date: string;
    slug: string;
    title: {
        rendered: string;
    };
    excerpt: {
        rendered: string;
    };
    content: {
        rendered: string;
    };
    _embedded?: {
        author?: Array<{
            name: string;
            avatar_urls: {
                [key: string]: string;
            };
        }>;
        'wp:featuredmedia'?: Array<{
            source_url: string;
        }>;
    };
}

export interface BlogPost {
    id: number;
    title: string;
    description: string;
    image: string;
    author: {
        name: string;
        avatar: string;
    };
    date: string;
    slug: string;
}

export interface BlogPostDetail extends BlogPost {
    content: string;
}

const WP_API_URL = 'https://mps.digital-monkey.in/wp-json/wp/v2/posts';

export async function fetchBlogs(page: number = 1, perPage: number = 9): Promise<{ posts: BlogPost[], totalPages: number }> {
    try {
        const response = await fetch(`${WP_API_URL}?_embed&page=${page}&per_page=${perPage}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            const errorText = await response.text();
            console.error(`Failed to fetch blogs. Status: ${response.status}, URL: ${response.url}, Response: ${errorText}`);
            throw new Error(`Failed to fetch blogs: ${response.status} ${errorText}`);
        }

        const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1', 10);
        const data: WordPressPost[] = await response.json();

        const posts = data.map((post) => {
            // Strip HTML from excerpt
            const description = post.excerpt.rendered.replace(/<[^>]+>/g, '').replace(/\[&hellip;\]/, '...');

            return {
                id: post.id,
                title: post.title.rendered,
                description: description,
                // Use a fallback image if no featured media exists
                image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop',
                author: {
                    name: post._embedded?.author?.[0]?.name || 'Unknown',
                    avatar: post._embedded?.author?.[0]?.avatar_urls?.['96'] || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&faces=1',
                },
                date: new Date(post.date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                }),
                slug: post.slug,
            };
        });

        return { posts, totalPages };
    } catch (error) {
        console.error('Error fetching blogs:', error);
        return { posts: [], totalPages: 0 };
    }
}

export async function getBlogPost(slug: string): Promise<BlogPostDetail | null> {
    try {
        const response = await fetch(`${WP_API_URL}?_embed&slug=${slug}`, { next: { revalidate: 60 } });

        if (!response.ok) {
            throw new Error('Failed to fetch blog post');
        }

        const data: WordPressPost[] = await response.json();

        if (data.length === 0) {
            return null;
        }

        const post = data[0];
        const description = post.excerpt.rendered.replace(/<[^>]+>/g, '').replace(/\[&hellip;\]/, '...');

        return {
            id: post.id,
            title: post.title.rendered,
            description: description,
            content: post.content.rendered,
            image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop',
            author: {
                name: post._embedded?.author?.[0]?.name || 'Unknown',
                avatar: post._embedded?.author?.[0]?.avatar_urls?.['96'] || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&faces=1',
            },
            date: new Date(post.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
            }),
            slug: post.slug,
        };
    } catch (error) {
        console.error(`Error fetching blog post with slug ${slug}:`, error);
        return null;
    }
}

export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
    let allSlugs: { slug: string }[] = [];
    let page = 1;
    const perPage = 100;

    while (true) {
        try {
            const response = await fetch(`${WP_API_URL}?_fields=slug&per_page=${perPage}&page=${page}`, { next: { revalidate: 60 } });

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
