import React from 'react';
import { fetchReviews, ReviewResult } from '@/lib/api/reviews';
import { FALLBACK_REVIEWS } from '@/components/testimonials';
import TestiCardClient from './testiCardClient';

const TestiCard = async () => {
    let reviews: ReviewResult[] = [];
    try {
        reviews = await fetchReviews(5);
    } catch {
        // silently fall back
    }

    if (reviews.length === 0) {
        reviews = FALLBACK_REVIEWS;
    }

    return <TestiCardClient reviews={reviews} />;
};

export default TestiCard;