import Image from "next/image";
import { getLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

export default async function Banner() {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    return (
        <section className="relative w-full h-[427px] overflow-hidden bg-[#0a1023] text-white lg:pt-32  ">
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
                {/* Base dark color */}
                <div className="absolute inset-0 bg-[#0a1023]" />
                {/* Image placeholder - darker and blended */}
                <Image
                    src="/hero/right.webp"
                    alt="Background"
                    fill
                    className="object-cover opacity-90"
                    priority
                />
                {/* Gradient Overlays for depth */}
                <div className="absolute inset-0 bg-linear-to-b from-[#0a1023] via-[#0a1023]/80 to-[#0a1023]" />
            </div>

            <div className="container relative z-10 mx-auto h-full flex flex-col justify-center items-center px-6 md:px-12 lg:px-24 text-center">
                <div className="max-w-4xl -mt-20">
                    <h1 className="mb-8 font-serif text-[64px] font-medium tracking-tight md:text-6xl lg:text-7xl">
                        {dict.aboutUs.banner.title}
                    </h1>
                    <p className="max-w-3xl mx-auto text-xl leading-relaxed text-gray-200 md:text-xl md:leading-8 font-satoshi font-medium">
                        {dict.aboutUs.banner.subtitle}
                    </p>
                </div>
            </div>
        </section>
    );
}
