import React from 'react'
import BlogsHomepage from './_components/blogsHomepage'
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from '@/components/footer/homeFooter';

const page = () => {
    return (
        <div>
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <BlogsHomepage />
            <Footer />
        </div>
    )
}

export default page