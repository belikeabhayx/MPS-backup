type Props = {
  title: string;
  description?: string;
  large?: boolean;
};

export default function CategoryCard({ title, description, large }: Props) {
  return (
    <div
      className={`relative rounded-2xl bg-indigo-700 text-white overflow-hidden p-6 shadow-lg ${
        large ? "w-[502px] h-[220px]" : "w-[244px] h-[269px]"
      }`}
    >
      <div className="relative z-10">
        <h3 className="text-2xl font-semibold">{title}</h3>

        {description && (
          <p className="text-sm text-white/80 mt-2">{description}</p>
        )}

        <button className="mt-4 inline-flex items-center gap-2 bg-white text-indigo-700 px-4 py-2 rounded-lg font-medium hover:bg-slate-100">
          Shop Now →
        </button>
      </div>

      <img
        src="/engine.png"
        alt="Engine"
        className="absolute bottom-0 right-0 w-32 opacity-90"
      />
    </div>
  );
}
