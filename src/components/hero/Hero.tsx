import PartsFinder from "./PartsFinder";
import CategoryCard from "./CategoryCard";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row justify-center gap-3">
        {/* Left Cards */}
        <div className="relative rounded-lg overflow-hidden shadow-lg w-[747px] h-[506px] shrink-0">
          <Image
            src="/hero/right.jpg"
            alt="Warehouse"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          <div className="relative z-10 bg-black/40 p-4 h-full flex flex-col justify-between">
            <div>
              <p className="text-sm tracking-widest text-white uppercase font-satoshi font-bold mt-4">
                Marine Part System
              </p>
              <h1 className="text-4xl font-bold text-white mt-2 font-serif">
                Built to keep you running!
              </h1>
            </div>

            <PartsFinder />
          </div>
        </div>

        {/* Right Cards */}
        <div className="flex flex-col gap-[14px] w-[486px]">
          <div className="flex flex-row gap-3">
            <CategoryCard
              title="Engine Parts"
              description="All core components around your marine engine: cooling, exhaust, fuel, gaskets and more."
            />

            <CategoryCard
              title="Service Parts"
              description="All core components around your marine engine: cooling, exhaust, fuel, gaskets and more."
            />
          </div>

          <CategoryCard title="Engine" large />
        </div>
      </div>
    </section>
  );
}
