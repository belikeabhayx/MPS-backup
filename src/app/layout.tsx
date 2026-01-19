import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import UpperStrip from "@/components/navbar/upperStrip";
import Navbar from "@/components/navbar/navbar";
import NavMenu from "@/components/navbar/nav-menu";
import Footer from "@/components/footer/footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSerif = Noto_Serif({
  variable: "--font-noto-serif",
  subsets: ["latin"],
});

const satoshi = localFont({
  src: [
    {
      path: "../../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MarineSpareParts.com",
  description: "Marine Spare Parts",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${notoSerif.variable} ${satoshi.variable} antialiased`}
      >
        <UpperStrip />
        <Navbar />
        <NavMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
}
