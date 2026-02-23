import React from 'react';
import Footer from '@/components/footer/homeFooter';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import { getBlogPost, getAllPostSlugs } from '@/lib/api';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import ShareButtons from './ShareButtons';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export async function generateStaticParams() {
    const posts = await getAllPostSlugs();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getBlogPost(slug);

    if (!post) {
        return { title: 'Post Not Found' }
    }

    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
    const cleanExcerpt = post.excerpt.rendered.replace(/<[^>]*>?/gm, '').slice(0, 160);
    const postUrl = `${BASE_URL}/blogs/${slug}`;

    return {
        title: post.title.rendered,
        description: cleanExcerpt,
        alternates: { canonical: postUrl },
        openGraph: {
            title: post.title.rendered,
            description: cleanExcerpt,
            url: postUrl,
            type: 'article',
            publishedTime: post.date,
            authors: [post._embedded?.author?.[0]?.name || 'MarineSpareParts.com'],
            images: featuredImage
                ? [{ url: featuredImage, width: 1200, height: 630, alt: post.title.rendered }]
                : [{ url: '/og-image.jpg', width: 1200, height: 630, alt: post.title.rendered }],
            siteName: 'MarineSpareParts.com',
        },
        twitter: {
            card: 'summary_large_image',
            title: post.title.rendered,
            description: cleanExcerpt,
            images: [featuredImage || '/og-image.jpg'],
        },
    }
}

const BlogPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const post = await getBlogPost(slug);

    if (!post) {
        notFound();
    }

    const featuredImage = post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default.png';
    const authorName = post._embedded?.author?.[0]?.name || 'MarineSpareParts.com';
    const date = new Date(post.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const postUrl = `${BASE_URL}/blogs/${slug}`;
    const cleanExcerpt = post.excerpt.rendered.replace(/<[^>]*>?/gm, '').slice(0, 160);

    const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title.rendered,
        description: cleanExcerpt,
        image: featuredImage,
        datePublished: post.date,
        dateModified: post.date,
        author: {
            '@type': 'Person',
            name: authorName,
        },
        publisher: {
            '@type': 'Organization',
            name: 'MarineSpareParts.com',
            logo: { '@type': 'ImageObject', url: `${BASE_URL}/logo.png` },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': postUrl,
        },
    };

    return (
        <>
            <JsonLd data={articleSchema} />
            <div className="hidden md:block">
                <UpperStrip />
            </div>
            <Navbar />
            <div className="hidden md:block">
                <NavMenu />
            </div>
            <div className="bg-white min-h-screen font-sans mt-8 md:mt-20 mb-24 md:mb-56">
                {/* Hero Image */}
                <div className="w-full max-w-[1280px] h-[250px] sm:h-[400px] mx-auto md:h-[523px] rounded-[24px] relative mb-12 overflow-hidden border border-gray-200">
                    <Image
                        src={featuredImage}
                        alt={post.title.rendered}
                        fill
                        className="object-contain"
                        priority
                        sizes="(max-width: 1280px) 100vw, 1280px"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 md:px-0 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12 pb-20">
                    {/* Sidebar Navigation */}
                    <aside className="hidden md:block">
                        <div className="sticky top-8 border border-[#26358626] p-4 rounded-lg">
                            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-6">Navigate</h3>
                            <nav className="space-y-4">
                                {/* Placeholder for future TOC or related posts */}
                                <p className="text-sm text-gray-500">Table of contents coming soon.</p>
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="prose md:prose-lg max-w-none text-gray-700">
                        <h1 className="text-3xl md:text-5xl font-serif text-black md:ml-20 mb-6 leading-tight">
                            {post.title.rendered}
                        </h1>

                        <div className="flex items-center gap-4 mb-8 text-sm text-gray-500 md:ml-20">
                            <span>{date}</span>
                            <span>•</span>
                            <span>By {authorName}</span>
                        </div>

                        <div
                            className="text-lg leading-relaxed mb-8 blog-content"
                            dangerouslySetInnerHTML={{ __html: post.content.rendered }}
                        />


                        <ShareButtons title={post.title.rendered} slug={post.slug} />
                    </main>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default BlogPage;
