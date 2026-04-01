import { getDictionary } from '@/lib/i18n/getDictionary';

export const MapSection = async ({ lang }: { lang: string }) => {
    const dict = await getDictionary(lang);
    
    return (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {/* Main Address */}
                <div className="flex flex-col gap-5 md:gap-6">
                    <h2 className="text-[#2A2E88] font-serif text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-medium tracking-tight">
                        {dict.contactUs.info.mainAddress}
                    </h2>
                    <div className="w-full h-[260px] sm:h-[300px] md:h-[340px] lg:h-[400px] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight={0}
                            marginWidth={0}
                            src="https://www.openstreetmap.org/export/embed.html?bbox=5.60,53.25,5.70,53.30&amp;layer=mapnik&amp;marker=53.279,5.66"
                            title="Main Address Map"
                            className="w-full h-full"
                        />
                    </div>
                </div>

                {/* Return Address */}
                <div className="flex flex-col gap-5 md:gap-6">
                    <h2 className="text-[#2A2E88] font-serif text-3xl sm:text-4xl md:text-4xl lg:text-5xl font-medium tracking-tight">
                        {dict.contactUs.info.returnAddress}
                    </h2>
                    <div className="w-full h-[260px] sm:h-[300px] md:h-[340px] lg:h-[400px] bg-gray-100 rounded-lg overflow-hidden relative border border-gray-200 shadow-sm">
                        <iframe
                            width="100%"
                            height="100%"
                            frameBorder="0"
                            scrolling="no"
                            marginHeight={0}
                            marginWidth={0}
                            src="https://www.openstreetmap.org/export/embed.html?bbox=5.60,53.25,5.70,53.30&amp;layer=mapnik&amp;marker=53.279,5.66"
                            title="Return Address Map"
                            className="w-full h-full"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};