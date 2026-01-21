import { ArrowRight } from "lucide-react";

export default function BrowseCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 pb-16">
      <div className="relative w-full overflow-hidden rounded-[7px] bg-[linear-gradient(135deg,#DBEAFE_0%,#BFDBFE_100%)] shadow-[0px_4px_35px_0px_#26358640] flex flex-row items-center justify-between h-auto py-5 md:py-0 md:h-[121px]">

        {/* Decorative Circle */}
        <div
          className="absolute rounded-full bg-[#263678] pointer-events-none hidden md:block"
          style={{
            width: "480px",
            height: "480px",
            top: "-179px",
            left: "860px",
            transform: "rotate(0deg)",
            opacity: 1,
          }}
        />

        {/* Left Content */}
        <div className="relative z-10 pl-5 pr-2 py-0 md:pl-12 md:py-0 h-full flex flex-col justify-center max-w-2xl flex-1">
          <p className="hidden md:block text-xs font-semibold font-sans uppercase tracking-widest text-[#5D6879] mb-2">
            Category Overview
          </p>
          <h2 className="text-[18px] leading-snug md:text-2xl font-bold font-satoshi text-[#111827] mb-0 md:mb-2">
            Browse all categories
          </h2>
          <p className="hidden md:block text-sm font-satoshi text-[#4B5563]">
            From complete engines to the smallest gasket — explore every category in our webshop.
          </p>
        </div>

        {/* Right Content (Button) */}
        <div className="relative z-10 pr-4 pl-2 md:pr-12 h-full flex items-center justify-center md:items-center">
          <button className="group bg-white text-[#263678] px-4 py-2.5 md:px-6 md:py-3 rounded-lg font-semibold text-xs md:text-sm flex items-center gap-2 md:gap-3 shadow-sm hover:bg-gray-50 transition-all cursor-pointer font-satoshi whitespace-nowrap">
            Browse all
            <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}
