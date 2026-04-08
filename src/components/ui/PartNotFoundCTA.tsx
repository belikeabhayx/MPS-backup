'use client';

import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useParams } from 'next/navigation';

interface Dictionary {
    partNotFound?: {
        title?: string;
        description?: string;
        getInTouch?: string;
    };
}

interface PartNotFoundCTAProps {
    className?: string;
}

export function PartNotFoundCTA({ className }: PartNotFoundCTAProps) {
    const params = useParams();
    const lang = (params?.locale as string) || 'en';
    const [dict, setDict] = useState<Dictionary>({});

    useEffect(() => {
        import(`@/locales/${lang}.json`).then((mod) => setDict(mod.default));
    }, [lang]);

    const t = dict?.partNotFound;

    return (
        <div className={cn("bg-[#FF9900] rounded-xl p-8 text-white flex flex-col items-center text-center space-y-6 w-[241px] h-[240px]", className)}>
            <h3 className="text-2xl font-medium font-serif">{t?.title || "Part not found?"}</h3>
            <p className="text-base text-white font-satoshi font-medium">
                {t?.description || "Can't find a part? We are happy to help you!"}
            </p>
            <Button
                asChild
                className="w-full bg-[#263586] hover:bg-[#2D3748] text-white rounded-md py-6 text-base font-medium font-satoshi"
            >
                <a href="tel:+31682439981">
                    {t?.getInTouch || "Get in touch"}
                </a>
            </Button>
        </div>
    );
}
