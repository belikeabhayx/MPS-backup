'use client'
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';

interface BlogPost {
    id: number;
    title: string;
    image: string;
}

const BlogCarousel: React.FC = () => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);

    const blogPosts: BlogPost[] = [
        {
            id: 1,
            title: "Should I Maintain My Marine Engine Even if I Rarely Use It?",
            image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&h=600&fit=crop"
        },
        {
            id: 2,
            title: "How to Find the Part You Need for Your Volvo Penta",
            image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop"
        },
        {
            id: 3,
            title: "Volvo Penta D2 Series Maintenance & Common Faults",
            image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop"
        },
        {
            id: 4,
            title: "Understanding Your Volvo Penta Engine's Cooling System",
            image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&h=600&fit=crop"
        }
    ];

    useEffect(() => {
        if (swiperRef.current) {
            const swiper = new Swiper(swiperRef.current, {
                modules: [FreeMode],
                slidesPerView: 'auto',
                spaceBetween: 32,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 0.5,
                    momentumVelocityRatio: 0.5,
                },
                breakpoints: {
                    320: {
                        spaceBetween: 24,
                    },
                    768: {
                        spaceBetween: 32,
                    },
                    1024: {
                        spaceBetween: 60,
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

    return (
        <div className="w-full bg-white px-4 mb-[350px] md:mb-72">
            <div className="max-w-7xl mx-auto pb-16">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-[24px] md:text-[64px] font-serif text-[#000000]">Blogs</h2>
                </div>

                {/* Swiper Carousel */}
                <div ref={swiperRef} className="swiper overflow-hidden">
                    <div className="swiper-wrapper">
                        {blogPosts.map((post) => (
                            <div
                                key={post.id}
                                className="swiper-slide max-md:!w-[233px]"
                                style={{ width: '373px', maxWidth: '90vw' }}
                            >
                                <div className="group cursor-pointer h-full">
                                    <div className="relative rounded-2xl overflow-hidden h-[283px] md:h-[455px]">
                                        {/* Image */}
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />

                                        {/* Gradient Overlay */}
                                        <div className="absolute inset-0 bg-linear-to-t from-blue-900/90 via-blue-900/50 to-transparent"></div>

                                        {/* Title */}
                                        <div className="absolute bottom-0 left-0 right-0 p-8">
                                            <h3 className="text-white text-[16px] md:text-2xl font-serif leading-tight">
                                                {post.title}
                                            </h3>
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
                    className={`w-full max-w-[1024px] h-1.5 bg-gray-100 rounded-full mt-12 md:mt-20 lg:mt-30 mx-auto overflow-hidden relative select-none px-4 sm:px-6 md:px-8 ${isDraggingSlider ? 'cursor-grabbing' : 'cursor-grab'}`}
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

export default BlogCarousel;