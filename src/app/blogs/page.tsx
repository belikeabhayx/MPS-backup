import React from 'react'
import BlogsHomepage from './_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from '@/components/footer/homeFooter';
import { fetchBlogs } from '@/lib/api';

interface PageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const page = async (props: PageProps) => {
    const searchParams = await props.searchParams;
    const page = typeof searchParams.page === 'string' ? parseInt(searchParams.page) : 1;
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