'use client'
import React, { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Swiper from 'swiper';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

interface Testimonial {
    id: number;
    rating: number;
    title: string;
    content: string;
    author: string;
    authorRole: string;
    avatar: string;
}

const TestimonialCarousel: React.FC = () => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);

    const testimonials: Testimonial[] = [
        {
            id: 1,
            rating: 5,
            title: "Excellent",
            content: "Fastest delivery I've ever experienced! Placed my order Thursday lunchtime, had the motor mounts in my hands 10:15 ...Very fast delivery and clear communication.",
            author: "Patrick",
            authorRole: "Volvo Penta owner",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
        },
        {
            id: 2,
            rating: 5,
            title: "Excellent",
            content: "Fastest delivery I've ever experienced! Placed my order Thursday lunchtime, had the motor mounts in my hands 10:15 ...Very fast delivery and clear communication.",
            author: "Patrick",
            authorRole: "Volvo Penta owner",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
        },
        {
            id: 3,
            rating: 4,
            title: "Excellent",
            content: "Fastest delivery I've ever experienced! Placed my order Thursday lunchtime, had the motor mounts in my hands 10:15 ...Very fast delivery and clear communication.",
            author: "Patrick",
            authorRole: "Volvo Penta owner",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop"
        },
        {
            id: 4,
            rating: 5,
            title: "Outstanding Service",
            content: "The quality of products and speed of service exceeded my expectations. Will definitely order again!",
            author: "Sarah",
            authorRole: "Marine Equipment Specialist",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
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
                        className={`w-6 h-6 ${index < rating ? 'text-blue-600 fill-current' : 'text-gray-300 fill-current'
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
        <div className="w-full py-16 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-5xl font-serif mb-4">
                        Our customers
                        <br />
                        are satisfied
                    </h2>
                    <div className="flex items-center justify-center gap-2 text-[#00000099] font-satoshi text-sm md:text-base">
                        <span>Customers rate us with</span>
                        <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            ))}
                        </div>
                    </div>
                    <p className="mt-1 text-sm md:text-base text-[#00000099]">4.8 / 5 based on hundreds of reviews.</p>
                </div>

                {/* Swiper Carousel */}
                <div ref={swiperRef} className="swiper overflow-visible pb-14">
                    <div className="swiper-wrapper">
                        {testimonials.map((testimonial) => (
                            <div
                                key={testimonial.id}
                                className="swiper-slide w-[calc(90vw-32px)]! sm:w-[500px]!"
                            >
                                <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow w-full max-w-[502px] h-[296px] border border-[#0000000D] flex flex-col justify-between">
                                    <h3 className="text-xl md:text-2xl font-medium text-[#263586] mb-4 font-satoshi">
                                        {testimonial.title}
                                    </h3>
                                    <p className="text-[#000000] mb-8 leading-relaxed h-[120px] font-satoshi text-sm md:text-base">
                                        Fastest delivery I&apos;ve ever experienced! Placed my order
                                        Thursday lunchtime, had the motor mounts in my hands
                                        {testimonial.content.includes('10:16') ? '10:16' : '10:15'}
                                        ...Very fast delivery and clear communication.
                                    </p>

                                    <div className="flex items-center gap-4 mb-5">
                                        <div className="relative w-12 md:w-16 h-12 md:h-16 shrink-0">
                                            <Image
                                                src={testimonial.avatar}
                                                alt={testimonial.author}
                                                fill
                                                className="rounded-full object-cover"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            {renderStars(testimonial.rating)}
                                            <p className="mt-2 text-[#263586]">
                                                <span className="font-semibold">{testimonial.author}</span>
                                                <span className="text-gray-400"> • {testimonial.authorRole}</span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Slider Control */}
                <div
                    ref={sliderTrackRef}
                    className={`w-full max-w-[1024px] h-1.5 bg-gray-100 rounded-full mt-8 mx-auto overflow-hidden relative select-none ${isDraggingSlider ? 'cursor-grabbing' : 'cursor-grab'}`}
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

export default TestimonialCarousel;