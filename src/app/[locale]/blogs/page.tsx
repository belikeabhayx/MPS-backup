import BlogsHomepage from './_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api/blogs';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';
import type { Metadata } from 'next';
import { getDictionary } from '@/lib/i18n/getDictionary';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export async function generateStaticParams() {
    return [
        { locale: 'en' },
        { locale: 'de' },
        { locale: 'nl' },
        { locale: 'es' },
    ];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const dict = await getDictionary(locale);

    return {
        title: dict.seo.blogs.title,
        description: dict.seo.blogs.description,
        keywords: ['marine blog', 'marine industry news', 'engine maintenance guide', 'marine spare parts articles'],
        alternates: {
            canonical: `${BASE_URL}/${locale}/blogs`,
            languages: {
                'en': `${BASE_URL}/en/blogs`,
                'de': `${BASE_URL}/de/blogs`,
                'nl': `${BASE_URL}/nl/blogs`,
                'es': `${BASE_URL}/es/blogs`,
            }
        },
        openGraph: {
            title: `${dict.seo.blogs.title} | MarineSpareParts.com`,
            description: dict.seo.blogs.description,
            url: `${BASE_URL}/${locale}/blogs`,
            type: 'website',
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MarineSpareParts.com Blog' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${dict.seo.blogs.title} | MarineSpareParts.com`,
            description: dict.seo.blogs.description,
        },
    };
}



const BlogsPage = async ({
    params,
    searchParams,
}: {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ page?: string }>;
}) => {
    const { locale } = await params;
    const { page: pageParam } = await searchParams;
    const currentPage = Math.max(1, parseInt(pageParam || '1', 10));

    const [{ posts, totalPages }, currentLang, menuItems] = await Promise.all([
        fetchBlogs(currentPage, 9, locale),
        getLanguage(),
        getDynamicNavMenu(await getLanguage())
    ]);

    return (
        <div>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu items={menuItems} currentLang={currentLang} />
            </div>
            <BlogsHomepage posts={posts} totalPages={totalPages} currentPage={currentPage} locale={locale} />
            <Footer />
        </div>
    )
}

export default BlogsPage
