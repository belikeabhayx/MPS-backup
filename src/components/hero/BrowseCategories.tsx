export default function BrowseCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 pb-16">
      <div className="bg-indigo-100 rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center">
        <div>
          <p className="text-xs uppercase tracking-widest text-indigo-700">
            Category Overview
          </p>
          <h2 className="text-2xl font-semibold mt-1">
            Browse all categories
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            From complete engines to the smallest gasket — explore every category in our webshop.
          </p>
        </div>

        <button className="mt-4 md:mt-0 bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-800">
          Browse all →
        </button>
      </div>
    </section>
  );
}
