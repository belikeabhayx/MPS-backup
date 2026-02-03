import React from "react";
import { Settings, Anchor, Globe, Headset } from "lucide-react";

export default function FeaturesCard() {
    const features = [
        {
            icon: Settings, // Using Settings as a proxy for the Gear icon
            title: "Fast global delivery",
            description: "Rapid dispatch from our strategic warehouses",
        },
        {
            icon: Anchor, // Using Anchor as a proxy for Engine/Marine parts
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
            title: "Technical Specialists",
            description: "Guidance from seasoned marine engineers",
        },
    ];

    return (
        <div className="w-full max-w-[1352px] h-auto mx-auto bg-white rounded-[16px] shadow-[0px_4px_35px_0px_#0000001A] p-8 md:p-10  md:translate-y-20 relative z-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => (
                    <div key={index} className="flex flex-col items-start text-left">
                        <div className="mb-4 text-[#2b3a8f]">
                            <feature.icon size={32} strokeWidth={2.5} />
                        </div>
                        <h3 className="text-[#263586] text-[25px] font-medium mb-3 font-serif">
                            {feature.title}
                        </h3>
                        <p className="text-black text-[20px] font-satoshi font-medium">
                            {feature.description}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
