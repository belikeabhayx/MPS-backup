import { fetchReviews, ReviewResult } from '@/lib/api/reviews';
import { getFallbackReviews } from '@/components/testimonials';
import TestiCardClient from './testiCardClient';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { getLanguage } from '@/lib/api/language';

const TestiCard = async () => {
    const lang = await getLanguage();
    const dict = await getDictionary(lang);
    let reviews: ReviewResult[] = [];
    try {
        reviews = await fetchReviews(5, 1, lang);
    } catch {
        // silently fall back
    }

    if (reviews.length === 0) {
        reviews = getFallbackReviews(dict);
    }

    return <TestiCardClient reviews={reviews} />;
};

export default TestiCard;