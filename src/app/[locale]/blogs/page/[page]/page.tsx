import BlogsHomepage from '../../_components/blogsHomepage'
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
    const locales = ['en', 'de', 'es', 'nl'];
    const params: { locale: string; page: string }[] = [];

    for (const locale of locales) {
        const { totalPages } = await fetchBlogs(1, 9, locale);
        // Page 1 is handled by /blogs, so we pre-render from page 2 up to totalPages
        for (let i = 2; i <= totalPages; i++) {
            params.push({ locale, page: i.toString() });
        }
    }

    return params;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; page: string }> }): Promise<Metadata> {
    const { locale, page } = await params;
    const dict = await getDictionary(locale);

    return {
        title: `${dict.seo.blogs.title} - Page ${page}`,
        description: dict.seo.blogs.description,
        keywords: ['marine blog', 'marine industry news', 'engine maintenance guide', 'marine spare parts articles'],
        alternates: {
            canonical: `${BASE_URL}/${locale}/blogs/page/${page}`,
            languages: {
                'en': `${BASE_URL}/en/blogs/page/${page}`,
                'de': `${BASE_URL}/de/blogs/page/${page}`,
                'nl': `${BASE_URL}/nl/blogs/page/${page}`,
                'es': `${BASE_URL}/es/blogs/page/${page}`,
            }
        },
        openGraph: {
            title: `${dict.seo.blogs.title} - Page ${page} | MarineSpareParts.com`,
            description: dict.seo.blogs.description,
            url: `${BASE_URL}/${locale}/blogs/page/${page}`,
            type: 'website',
            images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MarineSpareParts.com Blog' }],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${dict.seo.blogs.title} - Page ${page} | MarineSpareParts.com`,
            description: dict.seo.blogs.description,
        },
    };
}

interface PageProps {
    params: Promise<{ page: string; locale: string }>;
}

const page = async (props: PageProps) => {
    const params = await props.params;
    const page = parseInt(params.page);
    const { locale } = params;

    // Validate page number
    if (isNaN(page) || page < 2) {
        // Handle invalid page numbers, maybe redirect or 404
        // For now, let's just fetch it, but ideally we should control this
    }

    const [{ posts, totalPages }, currentLang, menuItems] = await Promise.all([
        fetchBlogs(page, 9, locale),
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
            <BlogsHomepage posts={posts} totalPages={totalPages} currentPage={page} locale={locale} />
            <Footer />
        </div>
    )
}

export default page
