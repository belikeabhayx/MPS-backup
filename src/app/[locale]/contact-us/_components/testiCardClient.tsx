"use client";

import React, { useState } from 'react';
import { Star, ChevronRight } from 'lucide-react';
import type { ReviewResult } from '@/lib/api/reviews';

interface TestiCardClientProps {
    reviews: ReviewResult[];
}

const TestiCardClient = ({ reviews }: TestiCardClientProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!reviews || reviews.length === 0) return null;

    const review = reviews[currentIndex];

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    };

    return (
        <div className="relative w-full max-w-[350px] md:max-w-[260px] lg:max-w-[442px] h-auto md:h-[180px] lg:h-[232px] mx-auto lg:mx-0 mt-0 md:-top-[100px] lg:-top-[150px] md:left-[-192px] lg:left-[32px] xl:-top-[150px] xl:left-[134px] px-4 md:px-0 hidden md:block md:mb-0 lg:mb-0">
            <div className="bg-white border border-gray-200 rounded-xl p-8 md:p-5 lg:p-8 shadow-sm">
                {/* Rating Section */}
                <div className="flex items-center gap-2 md:gap-1 lg:gap-2 mb-6 md:mb-3 lg:mb-6">
                    <div className="flex gap-1 md:gap-[2px] lg:gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-5 h-5 md:w-3.5 md:h-3.5 lg:w-5 lg:h-5 ${review.rating >= star
                                    ? "fill-[#3b3c70] text-[#3b3c70]"
                                    : "fill-gray-200 text-gray-200"
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="text-sm md:text-xs lg:text-sm font-medium ml-1">{review.rating}/5</span>
                </div>

                {/* Content Section */}
                <div className="mb-6 md:mb-4 lg:mb-8">
                    <p className="text-base md:text-[13px] lg:text-lg text-gray-900 leading-relaxed font-normal line-clamp-3">
                        {review.content}
                    </p>
                </div>

                {/* Footer Section */}
                <div className="text-gray-500 text-sm md:text-[11px] lg:text-sm md:mt-4 lg:mt-0">
                    <span className="uppercase text-gray-700 font-medium whitespace-nowrap overflow-hidden text-ellipsis inline-block max-w-[150px] md:max-w-[100px] lg:max-w-[150px] align-bottom">
                        {review.author}
                    </span>
                    {review.verified && <span className="mx-1">(verified owner)</span>}
                    <span>{review.date}</span>
                </div>
            </div>

            {/* Navigation Arrow */}
            {reviews.length > 1 && (
                <button
                    onClick={handleNext}
                    className="absolute -right-6 md:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 bg-white border border-gray-200 rounded-full w-12 h-12 md:w-8 md:h-8 lg:w-12 lg:h-12 hidden md:flex items-center justify-center shadow-sm hover:bg-gray-50 transition-colors cursor-pointer text-gray-900 z-10"
                    aria-label="Next review"
                >
                    <ChevronRight className="w-6 h-6 md:w-4 md:h-4 lg:w-6 lg:h-6" />
                </button>
            )}
        </div>
    );
};

export default TestiCardClient;
