import React from "react";
import { Settings, Anchor, Globe, Headset } from "lucide-react";

export default function FeaturesCard() {
    const features = [
        {
            icon: Settings,
            title: "Fast global delivery",
            description: "Rapid dispatch from our strategic warehouses",
        },
        {
            icon: Anchor,
            title: "OEM-quality parts",
            description: "High-quality OEM and alternative engine parts",
        },
        {
            icon: Globe,
            title: "Worldwide shipping",
            description: "Serving customers across the globe",
        },
        {
            icon: Headset,
            title: "Expert technical support",
            description: "Guidance from seasoned marine engineers",
        },
    ];

    return (
        <div className="w-full max-w-[1352px] h-auto lg:h-[252px] mx-auto bg-white rounded-[16px] shadow-[0px_4px_35px_0px_#0000001A] flex items-center justify-center p-6 sm:p-8 md:p-10 lg:px-14 lg:py-0 -translate-y-10 md:-translate-y-28 lg:translate-y-1 relative z-20">
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-14">
                {features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-start text-left">
                        <div className="mb-3 lg:mb-4 text-[#2b3a8f]">
                            <feature.icon size={28} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-[#2b3a8f] text-[20px] lg:text-[24px] font-medium mb-2 tracking-tight">
                            {feature.title}
                        </h3>
                        <p className="text-black text-[15px] lg:text-[16px] font-normal leading-snug">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
