/**
 * Centralized authentication utilities for WooCommerce API
 * This module provides consistent auth header generation across the application.
 */

/**
 * Get WooCommerce API authentication headers
 * Uses Basic Auth with consumer key and secret
 * @returns Headers object with Authorization header
 * @throws Error if credentials are missing
 */
export function getAuthHeaders(): Record<string, string> {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

    if (!key || !secret) {
        throw new Error('WooCommerce Consumer Key or Secret is missing in environment variables.');
    }

    const auth = Buffer.from(`${key}:${secret}`).toString('base64');
    return {
        Authorization: `Basic ${auth}`,
    };
}

/**
 * Get WooCommerce API URL from environment or fallback
 */
export function getWooCommerceUrl(): string {
    return process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
}

/**
 * Check if WooCommerce credentials are configured
 */
export function hasAuthCredentials(): boolean {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;
    return !!(key && secret);
}
