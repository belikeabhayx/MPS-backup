"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ValueItem {
  id: string;
  title: string;
  description: string;
}

interface InventoryClientProps {
  values: ValueItem[];
  dict?: {
    home?: {
      inventory?: {
        values?: string;
        titles?: string[];
      };
    };
  };
}

export default function InventoryClient({ values, dict }: InventoryClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <>
      {/* Left Side */}
      <div className="relative w-full lg:w-1/2 bg-neutral-900 overflow-hidden min-h-[500px] lg:min-h-full rounded-2xl">
        {/* Background Image */}
        <Image
          src="/hero/right.webp"
          alt="Warehouse Background"
          height={492}
          width={717}
          className="opacity-40 absolute inset-0 w-full h-full object-cover rounded-2xl"
          priority
        />

        <div className="relative z-10 h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16">
          <span className="text-md font-bold tracking-[0.2em] text-white uppercase mb-8 md:mb-12 font-satoshi">
            {dict?.home?.inventory?.values || "Our Values"}
          </span>
          <div className="flex flex-col gap-6 md:gap-8">
            {values.map((item, index) => (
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
                      : "text-[24px] text-white/30 group-hover:text-white/50",
                  )}
                >
                  {dict?.home?.inventory?.titles?.[index] || item.title}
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
            {values[activeIndex].id}
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-noto-serif),serif] text-neutral-900 mb-8 leading-tight">
            {dict?.home?.inventory?.titles?.[activeIndex] || values[activeIndex].title}
          </h3>
          <p className="text-neutral-500 text-lg md:text-2xl font-satoshi">
            {values[activeIndex].description}
          </p>
        </div>
      </div>
    </>
  );
}
