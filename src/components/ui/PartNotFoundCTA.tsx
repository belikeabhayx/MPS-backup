import React from 'react';
import { Button } from '@/components/ui/button';

export function PartNotFoundCTA() {
    return (
        <div className="bg-[#EFA045] rounded-xl p-8 text-white flex flex-col items-center text-center space-y-6">
            <h3 className="text-2xl font-bold font-satoshi">Part not found?</h3>
            <p className="text-base text-white/90">
                Can&apos;t find a part? We are happy to help you!
            </p>
            <Button
                className="w-full bg-[#1A202C] hover:bg-[#2D3748] text-white rounded-md py-6 text-base font-medium"
            >
                Get in touch
            </Button>
        </div>
    );
}
