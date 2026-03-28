import dynamic from 'next/dynamic';
import BrowseCategories from "@/components/hero/BrowseCategories";
import Hero from "@/components/hero/Hero";
import TrustCompanies from "@/components/trustedCompanies/trust";
import PopularCategories from "@/components/category/category";
import Footer from "@/components/footer/homeFooter";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { fetchFeaturedProducts } from "@/lib/api/products";
import { fetchBlogs } from "@/lib/api/blogs";
import { BlogPost } from "@/lib/api/types";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getDictionary } from '@/lib/i18n/getDictionary';

// Dynamic imports for below-the-fold sections to reduce initial JS bundle
const FeaturedProduct = dynamic(() => import("@/components/featuredProduct/featuredProduct"), {
  loading: () => <div className="h-[500px] bg-gray-50 animate-pulse" />,
});

const Inventory = dynamic(() => import("@/components/inventory/inventory"), {
  loading: () => <div className="h-[600px] bg-gray-50 animate-pulse" />,
});

const TestimonialsSection = dynamic(() => import("@/components/testimonials"), {
  loading: () => <div className="h-[400px] bg-gray-50 animate-pulse" />,
});

const Updates = dynamic(() => import("@/components/updates/updates"), {
  loading: () => <div className="h-[200px] bg-gray-50 animate-pulse" />,
});

const BlogCarousel = dynamic(() => import("@/components/blogs/page"), {
  loading: () => <div className="h-[500px] bg-gray-50 animate-pulse" />,
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

// Revalidate every 5 minutes for ISR - balances freshness with performance
export const revalidate = 300;

/**
 * Generate static params for all supported locales
 * This enables static generation of the homepage for each locale
 */
export async function generateStaticParams() {
  const locales = ['en', 'de', 'es', 'nl'];
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return {
    metadataBase: new URL(BASE_URL),
    title: dict.seo.home.title,
    description: dict.seo.home.description,
    keywords: [
      "marine spare parts",
      "marine engine filters",
      "boat parts online",
      "buy marine parts",
      "hydraulic filters marine",
      "OEM marine spare parts",
    ],
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        'en': `${BASE_URL}/en`,
        'de': `${BASE_URL}/de`,
        'nl': `${BASE_URL}/nl`,
        'es': `${BASE_URL}/es`,
      }
    },
    openGraph: {
      title: dict.seo.home.title,
      description: dict.seo.home.description,
      url: `${BASE_URL}/${locale}`,
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MarineSpareParts.com" }],
    },
  };
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "MarineSpareParts.com",
  url: BASE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/catalogsearch/result?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MarineSpareParts.com",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    url: `${BASE_URL}/contact-us`,
  },
};

export default async function Home(props: { params: Promise<{ locale: string }> }) {
  const params = await props.params;
  const locale = params.locale;

  // Fetch data in parallel for better performance
  const [dict, menuItems, { products }, { posts }] = await Promise.all([
    getDictionary(locale),
    getDynamicNavMenu(locale),
    fetchFeaturedProducts(12, locale),
    fetchBlogs(1, 9, locale)
  ]);

  const carouselPosts = posts.map((post: BlogPost) => ({
    id: post.id,
    title: post.title.rendered,
    image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default.png',
    link: `/blogs/${post.slug}`
  }));

  return (
    <div>
      <JsonLd data={websiteSchema} />
      <JsonLd data={organizationSchema} />
      <div className="hidden md:block">
        <UpperStrip lang={locale} />
      </div>
      <Navbar lang={locale} />
      <div className="hidden md:block">
        <NavMenu items={menuItems} currentLang={locale} />
      </div>
      <main>
        <div className="bg-[#F7F8FB]">
          <Hero lang={locale} />
          <BrowseCategories lang={locale} />
        </div>
        <TrustCompanies lang={locale} />
        <FeaturedProduct products={products} dict={dict} />
        <PopularCategories dict={dict} lang={locale} />
        <TestimonialsSection lang={locale} />
        <Updates lang={locale} />
        <Inventory dict={dict} lang={locale} />
        <BlogCarousel initialPosts={carouselPosts} dict={dict} />
      </main>
      <Footer lang={locale} />
    </div>
  );
}
