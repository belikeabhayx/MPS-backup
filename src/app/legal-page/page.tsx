import { PartNotFoundCTA } from '@/components/ui/PartNotFoundCTA';
import LegalNavigation from '@/components/legal/LegalNavigation';
import Link from 'next/link';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '../product/[slug]/_components/contactUs';
import Content from './_components/content';

const LegalPage = () => {
  return (
    <>
      <div className="hidden md:block">
        <UpperStrip />
      </div>
      <Navbar />
      <div className="hidden md:block">
        <NavMenu />
      </div>

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8 hidden md:block">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Privacy Policy</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-1 lg:col-span-3 space-y-8">
            <LegalNavigation />

            <div className="hidden lg:block">
              <PartNotFoundCTA className="h-[296px]" />
            </div>
          </div>

          {/* Content */}
          <Content />
        </div>
      </div>
      <div className="block lg:hidden container mx-auto px-4 mb-8">
        <PartNotFoundCTA className="w-full h-auto min-h-[296px]" />
      </div>
      <ContactUs productName="our products" />

      <NormalFooter />
    </>
  );
};

export default LegalPage;