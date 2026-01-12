import BrowseCategories from "@/components/hero/BrowseCategories";
import Hero from "@/components/hero/Hero";
import NavMenu from "@/components/navbar/nav-menu";
import Navbar from "@/components/navbar/navbar";
import UpperStrip from "@/components/navbar/upperStrip";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <UpperStrip />
      <Navbar />
      <NavMenu />
      <Hero />
      {/* <BrowseCategories /> */}
    </div>
  );
}
