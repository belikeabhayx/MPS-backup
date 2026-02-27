import BlogsHomepage from './_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api/blogs';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';
import type { Metadata } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export const metadata: Metadata = {
    title: 'Marine Industry Blog',
    description:
        'Read the latest articles, guides, and news on marine spare parts, engine maintenance, filtration systems, and marine industry insights from MarineSpareParts.com.',
    keywords: ['marine blog', 'marine industry news', 'engine maintenance guide', 'marine spare parts articles'],
    alternates: { canonical: `${BASE_URL}/blogs` },
    openGraph: {
        title: 'Marine Industry Blog | MarineSpareParts.com',
        description: 'Latest articles, guides, and news on marine spare parts and the marine industry.',
        url: `${BASE_URL}/blogs`,
        type: 'website',
        images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'MarineSpareParts.com Blog' }],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Marine Industry Blog | MarineSpareParts.com',
        description: 'Latest articles and guides on marine spare parts and engine maintenance.',
    },
};



const page = async () => {
    const page = 1;
    const [{ posts, totalPages }, currentLang, menuItems] = await Promise.all([
        fetchBlogs(page, 9),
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
            <BlogsHomepage posts={posts} totalPages={totalPages} currentPage={page} />
            <Footer />
        </div>
    )
}

export default page
