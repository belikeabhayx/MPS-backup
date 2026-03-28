import React from 'react';
import Footer from '@/components/footer/homeFooter';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import { getBlogPost, getAllPostSlugs } from '@/lib/api/blogs';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';
import { getLanguage } from '@/lib/api/language';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import ShareButtons from './ShareButtons';
import Breadcrumb from '@/components/listing/Breadcrumb';
import TableOfContents from '../_components/TableOfContents';
import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import DOMPurify from 'isomorphic-dompurify';
import parse from 'html-react-parser';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

// Enable dynamic params for ISR fallback
export const dynamicParams = true;

// Revalidate every hour for ISR
export const revalidate = 3600;

/**
 * Generate static params for blog posts at build time
 * This improves initial page load and SEO
 */
export async function generateStaticParams() {
    try {
        const locales = ['en', 'de', 'es', 'nl'];
        const params: { locale: string; slug: string }[] = [];

        for (const locale of locales) {
            // Fetch blog post slugs for each locale
            const slugs = await getAllPostSlugs(locale);

            // Generate params for each post in this locale
            for (const { slug } of slugs.slice(0, 50)) { // Limit to first 50 posts per locale
                params.push({ locale, slug });
            }
        }

        return params;
    } catch (error) {
        console.error('Error generating static params for blogs:', error);
        return [];
    }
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

const BlogPage = async ({ params }: { params: Promise<{ slug: string; locale: string }> }) => {
    const { slug, locale } = await params;
    const [post, menuItems] = await Promise.all([
        getBlogPost(slug, locale),
        getDynamicNavMenu(locale)
    ]);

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

    // Sanitize and parse the post content for safe rendering
    const sanitizedContent = DOMPurify.sanitize(post.content.rendered);
    const postContentRendered = parse(sanitizedContent);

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
                <NavMenu items={menuItems} currentLang={locale} />
            </div>
            <div className="bg-white font-sans mt-4 md:mt-5 mb-56">

                <div className="max-w-7xl px-4 md:px-6 mx-auto mb-4">
                    <Breadcrumb
                        items={[
                            { label: 'Blogs', href: '/blogs' },
                            { label: post.title.rendered }
                        ]}
                    />
                </div>

                {/* Hero Image */}
                <div className="w-full max-w-7xl px-4 md:px-6 mx-auto mb-12">
                    <div className="w-full h-[250px] sm:h-[400px] lg:h-[523px] rounded-[24px] relative overflow-hidden border border-gray-200">
                        <Image
                            src={featuredImage}
                            alt={post.title.rendered}
                            fill
                            className="object-contain"
                            priority
                            sizes="(max-width: 1280px) 100vw, 1280px"
                        />
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8 md:gap-12 pb-20">
                    {/* Sidebar Navigation */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-[100px] border border-[#26358626] shadow-[0px_4px_35px_0px_#2635861A] bg-white p-4 rounded-lg max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
                            <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-6">Navigate</h3>
                            <nav className="space-y-4">
                                <TableOfContents />
                            </nav>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="prose md:prose-lg max-w-none text-gray-700">
                        <h1 className="text-3xl md:text-5xl font-serif text-black xl:ml-[52px] mb-6 leading-tight">
                            {post.title.rendered}
                        </h1>

                        <div className="flex items-center gap-4 mb-8 text-sm text-gray-500 xl:ml-[52px]">
                            <span>{date}</span>
                            <span>•</span>
                            <span>By {authorName}</span>
                        </div>

                        <div className="text-lg leading-relaxed mb-8 blog-content">
                            {postContentRendered}
                        </div>


                        <ShareButtons title={post.title.rendered} slug={post.slug} />
                    </main>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default BlogPage;
