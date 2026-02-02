import React from 'react';
import { PartNotFoundCTA } from '@/components/ui/PartNotFoundCTA';
import Link from 'next/link';
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from "@/components/footer/homeFooter";
import NormalFooter from '@/components/footer/footer';
import ContactUs from '../product/_components/contactUs';

const LegalPage = () => {
  return (
    <>
      <UpperStrip />
      <Navbar />
      <NavMenu />

      <div className="container mx-auto max-w-7xl px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Privacy Policy</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="col-span-1 lg:col-span-3 space-y-8">
            <div className="bg-[#F7F8FB] border border-[#26358626] rounded-lg p-6 shadow-sm w-[241px] h-[296px]">
              <h3 className="text-xs font-medium text-[#00000099] uppercase tracking-wider font-satoshi">NAVIGATE</h3>
              <nav className="flex flex-col space-y-3 font-serif text-[#263586] font-medium text-md mt-6">
                <Link href="/legal-page" className="py-1">
                  Privacy Policy
                </Link>
                <Link href="#" className="py-1">
                  About us
                </Link>
                <Link href="#" className="py-1">
                  Cookie policy
                </Link>
                <Link href="#" className="py-1">
                  Payment & delivery
                </Link>
              </nav>
            </div>

            <PartNotFoundCTA className="h-[296px]" />
          </div>

          {/* Content */}
          <div className="col-span-1 lg:col-span-9 bg-white rounded-lg px-12 text-[#00000099] font-satoshi font-medium text-lg mb-5">
            <div className="mb-8">
              <p>Effective Date: May 26, 2025</p>
              <p>
                At De Vries Marine (trading as MarinePartSystem), we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data when you visit or make a purchase from marinepartsystem.com.
              </p>
            </div>

            <div className="mb-8">
              <h2 >Information We Collect</h2>
              <p >We collect the following types of information:</p>
              <ul className="list-disc pl-5">
                <li>
                  <span>Personal Identification Information:</span> Name, email address, phone number, billing and shipping addresses.
                </li>
                <li>
                  <span>Payment Information:</span> Data related to payment processing through Mollie Payments, including iDEAL, PayPal, credit cards, and others.
                </li>
                <li>
                  <span>Technical Information:</span> IP addresses, browser type, referring pages, and time spent on the site.
                </li>
                <li>
                  <span>Cookies & Tracking Data:</span> Information about your browsing behavior, including pages visited, frequency of visits, and interactions with our website.
                </li>
                <li>
                  <span>Marketing Data:</span> Information you provide when signing up for newsletters, promotional emails, or abandoned cart reminders.
                </li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 >How We Use Your Information</h2>
              <p >Your data is used to:</p>
              <ul className="list-disc pl-5">
                <li>Process and fulfill your orders.</li>
                <li>Communicate with you about your orders and customer support.</li>
                <li>Improve our website and personalize your shopping experience.</li>
                <li>Send you marketing emails, including newsletters, promotions, and abandoned cart notifications.</li>
                <li>Run analytics and advertising campaigns through Google Analytics and Google Ads.</li>
                <li>Comply with legal obligations.</li>
              </ul>
            </div>

            <div className="mb-8">
              <h2 className="  ">Sharing Your Information</h2>
              <p >We may share your information with trusted third parties, including:</p>
              <ul className="list-disc pl-5 ">
                <li>
                  <span>Payment Processors:</span> Mollie Payments to securely process your payments.
                </li>
                <li>
                  <span>Shipping Providers:</span> DHL and PostNL to deliver your orders.
                </li>
                <li>
                  <span>Analytics and Advertising Providers:</span> Google Analytics and Google Ads to analyze and improve our services and marketing.
                </li>
                <li>
                  <span>Marketing Service Providers:</span> For email marketing and customer engagement.
                </li>
              </ul>
              <p className="mt-4">
                All third parties are obligated to protect your information and only use it as necessary to provide their services.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="  ">Cookies and Tracking Technologies</h2>
              <p >We use cookies to:</p>
              <ul className="list-disc pl-5 ">
                <li>Remember your preferences and login status.</li>
                <li>Analyze site usage and performance via Google Analytics.</li>
                <li>Deliver personalized advertising through Google Ads.</li>
              </ul>
              <p className="mt-4 ">
                By using our website, you consent to our use of cookies. You can disable cookies through your browser settings; however, some features of the website may not function properly if cookies are disabled.
              </p>
              <p>
                We also monitor where visitors first visit the website and from which page they leave. We keep this information anonymously and is not linked to other personal information, link.
              </p>
            </div>

            <div className="mb-8">
              <h2 className="  ">Your Privacy Rights</h2>
              <p >Depending on your location, you may have rights under applicable data protection laws, including:</p>
              <ul className="list-disc pl-5 ">
                <li>Accessing the personal data we hold about you.</li>
                <li>Requesting corrections or deletion of your personal data.</li>
                <li>Opting out of marketing communications.</li>
                <li>Restricting or objecting to certain data processing activities.</li>
              </ul>
            </div>

            <div>
              <p >To exercise these rights, please contact us at:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <a href="mailto:info@marinepartsystem.com" className=" underline hover:text-blue-600">
                    info@marinepartsystem.com
                  </a>
                </li>
                <li>
                  <a href="tel:+31682439981" className=" underline hover:text-blue-600">
                    +31 682439981
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
       <ContactUs />

      <NormalFooter />
    </>
  );
};

export default LegalPage;