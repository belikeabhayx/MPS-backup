'use client'
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { fetchBlogs } from '@/lib/api';

interface BlogPost {
    id: number;
    title: string;
    image: string;
    link: string; // Added link for navigation
}

const BlogCarousel: React.FC = () => {
    const swiperRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    useEffect(() => {
        const loadBlogs = async () => {
            try {
                const { posts } = await fetchBlogs();
                const formattedPosts = posts.map((post: any) => ({
                    id: post.id,
                    title: post.title.rendered,
                    image: post._embedded?.['wp:featuredmedia']?.[0]?.source_url || '/default.png',
                    link: `/blogs/${post.slug}`
                }));
                setBlogPosts(formattedPosts);
            } catch (error) {
                console.error('Failed to fetch blogs:', error);
            }
        };

        loadBlogs();
    }, []);

    useEffect(() => {
        if (swiperRef.current && blogPosts.length > 0) {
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
    }, [blogPosts]);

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

    if (blogPosts.length === 0) {
        return null; // Don't render if no posts
    }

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
                                <a href={post.link} className="group cursor-pointer h-full block">
                                    <div className="relative rounded-2xl overflow-hidden h-[283px] md:h-[455px]">
                                        {/* Image */}
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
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
                                </a>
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