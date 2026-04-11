"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { SanitizedHTML } from "@/components/common/SanitizedHTML";

interface OverviewProps {
    product: {
        description?: string;
        title: string;
        images?: string[];
        attributes?: Array<{
            name: string;
            taxonomy?: string;
            terms: Array<{ name: string }>;
        }>;
    };
    dict?: any;
}

export default function Overview({ product, dict }: OverviewProps) {
    const [activeTab, setActiveTab] = useState("Overview");
    const p = dict?.product;

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const handleTrigger = () => {
            const el = document.getElementById("overview-description");
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
                // Clear existing timeout if any
                if (timeoutId) clearTimeout(timeoutId);
                // Wait for the scroll to finish before switching the tab
                timeoutId = setTimeout(() => setActiveTab("Description"), 700);
            }
        };

        const handleHashChange = () => {
            if (window.location.hash === "#overview-description") {
                handleTrigger();
            }
        };

        const handleGlobalClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const anchor = target.closest("a");
            if (anchor && anchor.getAttribute("href") === "#overview-description") {
                // If it's already the current hash, the hashchange event won't fire,
                // so we manually trigger the tab switch.
                handleTrigger();
            }
        };

        // Check on initial load
        handleHashChange();

        // Listen for hash changes
        window.addEventListener("hashchange", handleHashChange);
        // Listen for clicks to handle repeated clicks on the same hash
        window.addEventListener("click", handleGlobalClick);

        return () => {
            window.removeEventListener("hashchange", handleHashChange);
            window.removeEventListener("click", handleGlobalClick);
            if (timeoutId) clearTimeout(timeoutId);
        };
    }, []);

    const isEngineAttr = (attr: { name: string; taxonomy?: string }) => {
        if (attr.taxonomy && (attr.taxonomy === 'pa_model' || attr.taxonomy === 'pa_engine')) {
            return true;
        }
        const lowerName = attr.name?.trim().toLowerCase();
        return lowerName === 'model' || lowerName === 'engine' || lowerName === 'models' || lowerName === 'engines';
    };

    const hasEngineAttrs = product.attributes?.some(isEngineAttr) || false;

    const tabs = [
        { name: "Overview", label: p?.overview || "Overview" },
        { name: "Description", label: p?.description || "Description" },
    ];
    if (hasEngineAttrs) {
        tabs.push({ name: "Compatibility", label: p?.engineCompatibility || "Engine Compatibility" });
    }

    return (
        <section id="overview-description" className="w-full bg-white mb-5">
            <div className="max-w-7xl mx-auto md:px-6 xl:px-0">
                {/* Tabs Navigation */}
                <div className="flex justify-start md:justify-center border-b border-gray-200 mb-8 md:mb-12">
                    <div className="flex gap-6 md:gap-8 px-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.name}
                                onClick={() => setActiveTab(tab.name)}
                               className={cn(
    "pb-3 md:pb-4 md:text-[28px] font-serif font-bold transition-colors relative hover:text-gray-600 md:whitespace-nowrap md:shrink-0",
    activeTab === tab.name
        ? "text-lg text-black border-b-2 border-black -mb-px"
        : "text-sm text-[#999999]"
)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">

                    {/* Left Column: Text Content */}
                    <div className="space-y-6 font-satoshi p-6 md:p-0">
                        <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}.tab-fadein{animation:fadeInUp 0.4s ease both}`}</style>
                        {activeTab === "Overview" && (
                            <div className="space-y-6 tab-fadein">
                                <div>
                                    <SanitizedHTML
                                        tag="h2"
                                        className="text-xl font-bold text-gray-900 mb-2"
                                        content={product.title}
                                    />
                                    <p className="font-semibold text-gray-900">
                                        {p?.productInformation || "Product Information"}
                                    </p>
                                </div>

                                {product.attributes && product.attributes.filter(attr => !isEngineAttr(attr)).length > 0 ? (
                                    <ul className="space-y-3">
                                        {product.attributes.filter(attr => !isEngineAttr(attr)).map((attr, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed">
                                                <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                                                <SanitizedHTML
                                                    tag="span"
                                                    className="font-bold mr-1"
                                                    content={`${attr.name}:`}
                                                />
                                                <SanitizedHTML tag="span" content={attr.terms.map(t => t.name).join(", ")} />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-gray-600">{p?.noAttributes || "No specific attributes available."}</p>
                                )}
                            </div>
                        )}

                        {activeTab === "Description" && (
                            <SanitizedHTML
                                className="text-gray-600 leading-relaxed tab-fadein"
                                content={product.description || `<p>${p?.noDescription || 'No description available.'}</p>`}
                            />
                        )}

                        {activeTab === "Compatibility" && (
                            <div className="text-gray-600 tab-fadein">
                                {product.attributes && product.attributes.some(isEngineAttr) ? (
                                    <ul className="space-y-3">
                                        {product.attributes.filter(isEngineAttr).map((attr, i) => (
                                            <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed">
                                                <span className="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0" />
                                                <SanitizedHTML
                                                    tag="span"
                                                    className="font-bold mr-1"
                                                    content={`${attr.name}:`}
                                                />
                                                <SanitizedHTML tag="span" content={attr.terms.map(t => t.name).join(", ")} />
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p>{p?.compatibilityInfo || "Please check the description or contact us for detailed engine compatibility information."}</p>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Image */}
                    <div className="relative bg-white border border-[#0000000D] m-6 md:m-0 p-6 md:p-8 flex items-center justify-center min-h-[300px] md:min-h-[400px]">
                        <img
                            src={product.images?.[0] || "/product.png"}
                            alt={product.title || "Product Overview"}
                            className="w-full h-auto max-h-[250px] md:max-h-[350px] object-contain mix-blend-multiply"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}
