import { NextRequest, NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';

// Simple in-memory rate limiting (Note: clears on server restart/redeploy)
const ipCache = new Map<string, number>();
const COOLDOWN_MS = 60000; // 1 minute between reviews per IP

function getAuthHeaders() {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

    if (!key || !secret) {
        throw new Error('WooCommerce credentials not configured.');
    }

    const auth = Buffer.from(`${key}:${secret}`).toString('base64');
    return {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
    };
}

export async function POST(request: NextRequest) {
    try {
        // 1. Authenticated User Only
        const session = await getAuthSession();
        if (!session) {
            return NextResponse.json({ error: 'You must be logged in to leave a review.' }, { status: 401 });
        }

        const body = await request.json();
        const { product_id, reviewer, reviewer_email, review, rating, website, load_time } = body;

        // 2. Honeypot check
        if (website) {
            console.warn('Spam detected: Honeypot field filled.');
            return NextResponse.json({ error: 'Spam detected.' }, { status: 400 });
        }

        // 3. Submission speed check (Bots submit too fast)
        const now = Date.now();
        if (load_time && now - load_time < 3000) {
            console.warn('Spam detected: Submission too fast.');
            return NextResponse.json({ error: 'Please take a moment to write your review.' }, { status: 400 });
        }

        // 4. IP Rate Limiting
        const ip = request.headers.get('x-forwarded-for') || '127.0.0.1';
        const lastSubmission = ipCache.get(ip);
        if (lastSubmission && now - lastSubmission < COOLDOWN_MS) {
            return NextResponse.json({ error: 'You are submitting reviews too quickly. Please wait a minute.' }, { status: 429 });
        }
        ipCache.set(ip, now);

        // Basic validation
        if (!product_id || !review || rating === undefined) {
            return NextResponse.json(
                { error: 'Missing required fields: product_id, review, rating' },
                { status: 400 }
            );
        }

        // Use name/email from session if possible for higher security
        const finalReviewer = session.user.displayName || reviewer;
        const finalEmail = session.user.email || reviewer_email;

        if (rating < 1 || rating > 5) {
            return NextResponse.json({ error: 'Rating must be between 1 and 5' }, { status: 400 });
        }

        const response = await fetch(`${WP_URL}/wp-json/wc/v3/products/reviews`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                product_id,
                reviewer: finalReviewer,
                reviewer_email: finalEmail,
                review,
                rating,
                status: 'hold', // Pending moderation
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            console.error('WooCommerce review submit error:', data);
            return NextResponse.json(
                { error: data?.message || 'Failed to submit review' },
                { status: response.status }
            );
        }

        return NextResponse.json({ success: true, id: data.id }, { status: 201 });
    } catch (error) {
        console.error('Error submitting review:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

