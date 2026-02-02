import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PartNotFoundCTAProps {
    className?: string;
}

export function PartNotFoundCTA({ className }: PartNotFoundCTAProps) {
    return (
        <div className={cn("bg-[#FF9900] rounded-xl p-8 text-white flex flex-col items-center text-center space-y-6 w-[241px] h-[240px]", className)}>
            <h3 className="text-2xl font-medium font-serif">Part not found?</h3>
            <p className="text-base text-white font-satoshi font-medium">
                Can&apos;t find a part? We are happy to help you!
            </p>
            <Button
                className="w-full bg-[#263586] hover:bg-[#2D3748] text-white rounded-md py-6 text-base font-medium font-satoshi"
            >
                Get in touch
            </Button>
        </div>
    );
}
