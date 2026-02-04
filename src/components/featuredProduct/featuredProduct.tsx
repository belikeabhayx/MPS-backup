'use client'
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'

const products = [
    {
        id: 1,
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/volvo_penta_zinc_anode.png",
        condition: "NEW CONDITION",
        availability: "Available on backorder | Shipped in 3-4 days",
        sale: "10%"
    },
    {
        id: 2,
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/volvo_penta_zinc_anode.png",
        condition: "NEW CONDITION",
        availability: "Available on backorder | Shipped in 3-4 days",
        sale: "10%"
    },
    {
        id: 3,
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/volvo_penta_zinc_anode.png",
        condition: "NEW CONDITION",
        availability: "Available on backorder | Shipped in 3-4 days",
        sale: "10%"
    },
    {
        id: 4,
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/volvo_penta_zinc_anode.png",
        condition: "NEW CONDITION",
        availability: "Available on backorder | Shipped in 3-4 days",
        sale: "10%"
    },
    {
        id: 5,
        title: "Volvo Penta Zinc Anode | 855105",
        price: 11.95,
        originalPrice: 13.95,
        image: "/volvo_penta_zinc_anode.png",
        condition: "NEW CONDITION",
        availability: "Available on backorder | Shipped in 3-4 days",
        sale: "10%"
    }
]

const FeaturedProduct = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);
    const [isDraggingCards, setIsDraggingCards] = useState(false);

    // Refs for drag state to avoid dependency stale closures in event listeners
    const dragInfo = useRef({
        startX: 0,
        startScrollLeft: 0,
        isSlider: false,
        isCards: false
    });

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            const maxScroll = scrollWidth - clientWidth;
            if (maxScroll > 0) {
                setScrollProgress(scrollLeft / maxScroll);
            }
        }
    };

    const handleSliderMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!scrollContainerRef.current) return;

        setIsDraggingSlider(true);
        dragInfo.current = {
            startX: e.pageX,
            startScrollLeft: scrollContainerRef.current.scrollLeft,
            isSlider: true,
            isCards: false
        };
    };

    const handleCardsMouseDown = (e: React.MouseEvent) => {
        // We capture mouse down to start dragging.
        if (!scrollContainerRef.current) return;

        setIsDraggingCards(true);
        dragInfo.current = {
            startX: e.pageX,
            startScrollLeft: scrollContainerRef.current.scrollLeft,
            isSlider: false,
            isCards: true
        };
    };

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!dragInfo.current.isSlider && !dragInfo.current.isCards) return;
            e.preventDefault();

            if (!scrollContainerRef.current) return;

            const xWalk = e.pageX - dragInfo.current.startX;
            const { scrollWidth, clientWidth } = scrollContainerRef.current;
            const maxScroll = scrollWidth - clientWidth;

            if (dragInfo.current.isSlider) {
                const trackWidth = sliderTrackRef.current?.clientWidth || 256;
                const thumbTravelDist = trackWidth / 2;
                const scrollAmount = (xWalk / thumbTravelDist) * maxScroll;
                scrollContainerRef.current.scrollLeft = dragInfo.current.startScrollLeft + scrollAmount;
            } else if (dragInfo.current.isCards) {
                scrollContainerRef.current.scrollLeft = dragInfo.current.startScrollLeft - xWalk;
            }
        };

        const handleMouseUp = () => {
            setIsDraggingSlider(false);
            setIsDraggingCards(false);
            dragInfo.current = { ...dragInfo.current, isSlider: false, isCards: false };
        };

        if (isDraggingSlider || isDraggingCards) {
            document.addEventListener('mousemove', handleMouseMove);
            document.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDraggingSlider, isDraggingCards]);

    return (
        <section className="py-16 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto select-none mt-28">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                <div>
                    <h2 className="text-4xl md:text-5xl font-serif text-[#0f172a] mb-3">Featured Products</h2>
                    <p className="text-muted-foreground text-lg font-satoshi">A snapshot of what ships daily from our warehouse.</p>
                </div>
                <Link href="/category">
                <Button variant="outline" className="text-[#2e3b84] border-[#2e3b84]/30 hover:bg-[#2e3b84] hover:text-white transition-colors group rounded-md px-6 py-5 font-satoshi">
                    Browse all products <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                </Link>
            </div>

            <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                onMouseDown={handleCardsMouseDown}
                className={`flex gap-6 overflow-x-auto pb-8 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing ${isDraggingCards ? 'snap-none' : 'snap-x snap-mandatory'}`}
            >
                {products.map((product) => (
                    <div key={product.id} className="min-w-[280px] sm:min-w-[45%] lg:min-w-[23%] shrink-0 snap-start">
                        <Link href={`/product`}>
                        <Card
                            className={`w-[292px] h-[447px] rounded-2xl border border-black/5 bg-transparent shadow-none overflow-hidden transition-opacity flex flex-col ${isDraggingCards ? 'pointer-events-none' : ''
                                }`}
                        >
                            {/* IMAGE */}
                            <div className="relative mx-2 mt-2 rounded-xl h-[280px] flex items-center justify-center">
                                {/* Sale badge */}
                                <Badge className="absolute top-3 left-3 bg-[#5cb85c] text-white text-[10px] font-semibold px-2 py-1 rounded-md border-none shadow-sm">
                                    SALE {product.sale}
                                </Badge>

                                {/* Logo */}
                                <div className="absolute top-3 right-3 text-[#2e3b84] font-extrabold text-base tracking-tight">
                                    MPS
                                </div>

                                <div className="relative w-full h-full transition-transform duration-300 group-hover:scale-105">
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        fill
                                        className="rounded-2xl"
                                    />
                                </div>

                                {/* Pagination dots */}
                                <div className="absolute bottom-3 flex gap-1.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                                </div>
                            </div>

                            {/* CONTENT */}
                            <CardContent className="px-3 pt-2 pb-3 flex flex-col flex-1 font-satoshi">
                                <p className="text-[10px] font-bold text-[#5cb85c] uppercase tracking-wide mb-1">
                                    {product.condition}
                                </p>

                                <h3 className="text-[15px] font-medium text-[#0f172a] leading-snug line-clamp-2 mb-1 shrink-0">
                                    {product.title}
                                </h3>

                                <p className="text-[11px] text-gray-400 mb-3">
                                    {product.availability}
                                </p>

                                <div className="mt-auto mb-4 flex items-baseline gap-2">
                                    <span className="text-[17px] font-bold text-[#f0ad4e]">
                                        {new Intl.NumberFormat('en-IE', {
                                            style: 'currency',
                                            currency: 'EUR',
                                        }).format(product.price)}
                                    </span>

                                    <span className="text-[12px] text-gray-400 line-through">
                                        {new Intl.NumberFormat('en-IE', {
                                            style: 'currency',
                                            currency: 'EUR',
                                        }).format(product.originalPrice)}
                                    </span>
                                </div>

                                <Button className="w-[272px] h-[48px] rounded-md bg-[#2e3b84] text-white text-sm font-medium shadow-sm transition-all hover:bg-[#232d66] hover:-translate-y-0.5">
                                    + Add to cart
                                </Button>
                            </CardContent>
                        </Card>
                        </Link>
                    </div>
                ))}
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
        </section>
    )
}

export default FeaturedProduct