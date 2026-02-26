import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Login to Your Account",
    description: "Sign in to your MarineSpareParts.com account to manage your orders, saved addresses, and exclusive marine parts deals.",
    robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
