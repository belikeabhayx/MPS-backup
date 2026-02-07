import BlogsHomepage from '../../_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api';

// Allow dynamic params for pages not generated at build time (ISR)
export const dynamicParams = true;

export async function generateStaticParams() {
    // Fetch total pages by requesting a small amount of data
    const { totalPages } = await fetchBlogs(1, 1);

    // Generate params for pages 2 to totalPages
    // Page 1 is handled by /blogs/page.tsx
    const params = [];

    // We generate the first 10 pages statically to ensure fast initial load for recent blogs
    // and avoid hitting API rate limits during build.
    // The rest will be generated on-demand (ISR).
    const maxStaticPages = Math.min(totalPages, 10);

    for (let i = 2; i <= maxStaticPages; i++) {
        params.push({ page: i.toString() });
    }

    return params;
}

interface PageProps {
    params: Promise<{ page: string }>;
}

const page = async (props: PageProps) => {
    const params = await props.params;
    const page = parseInt(params.page);

    // Validate page number
    if (isNaN(page) || page < 2) {
        // Handle invalid page numbers, maybe redirect or 404
        // For now, let's just fetch it, but ideally we should control this
    }

    const { posts, totalPages } = await fetchBlogs(page, 9);

    return (
        <div>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <BlogsHomepage posts={posts} totalPages={totalPages} currentPage={page} />
            <Footer />
        </div>
    )
}

export default page
