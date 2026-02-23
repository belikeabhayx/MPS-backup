import type { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.marinesparepartssystem.com";

export const metadata: Metadata = {
    title: "Search Results",
    description: "Search results for marine spare parts, engine filters, hydraulic components, and more at MarineSpareParts.com.",
    robots: { index: false, follow: true },
    openGraph: {
        title: "Search Results | MarineSpareParts.com",
        description: "Find marine spare parts, engine filters, hydraulic components, and more.",
        url: `${BASE_URL}/catalogsearch/result`,
    },
};

export default function CatalogSearchLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
