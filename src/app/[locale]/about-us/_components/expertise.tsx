import React from "react";
import FeaturesCard from "./features-card";
import Image from "next/image";
import { getLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

export default async function Expertise() {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    return (
        <section className="relative w-full h-[534px] py-24 bg-[#0a1023] text-white mb-[1000px] md:mb-[650px] lg:mb-[550px] ">
            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/aboutUs/gloves.jpg"
                    alt="Volvo Penta Expertise"
                    fill
                    className="object-cover"
                />

                {/* Gradient Overlay */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(0deg, #D9D9D9, #D9D9D9), linear-gradient(0deg, rgba(38, 53, 134, 0.8), rgba(38, 53, 134, 0.8))",
                        mixBlendMode: "multiply",
                        backgroundBlendMode: "multiply", // Ensures the two gradients blend together
                    }}
                />
            </div>


            <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 text-center pb-20">
                <div className="max-w-4xl mx-auto mb-16">
                    <h2 className="mb-8 font-serif text-[24px] font-medium tracking-tight md:text-5xl lg:text-[32px]">
                        {dict.aboutUs.expertise.title}
                    </h2>
                    <p className="mx-auto text-sm leading-relaxed text-gray-200 md:text-xl md:leading-8 font-satoshi whitespace-pre-wrap">
                        {dict.aboutUs.expertise.description}
                    </p>
                </div>
            </div>

            <div className="relative z-10 w-full px-4 md:px-8">
                <FeaturesCard />
            </div>
        </section>
    );
}
