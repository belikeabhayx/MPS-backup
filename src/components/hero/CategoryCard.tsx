import Image from "next/image";
import { Button } from "../ui/button";

type Props = {
  title: string;
  description?: string;
  large?: boolean;
};

export default function CategoryCard({ title, description, large }: Props) {
  if (large) {
    return (
      <div className="relative rounded-lg bg-[#263586] text-white overflow-hidden shadow-lg w-full h-[223px]">
        {/* Decorative circle background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-[#1e2a6e]" />

        {/* Left engine image */}
        <Image
          src="/hero/engine.png"
          alt="Engine"
          className="absolute bottom-[-72px] left-[-75px]"
          width={300}
          height={140}
        />

        {/* Right engine image */}
        <Image
          src="/hero/engine.png"
          alt="Engine"
          className="absolute bottom-[-72px] right-[-85px]"
          width={300}
          height={140}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center px-6">
          <h3 className="text-xl lg:text-[32px] font-serif font-light mb-6">{title}</h3>

          <Button className="flex justify-between rounded-sm  items-center bg-white text-[#263586] px-6 py-2 font-medium hover:bg-slate-100 min-w-[170px]">
            Shop Now <span className="hidden lg:inline ml-2">→</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative rounded-lg bg-[#263586] text-white overflow-hidden shadow-lg h-[269px]">
      <div className="relative z-10 p-6 h-full flex flex-col">
        <h3 className="text-xl lg:text-[24px] xl:text-[32px] font-serif font-light mb-3">{title}</h3>

        {description && (
          <p className="text-sm mb-auto font-satoshi">{description}</p>
        )}

        <Button className="mt-4 w-full flex justify-between rounded-sm items-center bg-white text-indigo-700 px-4 py-2 font-medium hover:bg-slate-100">
          Shop Now <span>→</span>
        </Button>
      </div>

      <Image
        src="/hero/engine.png"
        alt="Engine"
        className="absolute top-[156px] md:top-[135px] lg:top-[156px] xl:top-[132px] left-[75px] md:left-[220px] lg:left-[75px] xl:left-[100px]"
        width={230}
        height={176}
      />
    </div>
  );
}
