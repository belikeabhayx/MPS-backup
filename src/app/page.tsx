import BrowseCategories from "@/components/hero/BrowseCategories";
import Hero from "@/components/hero/Hero";
import NavMenu from "@/components/navbar/nav-menu";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";

export default function Home() {
  return (
    <div>
      <UpperStrip />
      <Navbar />
      <NavMenu />
      <div className="bg-[#F7F8FB]">
        <Hero />
        <BrowseCategories />
      </div>
    </div>
  );
}
