import PartsFinder from "./PartsFinder";
import CategoryCard from "./CategoryCard";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row justify-center gap-3">
        {/* Left Cards */}
        <div className="relative rounded-lg overflow-hidden shadow-lg w-full min-h-[506px] lg:flex-[3] xl:flex-none xl:w-[747px] lg:h-[506px] shrink-0">
          <Image
            src="/hero/right.avif"
            alt="Warehouse"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          <div className="relative z-10 bg-black/40 p-4 h-full flex flex-col justify-between">
            <div>
              <p className="text-xs md:text-sm tracking-widest text-white uppercase font-satoshi font-bold mt-4">
                Marine Part System
              </p>
              <h1 className="text-[24px] md:text-[40px] font-bold text-white mt-2 font-serif mb-5 lg:mb-0">
                Built to keep you running!
              </h1>
            </div>

            <PartsFinder />
          </div>
        </div>

        {/* Right Cards */}
        <div className="flex flex-col gap-[14px] w-full lg:flex-[2] xl:flex-none xl:w-[486px]">
          <div className="flex flex-row gap-3 w-full">
            <div className="flex-1 min-w-0">
              <CategoryCard
                title="Engine Parts"
                description="All core components around your marine engine: cooling, exhaust, fuel, gaskets and more."
                href="/product-category/engine-parts"
              />
            </div>

            <div className="flex-1 min-w-0">
              <CategoryCard
                title="Service Parts"
                description="All core components around your marine engine: cooling, exhaust, fuel, gaskets and more."
                href="/product-category/engine-service-parts"
              />
            </div>
          </div>

          <CategoryCard title="Engine" large href="/product-category/engines" />
        </div>
      </div>
    </section>
  );
}
