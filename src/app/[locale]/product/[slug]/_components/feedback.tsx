'use client'
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface Feedback {
    id: number;
    rating: number;
    maxRating: number;
    content: string;
    author: string;
    isVerified: boolean;
    date: string;
}

interface FeedbackProps {
    dict?: any;
}

const Feedback = ({ dict }: FeedbackProps) => {
    const p = dict?.product;
    const swiperRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);

    const testimonials: Feedback[] = [
        {
            id: 1,
            rating: 5,
            maxRating: 5,
            content: "Lorem ipsum dolor sit amet consectetur. Auctor nec quis maecenas eu in. Pellentesque ut molestie amet gravida.",
            author: "MAT RAMAKERS",
            isVerified: true,
            date: "November 9, 2022"
        },
        {
            id: 2,
            rating: 5,
            maxRating: 5,
            content: "Lorem ipsum dolor sit amet consectetur. Auctor nec quis maecenas eu in. Pellentesque ut molestie amet gravida.",
            author: "MAT RAMAKERS",
            isVerified: true,
            date: "November 9, 2022"
        },
        {
            id: 3,
            rating: 5,
            maxRating: 5,
            content: "Lorem ipsum dolor sit amet consectetur. Auctor nec quis maecenas eu in. Pellentesque ut molestie amet gravida.",
            author: "MAT RAMAKERS",
            isVerified: true,
            date: "November 9, 2022"
        },
        {
            id: 4,
            rating: 4,
            maxRating: 5,
            content: "Lorem ipsum dolor sit amet consectetur. Auctor nec quis maecenas eu in. Pellentesque ut molestie amet gravida.",
            author: "MAT RAMAKERS",
            isVerified: true,
            date: "November 9, 2022"
        },
        {
            id: 5,
            rating: 5,
            maxRating: 5,
            content: "Lorem ipsum dolor sit amet consectetur. Auctor nec quis maecenas eu in. Pellentesque ut molestie amet gravida.",
            author: "MAT RAMAKERS",
            isVerified: true,
            date: "November 9, 2022"
        }
    ];

    useEffect(() => {
        if (swiperRef.current) {
            const swiper = new Swiper(swiperRef.current, {
                modules: [FreeMode],
                slidesPerView: 'auto',
                spaceBetween: 24,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 0.5,
                    momentumVelocityRatio: 0.5,
                },
                breakpoints: {
                    320: {
                        spaceBetween: 16,
                    },
                    768: {
                        spaceBetween: 20,
                    },
                    1024: {
                        spaceBetween: 24,
                    },
                },
                on: {
                    progress: (s) => {
                        setScrollProgress(s.progress);
                    },
                },
            });
            setSwiperInstance(swiper);

            return () => {
                swiper.destroy();
            };
        }
    }, []);

    const handleSliderMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
        setIsDraggingSlider(true);
        updateSlider(e.clientX);
    };

    const updateSlider = (clientX: number) => {
        if (!sliderTrackRef.current || !swiperInstance) return;
        const rect = sliderTrackRef.current.getBoundingClientRect();
        const percentage = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        swiperInstance.setProgress(percentage, 0);
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (isDraggingSlider) {
                e.preventDefault();
                updateSlider(e.clientX);
            }
        };

        const handleMouseUp = () => {
            setIsDraggingSlider(false);
        };

        if (isDraggingSlider) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDraggingSlider, swiperInstance]);

    const renderStars = (rating: number) => {
        return (
            <div className="flex gap-1">
                {[...Array(5)].map((_, index) => (
                    <svg
                        key={index}
                        className={`w-5 h-5 ${index < rating ? 'text-[#3E4C93] fill-current' : 'text-gray-300 fill-current'
                            }`}
                        viewBox="0 0 20 20"
                    >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                ))}
            </div>
        );
    };

    return (
        <div className="w-full md:py-16 py-10 px-4 md:px-6 xl:px-0 font-satoshi bg-white">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <h2 className="text-[24px] md:text-3xl lg:text-5xl font-serif text-black mb-3 leading-tight">
                            {p?.leaveFeedback || "Leave feedback"}
                        </h2>
                        <p className="text-gray-500 text-[14px] md:text-[14px] lg:text-[18px]">
                            {p?.snapshotDesc || "A snapshot of what ships daily from our warehouse."}
                        </p>
                    </div>
                    <Button variant="outline" className="w-[148.82px] h-[35px] md:w-auto md:h-auto rounded-md border-[#263586] text-[#263586] hover:bg-blue-50 px-0 py-0 md:px-6 md:py-5 text-[12px] md:text-base flex items-center justify-center">
                        {p?.submitFeedback || "Submit Feedback"} <ArrowRight className="ml-2 w-3 h-3 md:w-4 md:h-4" />
                    </Button>
                </div>

                {/* Swiper Carousel */}
                <div ref={swiperRef} className="swiper overflow-hidden pb-4!">
                    <div className="swiper-wrapper">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="swiper-slide"
                                style={{ width: '480px', maxWidth: '90vw' }}
                            >
                                <div className="bg-white rounded-[10px] p-6 md:p-8 border border-[#0000001A] flex flex-col justify-between w-[357px] md:w-[442px] h-[200px] md:h-[232px] hover:shadow-lg transition-shadow duration-300">
                                    {/* Top Rating */}
                                    <div className="flex items-center gap-3 mb-6">
                                        {renderStars(testimonial.rating)}
                                        <span className="text-sm font-medium text-black">{testimonial.rating}/{testimonial.maxRating}</span>
                                    </div>

                                    {/* Content */}
                                    <p className="text-[#000000] text-sm md:text-lg leading-relaxed mb-8 grow">
                                        {testimonial.content}
                                    </p>

                                    {/* Footer */}
                                    <div className="text-xs md:text-sm text-[#00000099] font-light mt-auto">
                                        {testimonial.author} {testimonial.isVerified && `(${p?.verifiedOwner || "verified owner"})`} {testimonial.date}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Slider Control */}
                <div
                    ref={sliderTrackRef}
                    className={`w-full max-w-[1024px] h-1.5 bg-gray-100 rounded-full mt-30 mx-auto overflow-hidden relative select-none hidden md:block ${isDraggingSlider ? 'cursor-grabbing' : 'cursor-grab'}`}
                    onMouseDown={handleSliderMouseDown}
                >
                    <div
                        className={`h-full bg-[#2e3b84]/20 w-1/2 rounded-full absolute top-0 left-0 hover:bg-[#2e3b84]/30 transition-colors ${isDraggingSlider ? 'bg-[#2e3b84]/40' : ''}`}
                        style={{
                            transform: `translateX(${scrollProgress * 100}%)`,
                            willChange: 'transform'
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export default Feedback;