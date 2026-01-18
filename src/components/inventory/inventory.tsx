"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const VALUES = [
    {
        id: "01",
        title: "Extensive Inventory",
        description:
            "At MarinePartSystem, we take pride in maintaining one of the most extensive inventories of marine engine parts. Every item we stock is carefully inspected for wear, leaks, and reliability to ensure you get only the highest quality components. Our parts meet or exceed OEM specifications, giving you the confidence that your vessel will perform at its best—trip after trip.",
    },
    {
        id: "02",
        title: "Quality Assurance",
        description:
            "Our rigorous quality assurance process ensures that every part we sell meets or exceeds industry standards. We perform detailed inspections and testing to guarantee reliability and performance for your marine engines.",
    },
    {
        id: "03",
        title: "Fast Global Shipping",
        description:
            "We understand that downtime costs money. That's why we offer fast, reliable shipping to ports and marinas worldwide. Our logistics partners ensure your parts arrive on time, wherever you are.",
    },
    {
        id: "04",
        title: "Expert Support",
        description:
            "Our team consists of experienced marine engineers and parts specialists who are ready to assist you. From part identification to installation advice, we are here to support you every step of the way.",
    },
];

export default function Inventory() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="bg-white max-w-7xl mx-auto mb-36">
            <div className="flex flex-col lg:flex-row min-h-[600px] w-full max-w-[1920px] mx-auto">
                {/* Left Side */}
                <div className="relative w-full lg:w-1/2 bg-neutral-900 overflow-hidden min-h-[500px] lg:min-h-full rounded-2xl">
                    {/* Background Image */}
                    <Image
                        src="/hero/right.jpg"
                        alt="Warehouse Background"
                        height={492}
                        width={717}
                        className="opacity-40 absolute inset-0 w-full h-full object-cover rounded-2xl"
                    />

                    <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
                        <span className="text-md font-bold tracking-[0.2em] text-white uppercase mb-8 md:mb-12 font-satoshi">
                            Our Values
                        </span>
                        <div className="flex flex-col gap-6 md:gap-8">
                            {VALUES.map((item, index) => (
                                <div
                                    key={item.id}
                                    onClick={() => setActiveIndex(index)}
                                    className="group cursor-pointer"
                                >
                                    <h2
                                        className={cn(
                                            "font-[var(--font-noto-serif),serif] transition-all duration-300",
                                            index === activeIndex
                                                ? "text-[36px] text-white"
                                                : "text-[24px] text-white/30 group-hover:text-white/50"
                                        )}
                                    >
                                        {item.title}
                                    </h2>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="w-full lg:w-1/2 bg-white flex flex-col justify-center px-8 md:px-16 lg:px-16 py-16 lg:py-0">
                    <div className="max-w-3xl">
                        <span className="text-sm font-bold text-neutral-900 mb-6 block">
                            {VALUES[activeIndex].id}
                        </span>
                        <h3 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-noto-serif),serif] text-neutral-900 mb-8 leading-tight">
                            {VALUES[activeIndex].title}
                        </h3>
                        <p className="text-neutral-500 text-lg md:text-2xl font-satoshi">
                            {VALUES[activeIndex].description}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
