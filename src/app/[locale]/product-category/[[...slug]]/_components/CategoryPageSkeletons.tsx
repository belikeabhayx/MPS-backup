export function SidebarSkeleton() {
    return (
        <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
                <div key={i} className="border border-slate-200 rounded-[10px] p-5">
                    <div className="h-5 w-1/2 bg-gray-200 animate-pulse rounded mb-4" />
                    <div className="space-y-4">
                        {[...Array(5)].map((_, j) => (
                            <div key={j} className="flex items-center gap-3">
                                <div className="h-5 w-5 bg-gray-200 animate-pulse rounded" />
                                <div className="h-4 w-3/4 bg-gray-100 animate-pulse rounded" />
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ProductGridSkeleton() {
    return (
        <div>
            {/* Sort Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div className="h-5 w-48 bg-gray-200 animate-pulse rounded" />
                <div className="h-[42px] w-[200px] bg-gray-100 border border-gray-200 animate-pulse rounded-full" />
            </div>

            {/* Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-6">
                {[...Array(12)].map((_, i) => (
                    <div key={i} className="flex flex-col border border-gray-100 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
                        <div className="aspect-4/3 bg-gray-100 animate-pulse w-full" />
                        <div className="p-4 flex flex-col gap-2">
                            <div className="h-3 w-1/3 bg-slate-200 animate-pulse rounded mb-1" />
                            <div className="h-5 w-full bg-slate-200 animate-pulse rounded" />
                            <div className="h-5 w-2/3 bg-slate-200 animate-pulse rounded" />
                            <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                                <div className="h-6 w-20 bg-slate-200 animate-pulse rounded" />
                                <div className="h-10 w-10 bg-slate-200 animate-pulse rounded-full" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 flex justify-center gap-2">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-10 w-10 bg-gray-100 animate-pulse rounded-lg" />
                ))}
            </div>
        </div>
    );
}
