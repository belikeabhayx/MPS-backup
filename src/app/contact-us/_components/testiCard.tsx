import React from 'react';
import { Star, ChevronRight } from 'lucide-react';

const TestiCard = () => {
    return (
        <div className="relative w-full max-w-[350px] md:max-w-[442px] h-auto lg:h-[232px] mx-auto lg:mx-0 mt-0 lg:-top-[150px] lg:left-[210px] px-4 md:px-0 hidden md:block">
            <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm">
                {/* Rating Section */}
                <div className="flex items-center gap-2 mb-6">
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className="w-5 h-5 fill-[#3b3c70] text-[#3b3c70]"
                            />
                        ))}
                    </div>
                    <span className="text-sm font-medium ml-1">5/5</span>
                </div>

                {/* Content Section */}
                <div className="mb-8">
                    <p className="text-lg text-gray-900 leading-relaxed font-normal">
                        Lorem ipsum dolor sit amet consectetur. <br />
                        Auctor nec quis maecenas eu in. <br />
                        Pellentesque ut molestie amet gravida.
                    </p>
                </div>

                {/* Footer Section */}
                <div className="text-gray-500 text-sm">
                    <span className="uppercase text-gray-700 font-medium">MAT RAMAKERS</span>
                    <span className="mx-1">(verified owner)</span>
                    <span>November 9, 2022</span>
                </div>
            </div>

            {/* Navigation Arrow */}
            <button
                className="absolute -right-6 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full w-12 h-12 hidden md:flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors cursor-pointer text-gray-900"
                aria-label="Next styling"
            >
                <ChevronRight className="w-6 h-6" />
            </button>
        </div>
    );
};

export default TestiCard;