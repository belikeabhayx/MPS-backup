import { fetchReviews, ReviewResult } from "@/lib/api/reviews";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getLanguage } from "@/lib/api/language";
import TestimonialCarousel from "./testimonials";

// Fallback data used when the API returns no reviews
export const FALLBACK_REVIEWS: ReviewResult[] = [
    {
        id: 1,
        rating: 5,
        content: "Fastest delivery I've ever experienced! Placed my order Thursday lunchtime, had the motor mounts in my hands 10:15. Very fast delivery and clear communication.",
        author: "Patrick",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop",
        verified: true,
        date: "Jan 1, 2025",
    },
    {
        id: 2,
        rating: 5,
        content: "Great product selection and excellent customer service. The parts arrived quickly and were exactly as described.",
        author: "Sarah",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop",
        verified: true,
        date: "Dec 15, 2024",
    },
    {
        id: 3,
        rating: 4,
        content: "Really impressed with the quality and the fast shipping. Will definitely order again for my boat.",
        author: "James",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=96&h=96&fit=crop",
        verified: false,
        date: "Nov 20, 2024",
    },
];

export default async function TestimonialsSection() {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    let reviews: ReviewResult[] = [];

    try {
        reviews = await fetchReviews(10);
    } catch {
        // silently fall back
    }

    if (reviews.length === 0) {
        reviews = FALLBACK_REVIEWS;
    }

    return <TestimonialCarousel reviews={reviews} dict={dict} />;
}
