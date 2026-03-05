import BlogsHomepage from '../../_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api/blogs';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';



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
