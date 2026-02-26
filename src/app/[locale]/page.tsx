import FeaturedProduct from "@/components/featuredProduct/featuredProduct";
import BrowseCategories from "@/components/hero/BrowseCategories";
import Hero from "@/components/hero/Hero";
import TrustCompanies from "@/components/trustedCompanies/trust";
import Inventory from "@/components/inventory/inventory";
import PopularCategories from "@/components/category/category";
import TestimonialsSection from "@/components/testimonials";
import Updates from "@/components/updates/updates";
import BlogCarousel from "@/components/blogs/page";
import Footer from "@/components/footer/homeFooter";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/client-nav-menu";
import { getDynamicNavMenu } from "@/components/navbar/nav-utils";
import { fetchFeaturedProducts } from "@/lib/api";
import { fetchBlogs } from "@/lib/api/blogs";
import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { getDictionary } from '@/lib/i18n/getDictionary';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

// Ensure the homepage is rendered per-request so it can
// respond to the active language cookie.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "MarineSpareParts.com – Premium Marine Spare Parts & Engine Filters",
  description:
    "Shop premium marine spare parts, engine filters, fuel filters, and hydraulic components. OEM & aftermarket parts for boats and vessels worldwide. Fast worldwide shipping.",
  keywords: [
    "marine spare parts",
    "marine engine filters",
    "boat parts online",
    "buy marine parts",
    "hydraulic filters marine",
    "OEM marine spare parts",
  ],
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: "MarineSpareParts.com – Premium Marine Spare Parts",
    description:
      "Shop premium marine spare parts, engine filters, fuel filters, and hydraulic components worldwide.",
    url: BASE_URL,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MarineSpareParts.com" }],
  },
};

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

  const dict = await getDictionary(locale);

  const menuItems = await getDynamicNavMenu(locale);

  const { products } = await fetchFeaturedProducts(12, locale);

  const { posts } = await fetchBlogs(1, 9, locale);

  const carouselPosts = posts.map((post: any) => ({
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
        <UpperStrip />
      </div>
      <Navbar />
      <div className="hidden md:block">
        <NavMenu items={menuItems} currentLang={locale} />
      </div>
      <div className="bg-[#F7F8FB]">
        <Hero />
        <BrowseCategories />
      </div>
      <TrustCompanies />
      <FeaturedProduct products={products} dict={dict} />
      <PopularCategories dict={dict} />
      <TestimonialsSection />
      <Updates />
      <Inventory dict={dict} />
      <BlogCarousel initialPosts={carouselPosts} dict={dict} />
      <Footer />
    </div>
  );
}
