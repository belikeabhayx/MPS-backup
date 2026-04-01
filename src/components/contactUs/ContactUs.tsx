'use client';

import Image from 'next/image'
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { SanitizedHTML } from '@/components/common/SanitizedHTML';

interface Dictionary {
    contactUs?: {
        haveQuestion?: string;
        about?: string;
        pleaseContact?: string;
        getInTouch?: string;
        reachOut?: string;
    };
}

interface ContactUsProps {
    productName: string;
}

const ContactUs = ({ productName }: ContactUsProps) => {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.contactUs;

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-6 xl:px-0 max-w-7xl mb-16 md:mb-20">
            
            {/* Main Wrapper */}
            <div className="bg-[#F7F8FB] rounded-2xl md:rounded-[2rem] p-6 sm:p-8 md:p-12 
                flex flex-col xl:flex-row 
                items-center xl:items-center 
                justify-between 
                gap-8 xl:gap-12 
                w-full mx-auto min-h-[286px]"
            >

                {/* Left Section (Image + Text) */}
                <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 text-center sm:text-left w-full xl:w-auto">
                    
                    {/* Image */}
                    <div className="shrink-0 relative w-32 h-32 sm:w-40 sm:h-40 md:w-[233px] md:h-[233px]">
                        <div className="w-full h-full rounded-full overflow-hidden relative">
                            <Image 
                                src="/footer/pic.avif" 
                                alt="Support" 
                                fill 
                                className="object-cover" 
                            />
                        </div>
                    </div>

                    {/* Text */}
                    <div className="space-y-2 max-w-full sm:max-w-md md:max-w-lg">
                        <SanitizedHTML 
                            tag="h2"
                            className="text-2xl sm:text-3xl md:text-4xl font-serif text-[#1E2548] leading-[1.3] md:leading-[1.2]"
                            content={`${t?.haveQuestion || "Have a question about"} 
                                <br class="hidden sm:block" /> 
                                ${productName}? 
                                <br class="hidden sm:block" /> 
                                ${t?.pleaseContact || "Please contact us"}`}
                        />
                    </div>
                </div>

                {/* Buttons Section (NOW BELOW on lg) */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 
                    items-center xl:items-center 
                    justify-center 
                    font-satoshi 
                    w-full xl:w-auto 
                    mt-2 xl:mt-0"
                >
                    <a 
                        href="tel:+31682439981" 
                        className="w-full sm:w-auto sm:flex-1 xl:flex-none 
                        bg-[#263586] text-white 
                        px-6 md:px-8 py-3 
                        rounded-lg font-medium 
                        hover:bg-blue-900 transition-colors 
                        whitespace-nowrap text-center"
                    >
                        {t?.getInTouch || "Get in touch"}
                    </a>

                    <a 
                        href="mailto:info@marinepartsystem.com" 
                        className="w-full sm:w-auto sm:flex-1 xl:flex-none 
                        bg-transparent border border-[#263586] text-[#263586] 
                        px-6 md:px-8 py-3 
                        rounded-lg font-medium 
                        hover:bg-blue-50 transition-colors 
                        whitespace-nowrap text-center"
                    >
                        {t?.reachOut || "Reach out"}
                    </a>
                </div>

            </div>
        </div>
    )
}

export default ContactUs;