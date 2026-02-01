import FeaturedProduct from "@/components/featuredProduct/featuredProduct";
import BrowseCategories from "@/components/hero/BrowseCategories";
import Hero from "@/components/hero/Hero";
import TrustCompanies from "@/components/trustedCompanies/trust";
import Inventory from "@/components/inventory/inventory";
import PopularCategories from "@/components/category/category";
import TestimonialCarousel from "@/components/testimonials/testimonials";
import Updates from "@/components/updates/updates";
import BlogCarousel from "@/components/blogs/page";
import Footer from "@/components/footer/homeFooter";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";

export default function Home() {
  return (
    <div>
      <div className="hidden md:block">
        <UpperStrip />
      </div>
      <Navbar />
      <div className="hidden md:block">
        <NavMenu />
      </div>
      <div className="bg-[#F7F8FB]">
        <Hero />
        <BrowseCategories />
      </div>
      <TrustCompanies />
      <FeaturedProduct />
      <PopularCategories />
      <TestimonialCarousel />
      <Updates />
      <Inventory />
      <BlogCarousel />
      <Footer />
    </div>
  );
}
