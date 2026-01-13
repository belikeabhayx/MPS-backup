import { Button } from "../ui/button";

type Props = {
  title: string;
  description?: string;
  large?: boolean;
};

export default function CategoryCard({ title, description, large }: Props) {
  return (
    <div
      className={`relative rounded-lg bg-[#263586] text-white overflow-hidden shadow-lg ${
        large ? "w-[502px] h-[220px]" : "w-[244px] h-[269px]"
      }`}
    >
      <div className="relative z-10 p-6 h-full flex flex-col">
        <h3 className="text-[32px] font-semibold mb-3">{title}</h3>

        {description && (
          <p className="text-sm text-white/80 mb-auto">{description}</p>
        )}

        <Button className="mt-4 w-full flex justify-between items-center bg-white text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-100">
          Shop Now <span>→</span>
        </Button>
      </div>

      <img
        src="/hero/engine.png"
        alt="Engine"
        className="absolute h-[176px] w-[230px] top-[124px] left-[100px] opacity-90"
      />
    </div>
  );
}
