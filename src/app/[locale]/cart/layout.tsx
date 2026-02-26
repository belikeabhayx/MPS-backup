import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Your Shopping Cart",
    description: "Review your selected marine spare parts and proceed to checkout.",
    robots: { index: false, follow: false },
};

export default function CartLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
