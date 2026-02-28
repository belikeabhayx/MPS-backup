import type { Metadata } from "next";
import { getDictionary } from '@/lib/i18n/getDictionary';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params;
    const dict = await getDictionary(locale);

    return {
        title: dict.seo.signup.title,
        description: dict.seo.signup.description,
        robots: { index: false, follow: false },
    };
}

export default function SignupLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
