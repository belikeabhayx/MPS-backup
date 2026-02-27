import { Loader2 } from 'lucide-react';

export default function Loading() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-10 h-10 animate-spin text-[#263586]" />
                <p className="text-gray-600 font-satoshi">Loading...</p>
            </div>
        </div>
    );
}
