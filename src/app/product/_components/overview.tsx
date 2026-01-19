"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export default function Overview() {
    const [activeTab, setActiveTab] = useState("Overview");

    const tabs = [
        { name: "Overview", label: "Overview" },
        { name: "Description", label: "Description" },
        { name: "Compatibility", label: "Engine Compatibility" },
    ];

    return (
        <section className="w-full bg-white mb-72">
            <div className="max-w-7xl mx-auto px-6">

                {/* Tabs Navigation */}
                <div className="flex justify-center border-b border-gray-200 mb-12">
                    <div className="flex gap-8">
                        {tabs.map((tab) => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                                className={cn(
                                    "pb-4 text-[28px] font-serif font-bold text-[#999999] transition-colors relative hover:text-gray-600",
                                    activeTab === tab.name && "text-black border-b-2 border-black -mb-px" // -mb-px to sit on top of the bottom border
                                )}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left Column: Text Content */}
                    <div className="space-y-6 font-satoshi">
                        {activeTab === "Overview" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-2">
                                        Beschrijving Remeha Avanta Ace 28C CW4 (80/80)
                                    </h2>
                                    <p className="font-semibold text-gray-900">
                                        Productinformatie
                                    </p>
                                </div>

                                <ul className="space-y-3">
                                    {[
                                        "Geschikt voor: Gemiddelde tot grotere huishoudens",
                                        "Woningtype: Tussen- of hoekwoning",
                                        "Gemiddeld douche- of keukengebruik of voor het vullen van een kleiner bad (100-120 liter)",
                                        "Cv-vermogen 50/30° C 6,3 – 26,1 kW",
                                        "Maximale tapcapaciteit bij 40°C 13,4 l/min"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed">
                                            <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {activeTab === "Description" && (
                            <div className="text-gray-600">
                                <p>Additional description content would go here. Matching the style of the overview tab.</p>
                            </div>
                        )}

                        {activeTab === "Compatibility" && (
                            <div className="text-gray-600">
                                <p>Engine compatibility information would go here.</p>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Image */}
                    <div className="relative bg-white border border-gray-100 rounded-xl p-8 flex items-center justify-center min-h-[400px]">
                        <img
                            src="/product.png"
                            alt="Product Overview"
                            className="w-full h-auto max-h-[350px] object-contain mix-blend-multiply"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}
