import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Create an Account",
    description: "Join MarineSpareParts.com to manage orders, access exclusive marine spare parts deals, and enjoy fast worldwide shipping.",
    robots: { index: false, follow: false },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
