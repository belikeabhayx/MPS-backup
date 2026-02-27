import BlogsHomepage from '../../_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api/blogs';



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
