import { Star } from 'lucide-react';
import { SanitizedHTML } from '@/components/common/SanitizedHTML';

interface ReviewProps {
    extraDescription?: string;
}

const Review = ({ extraDescription }: ReviewProps) => {
    if (!extraDescription) return null;

    return (
        <div className="w-full bg-white py-12 hidden md:block">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-row gap-8 md:gap-16 items-center justify-between">

                    {/* Left Column: Rating Summary */}
                    <div className="w-auto flex flex-col items-start shrink-0">
                        <div className="text-6xl md:text-7xl font-medium tracking-tight text-black mb-2 font-satoshi">
                            4.5/5
                        </div>
                        <div className="flex gap-1 mb-3">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    className="w-6 h-6 fill-[#E7A542] text-[#E7A542]"
                                />
                            ))}
                        </div>
                        <div className="text-lg text-gray-800 font-satoshi tracking-tight">
                            Out of 1,000+ reviews
                        </div>
                    </div>

                    {/* Right Column: Review Text */}
                    <div className="flex-1 text-[#00000099] text-base font-satoshi font-medium max-w-[892px]">
                        <SanitizedHTML 
                            content={extraDescription} 
                            className="space-y-6"
                        />
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Review;
