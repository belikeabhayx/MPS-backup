import Image from 'next/image';
import React from 'react';
import Link from 'next/link';
import { getLanguage } from '@/lib/api/language';
import { getDictionary } from '@/lib/i18n/getDictionary';

const Check = async () => {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    return (
        <div className="w-full max-w-7xl mx-auto px-4 md:px-8 mt-16 -mb-24 md:my-16 relative z-10">
            <div className="w-full md:h-[286px] bg-[#F57C00] rounded-[20px] p-6 md:px-12 md:py-0 flex flex-col md:flex-row items-center gap-8 md:gap-12 overflow-hidden">
                {/* Image Section */}
                <div className="relative w-full md:w-auto h-auto md:h-full flex-shrink-0 flex items-center justify-center md:justify-start py-6 md:py-0">
                    <div className="w-[233px] h-[233px] relative overflow-hidden rounded-[20px]">
                        <Image
                            src="/fac.jpg"
                            alt="Warehouse assortment"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div className="w-full flex flex-col gap-4 text-left justify-center md:h-full py-6 md:py-0">
                    <h2 className="text-2xl lg:text-5xl font-serif text-[#1A1A1A] pr-4 text-center md:text-left">
                        {dict?.contactUs?.checkAssortment?.title || "Check our assortment"}
                    </h2>
                    <p className="text-[#1A1A1A] text-base lg:text-lg max-w-[600px] line-clamp-3 md:line-clamp-none text-center md:text-left">
                        {dict?.contactUs?.checkAssortment?.description || "Lorem ipsum dolor sit amet consectetur..."}
                    </p>

                    <div className="flex flex-row gap-4 mt-[25px]">
                        <a href="tel:+31682439981" className="bg-[#2B3B81] text-white px-6 py-2.5 rounded-lg font-medium text-center hover:bg-[#202d63] transition-colors flex-1 sm:flex-none min-w-0 sm:min-w-[140px]">
                            {dict?.contactUs?.checkAssortment?.button1 || "Get in touch"}
                        </a>
                        <a href="mailto:info@marinepartsystem.com" className="bg-white text-[#2B3B81] px-6 py-2.5 rounded-lg font-medium text-center hover:bg-gray-50 transition-colors flex-1 sm:flex-none min-w-0 sm:min-w-[140px]">
                            {dict?.contactUs?.checkAssortment?.button2 || "Reach out"}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Check;