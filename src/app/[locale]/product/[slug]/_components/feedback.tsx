'use client'
import React, { useEffect, useRef, useState } from 'react';
import Swiper from 'swiper';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, X, Loader2, CheckCircle2, MessageSquarePlus, Lock } from 'lucide-react';
import type { ReviewResult } from '@/lib/api/reviews';
import { useAuth } from '@/lib/auth-client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface FeedbackProps {
    dict?: any;
    reviews: ReviewResult[];
    productId: number;
    locale?: string;
}

const Feedback = ({ dict, reviews, productId, locale = 'en' }: FeedbackProps) => {
    const { user } = useAuth();
    const pathname = usePathname();
    const p = dict?.product;
    const swiperRef = useRef<HTMLDivElement>(null);
    const sliderTrackRef = useRef<HTMLDivElement>(null);
    const [swiperInstance, setSwiperInstance] = useState<Swiper | null>(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);

    // Modal state
    const [showModal, setShowModal] = useState(false);
    const [hoverRating, setHoverRating] = useState(0);
    const [formData, setFormData] = useState({
        reviewer: '',
        reviewer_email: '',
        review: '',
        rating: 0,
        website: '', // Honeypot field
    });
    const [loadTime, setLoadTime] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState('');

    useEffect(() => {
        if (swiperRef.current && reviews.length > 0) {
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
                    320: { spaceBetween: 16 },
                    768: { spaceBetween: 20 },
                    1024: { spaceBetween: 24 },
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
    }, [reviews]);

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
        const handleMouseUp = () => setIsDraggingSlider(false);

        if (isDraggingSlider) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDraggingSlider, swiperInstance]);

    const renderStars = (rating: number, interactive = false, size = 'w-5 h-5') => {
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type={interactive ? 'button' : undefined}
                        onClick={interactive ? () => setFormData(f => ({ ...f, rating: star })) : undefined}
                        onMouseEnter={interactive ? () => setHoverRating(star) : undefined}
                        onMouseLeave={interactive ? () => setHoverRating(0) : undefined}
                        className={interactive ? 'cursor-pointer focus:outline-none transition-transform hover:scale-110' : 'cursor-default'}
                        disabled={!interactive}
                        aria-label={interactive ? `Rate ${star} out of 5` : undefined}
                    >
                        <Star
                            className={`${size} transition-colors ${
                                star <= (interactive ? (hoverRating || formData.rating) : rating)
                                    ? 'text-[#3E4C93] fill-[#3E4C93]'
                                    : 'text-gray-300 fill-gray-200'
                            }`}
                        />
                    </button>
                ))}
            </div>
        );
    };

    const resetForm = () => {
        setFormData({
            reviewer: user?.displayName || '',
            reviewer_email: user?.email || '',
            review: '',
            rating: 0,
            website: '',
        });
        setHoverRating(0);
        setSubmitError('');
        setSubmitSuccess(false);
    };

    const openModal = () => {
        if (!user) return; // Protected by button logic, but just in case
        resetForm();
        setLoadTime(Date.now());
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        resetForm();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.rating) {
            setSubmitError(p?.ratingRequired || 'Please select a rating.');
            return;
        }
        setIsSubmitting(true);
        setSubmitError('');

        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    product_id: productId,
                    load_time: loadTime
                }),
            });

            const data = await res.json();
            if (!res.ok) {
                setSubmitError(data.error || 'Something went wrong. Please try again.');
            } else {
                setSubmitSuccess(true);
            }
        } catch {
            setSubmitError('Network error. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Average rating
    const avgRating = reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : null;

    return (
        <>
            {/* ─── Submit Feedback Modal ─── */}
            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    style={{ backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
                    onClick={(e) => e.target === e.currentTarget && closeModal()}
                >
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative overflow-hidden">
                        {/* Modal top accent */}
                        <div className="h-1.5 w-full bg-linear-to-r from-[#263586] to-[#3E4C93]" />

                        <div className="p-6 md:p-8">
                            {/* Header */}
                            <div className="flex items-start justify-between mb-6">
                                <div>
                                    <h3 className="text-xl font-serif font-bold text-black">
                                        {p?.submitFeedback || 'Submit Feedback'}
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                        {p?.reviewWillBeModerated || 'Your review will appear after moderation.'}
                                    </p>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="rounded-full p-1.5 hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600"
                                    aria-label="Close modal"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {submitSuccess ? (
                                /* Success state */
                                <div className="flex flex-col items-center gap-4 py-8 text-center">
                                    <CheckCircle2 className="w-16 h-16 text-[#263586]" />
                                    <h4 className="text-lg font-semibold text-black">
                                        {p?.thankYou || 'Thank you for your review!'}
                                    </h4>
                                    <p className="text-sm text-gray-500 max-w-xs">
                                        {p?.reviewPending || 'Your review has been submitted and is pending approval.'}
                                    </p>
                                    <Button
                                        variant="outline"
                                        onClick={closeModal}
                                        className="mt-2 border-[#263586] text-[#263586] hover:bg-blue-50"
                                    >
                                        {p?.close || 'Close'}
                                    </Button>
                                </div>
                            ) : (
                                /* Form */
                                <form onSubmit={handleSubmit} className="space-y-5">
                                    {/* Honeypot field (hidden from humans) */}
                                    <div className="hidden" aria-hidden="true">
                                        <input
                                            type="text"
                                            name="website"
                                            value={formData.website}
                                            onChange={e => setFormData(f => ({ ...f, website: e.target.value }))}
                                            tabIndex={-1}
                                            autoComplete="off"
                                        />
                                    </div>

                                    {/* Star rating */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            {p?.yourRating || 'Your Rating'} <span className="text-red-500">*</span>
                                        </label>
                                        {renderStars(formData.rating, true, 'w-8 h-8')}
                                        {formData.rating > 0 && (
                                            <span className="text-xs text-gray-500 mt-1 block">
                                                {formData.rating}/5
                                            </span>
                                        )}
                                    </div>

                                    {/* Name & Email (Pre-filled for auth users) */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label htmlFor="reviewer-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                                                {p?.yourName || 'Your Name'}
                                            </label>
                                            <input
                                                id="reviewer-name"
                                                type="text"
                                                readOnly
                                                disabled
                                                value={formData.reviewer}
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-not-allowed"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="reviewer-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                                {p?.yourEmail || 'Email Address'}
                                            </label>
                                            <input
                                                id="reviewer-email"
                                                type="email"
                                                readOnly
                                                disabled
                                                value={formData.reviewer_email}
                                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-not-allowed"
                                            />
                                        </div>
                                    </div>

                                    {/* Review text */}
                                    <div>
                                        <label htmlFor="review-text" className="block text-sm font-medium text-gray-700 mb-1.5">
                                            {p?.yourReview || 'Your Review'} <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            id="review-text"
                                            required
                                            rows={4}
                                            value={formData.review}
                                            onChange={e => setFormData(f => ({ ...f, review: e.target.value }))}
                                            placeholder={p?.reviewPlaceholder || 'Share your experience with this product...'}
                                            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#3E4C93]/30 focus:border-[#3E4C93] transition-colors resize-none"
                                        />
                                    </div>

                                    {/* Error */}
                                    {submitError && (
                                        <p className="text-sm text-red-600 flex items-center gap-1.5">
                                            <span className="inline-block w-1 h-1 rounded-full bg-red-500 mt-0.5 shrink-0" />
                                            {submitError}
                                        </p>
                                    )}

                                    {/* Actions */}
                                    <div className="flex gap-3 pt-1">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={closeModal}
                                            className="flex-1 border-gray-200 text-gray-600 hover:bg-gray-50"
                                        >
                                            {p?.cancel || 'Cancel'}
                                        </Button>
                                        <Button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="flex-1 bg-[#263586] hover:bg-[#1e2a6e] text-white"
                                        >
                                            {isSubmitting ? (
                                                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> {p?.submitting || 'Submitting...'}</>
                                            ) : (
                                                p?.submit || 'Submit Review'
                                            )}
                                        </Button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Main Section ─── */}
            <div className="w-full md:py-16 py-10 px-4 md:px-6 xl:px-0 font-satoshi bg-white">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                        <div>
                            <h2 className="text-[24px] md:text-3xl lg:text-5xl font-serif text-black mb-3 leading-tight">
                                {p?.leaveFeedback || 'Leave feedback'}
                            </h2>
                            <div className="flex items-center gap-3">
                                <p className="text-gray-500 text-[14px] md:text-[14px] lg:text-[18px]">
                                    {p?.snapshotDesc || 'A snapshot of what ships daily from our warehouse.'}
                                </p>
                                {avgRating && (
                                    <span className="flex items-center gap-1 text-sm font-semibold text-[#263586] bg-[#263586]/8 px-2.5 py-1 rounded-full">
                                        <Star className="w-3.5 h-3.5 fill-[#263586] text-[#263586]" />
                                        {avgRating}
                                        <span className="text-gray-400 font-normal">({reviews.length})</span>
                                    </span>
                                )}
                            </div>
                        </div>

                        {user ? (
                            <Button
                                variant="outline"
                                onClick={openModal}
                                className="w-[148.82px] h-[35px] md:w-auto md:h-auto rounded-md border-[#263586] text-[#263586] hover:bg-blue-50 px-0 py-0 md:px-6 md:py-5 text-[12px] md:text-base flex items-center justify-center"
                            >
                                {p?.submitFeedback || 'Submit Feedback'} <ArrowRight className="ml-2 w-3 h-3 md:w-4 md:h-4" />
                            </Button>
                        ) : (
                            <Link href={`/${locale}/login?callbackUrl=${encodeURIComponent(pathname)}`}>
                                <Button
                                    variant="outline"
                                    className="w-full md:w-auto rounded-md border-gray-300 text-gray-600 hover:bg-gray-50 px-6 py-5 flex items-center justify-center gap-2"
                                >
                                    <Lock className="w-4 h-4" /> {p?.loginToReview || 'Log in to leave a review'}
                                </Button>
                            </Link>
                        )}
                    </div>

                    {reviews.length === 0 ? (
                        /* ─── Empty State ─── */
                        <div className="flex flex-col items-center justify-center py-16 gap-5 border border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
                            <div className="w-16 h-16 rounded-full bg-[#263586]/8 flex items-center justify-center">
                                <MessageSquarePlus className="w-7 h-7 text-[#263586]" />
                            </div>
                            <div className="text-center max-w-xs">
                                <h3 className="font-semibold text-gray-800 text-lg mb-1">
                                    {p?.noReviews || 'No reviews yet'}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    {p?.beFirstToReview || 'Be the first to share your experience with this product!'}
                                </p>
                            </div>
                            {user ? (
                                <Button
                                    onClick={openModal}
                                    className="bg-[#263586] hover:bg-[#1e2a6e] text-white px-6 py-2.5 rounded-lg text-sm"
                                >
                                    {p?.writeReview || 'Write a Review'} <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            ) : (
                                <Link href={`/${locale}/login?callbackUrl=${encodeURIComponent(pathname)}`}>
                                    <Button
                                        className="bg-gray-800 hover:bg-black text-white px-6 py-2.5 rounded-lg text-sm flex items-center gap-2"
                                    >
                                        <Lock className="w-4 h-4" /> {p?.loginToReview || 'Log in to Review'}
                                    </Button>
                                </Link>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* ─── Swiper Carousel ─── */}
                            <div ref={swiperRef} className="swiper overflow-hidden pb-4!">
                                <div className="swiper-wrapper">
                                    {reviews.map((review) => (
                                        <div
                                            key={review.id}
                                            className="swiper-slide"
                                            style={{ width: '480px', maxWidth: '90vw' }}
                                        >
                                            <div className="bg-white rounded-[10px] p-6 md:p-8 border border-[#0000001A] flex flex-col justify-between w-[357px] md:w-[442px] h-[200px] md:h-[232px] hover:shadow-lg transition-shadow duration-300">
                                                {/* Top Rating */}
                                                <div className="flex items-center gap-3 mb-6">
                                                    {renderStars(review.rating)}
                                                    <span className="text-sm font-medium text-black">{review.rating}/5</span>
                                                </div>

                                                {/* Content */}
                                                <p className="text-[#000000] text-sm md:text-lg leading-relaxed mb-8 grow line-clamp-3">
                                                    {review.content}
                                                </p>

                                                {/* Footer */}
                                                <div className="text-xs md:text-sm text-[#00000099] font-light mt-auto">
                                                    {review.author.toUpperCase()}{' '}
                                                    {review.verified && `(${p?.verifiedOwner || 'verified owner'})`}{' '}
                                                    {review.date}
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
                                    style={{ transform: `translateX(${scrollProgress * 100}%)`, willChange: 'transform' }}
                                />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Feedback;