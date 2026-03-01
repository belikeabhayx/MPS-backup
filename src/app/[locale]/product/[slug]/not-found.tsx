import Link from 'next/link';
import type { Metadata } from 'next';

import Navbar from '@/components/navbar/navbar';
import NavMenu from '@/components/navbar/client-nav-menu';
import NormalFooter from '@/components/footer/footer';
import { getDynamicNavMenu } from '@/components/navbar/nav-utils';

export const metadata: Metadata = {
    title: 'Product Not Found | MarineSpareParts.com',
    description: 'The requested product could not be found.',
    robots: { index: false, follow: false },
};

export default async function NotFound() {
    // Note: not-found.tsx does not receive `params` props in Next.js App Router,
    // so we default to 'en' or rely on headers if we implemented a middleware for it.
    const lang = 'en';
    const menuItems = await getDynamicNavMenu(lang);

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar lang={lang} />
            <div className='hidden md:block'>
                <NavMenu items={menuItems} currentLang={lang} />
            </div>

            <main className="grow flex flex-col items-center justify-center bg-gray-50 px-4 py-20">
                <div className="text-center max-w-md w-full">
                    <h1 className="text-6xl font-serif font-bold text-gray-900 mb-4">404</h1>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
                    <p className="text-gray-600 mb-8 mx-auto">
                        We're sorry, the product you are looking for does not exist or has been removed.
                    </p>
                    <Link
                        href="/"
                        className="inline-flex h-12 items-center justify-center rounded-md bg-[#263586] px-8 text-sm font-medium text-white shadow transition-colors hover:bg-[#1f2666]"
                    >
                        Return to Home
                    </Link>
                </div>
            </main>

            <NormalFooter lang={lang} />
        </div>
    );
}
