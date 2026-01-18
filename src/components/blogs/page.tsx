'use client'
import React, { useEffect, useRef } from 'react';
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
        let swiperInstance: Swiper | null = null;

        if (swiperRef.current) {
            swiperInstance = new Swiper(swiperRef.current, {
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
            });
        }

        return () => {
            if (swiperInstance) {
                swiperInstance.destroy();
            }
        };
    }, []);

    return (
        <div className="w-full bg-white px-4 mb-72">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-[64px] font-serif text-[#000000]">Blogs</h2>
                </div>

                {/* Swiper Carousel */}
                <div ref={swiperRef} className="swiper overflow-hidden">
                    <div className="swiper-wrapper">
                        {blogPosts.map((post) => (
                            <div
                                key={post.id}
                                className="swiper-slide"
                                style={{ width: '373px', maxWidth: '90vw' }}
                            >
                                <div className="group cursor-pointer h-full">
                                    <div className="relative rounded-2xl overflow-hidden h-[455px]">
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
                                            <h3 className="text-white text-2xl font-serif leading-tight">
                                                {post.title}
                                            </h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogCarousel;