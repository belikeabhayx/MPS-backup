import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import localFont from "next/font/local";
import "../globals.css";
import Providers from "./providers";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Toaster } from "@/components/ui/sonner";
import NextTopLoader from 'nextjs-toploader';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const satoshi = localFont({
  src: [
    {
      path: "../../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
  preload: true,
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.marinesparepartssystem.com';

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'MPS - Built to Keep You Running | Genuine Engine Parts',
    template: '%s | MPS',
  },
  description:
    'MarinePartSystem is a trusted Marine Parts Supplier offering genuine, used, and aftermarket marine engine parts with fast global shipping.',
  keywords: [
    'marine spare parts',
    'marine engine filters',
    'boat parts',
    'hydraulic filters',
    'marine fuel filters',
    'OEM marine parts',
    'aftermarket marine parts',
    'vessel spare parts',
    'marine components',
    'engine spare parts',
  ],
  authors: [{ name: 'MarineSpareParts.com', url: BASE_URL }],
  creator: 'MarineSpareParts.com',
  publisher: 'MarineSpareParts.com',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'MarineSpareParts.com',
    title: 'MarineSpareParts.com – Premium Marine Spare Parts',
    description:
      'Shop premium marine spare parts, engine filters, fuel filters, and hydraulic components worldwide.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MarineSpareParts.com – Premium Marine Spare Parts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@MarineSpareParts',
    creator: '@MarineSpareParts',
    title: 'MarineSpareParts.com – Premium Marine Spare Parts',
    description:
      'Shop premium marine spare parts, engine filters, fuel filters, and hydraulic components worldwide.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: BASE_URL,
  },
  category: 'Marine & Boating',
};

export default async function RootLayout(
  props: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }>
) {
  const { children } = props;
  const { locale } = await props.params;

  return (
    <html lang={locale}>
      <head>
        {/* Preconnect to external domains for faster resource loading */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {process.env.NEXT_PUBLIC_WOOCOMMERCE_URL && (
          <>
            <link rel="preconnect" href={process.env.NEXT_PUBLIC_WOOCOMMERCE_URL} />
            <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_WOOCOMMERCE_URL} />
          </>
        )}
      </head>
      <body
        className={`${inter.variable} ${notoSerif.variable} ${satoshi.variable} antialiased`}
      >
        <NextTopLoader showSpinner={false} color="#263586" />
        <Providers>
          {children}
        </Providers>
        <Toaster />
        <SpeedInsights />
      </body>
    </html>
  );
}
