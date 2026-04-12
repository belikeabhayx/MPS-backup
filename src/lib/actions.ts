"use server";

import { unstable_cache } from "next/cache";
import { Brand, AttributeTerm } from "./api/types";
import { createOrder, CreateOrderPayload } from "./api/orders";
import { getAuthSession } from "./auth";
import { getCustomer } from "./api/customers";
import { Customer } from "./api/types";
import { fetchLiveCart, SyncResult } from "./api/cart";
import { fetchSubCategories } from "./api/categories";
import { fetchProducts } from "./api/products";
import { resolveLanguage } from "./api/language";
import { getAuthHeaders, getWooCommerceUrl } from "./api/auth";
import { CartItem } from "@/store/useCartStore";
import { formatPostcode } from "./utils";
const WP_API_URL = `${process.env.NEXT_PUBLIC_WOOCOMMERCE_URL}/wp-json/wp/v2/posts`;

// ─── Payment Method Titles ────────────────────────────────────────────────────

/** Map WooCommerce payment_method IDs to human-readable display names */
const PAYMENT_METHOD_TITLES: Record<string, string> = {
    bacs: 'Direct Bank Transfer',
    cheque: 'Check Payments',
    cod: 'Cash on Delivery',
    mollie_wc_gateway_ideal: 'iDEAL',
    mollie_wc_gateway_creditcard: 'Credit Card',
    mollie_wc_gateway_bancontact: 'Bancontact',
    mollie_wc_gateway_sofort: 'SOFORT Banking',
    mollie_wc_gateway_klarnapaylater: 'Klarna – Pay Later',
    mollie_wc_gateway_klarnapaynow: 'Klarna – Pay Now',
    mollie_wc_gateway_applepay: 'Apple Pay',
    mollie_wc_gateway_paypal: 'PayPal',
    mollie_wc_gateway_bancotransfer: 'Bank Transfer (Mollie)',
};

function getPaymentMethodTitle(methodId: string): string {
    return PAYMENT_METHOD_TITLES[methodId] ?? methodId.replace(/mollie_wc_gateway_/, '').replace(/_/g, ' ');
}

// ─── Cart Server Action Wrapper ───────────────────────────────────────────────

/**
 * Server Action wrapper around fetchLiveCart so client components can call it.
 * cart.ts is a plain server-side utility — it must NOT have "use server".
 */
export async function fetchLiveCartAction(
    items: CartItem[],
    cartToken?: string,
    billingAddress?: Record<string, string>,
    shippingAddress?: Record<string, string>,
    shippingMethod?: string,
    lang?: string
): Promise<SyncResult> {
    const session = await getAuthSession();
    const authToken = session?.token;
    return fetchLiveCart(items, cartToken, billingAddress, shippingAddress, shippingMethod, lang, authToken);
}

/**
 * Server Action to apply a coupon code to the cart.
 */
export async function applyCouponAction(
    couponCode: string,
    cartToken: string,
    nonce: string,
    lang?: string
) {
    try {
        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
        const language = await resolveLanguage(lang);
        const langQuery = `?wpml_language=${language}`;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Cart-Token': cartToken,
            'Nonce': nonce,
        };

        let response = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/coupons${langQuery}`, {
            method: 'POST',
            headers,
            body: JSON.stringify({ code: couponCode.trim() }),
            cache: 'no-store',
        });

        let newToken = response.headers.get('cart-token');
        let newNonce = response.headers.get('nonce');

        // If it's a 403 Forbidden, the nonce might have expired.
        // Try to fetch a fresh nonce and retry ONCE.
        if (response.status === 403) {
            console.log('applyCouponAction: 403 Forbidden, retrying with fresh nonce...');
            const freshRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, {
                headers: { 'Cart-Token': cartToken },
                cache: 'no-store'
            });
            const freshNonce = freshRes.headers.get('nonce');
            const freshToken = freshRes.headers.get('cart-token');

            if (freshNonce) {
                const retryHeaders: Record<string, string> = { ...headers, 'Nonce': freshNonce };
                if (freshToken) retryHeaders['Cart-Token'] = freshToken;

                response = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/coupons${langQuery}`, {
                    method: 'POST',
                    headers: retryHeaders,
                    body: JSON.stringify({ code: couponCode.trim() }),
                    cache: 'no-store',
                });
                newToken = response.headers.get('cart-token') || freshToken;
                newNonce = response.headers.get('nonce') || freshNonce;
            }
        }

        let result: any = {};
        try {
            const text = await response.text();
            if (text) {
                result = JSON.parse(text);
            }
        } catch (e) {
            console.warn('applyCouponAction: Could not parse response as JSON', e);
        }

        if (!response.ok) {
            return { success: false, error: result?.message || `Invalid coupon code (status: ${response.status}).` };
        }

        return { 
            success: true, 
            data: result,
            cartToken: newToken ?? undefined,
            nonce: newNonce ?? undefined
        };
    } catch (error) {
        console.error('applyCouponAction error:', error);
        return { success: false, error: 'Failed to apply coupon. Please try again.' };
    }
}

/**
 * Server Action to remove a coupon code from the cart.
 */
export async function removeCouponAction(
    couponCode: string,
    cartToken: string,
    nonce: string,
    lang?: string
) {
    try {
        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
        const language = await resolveLanguage(lang);
        const langQuery = `?wpml_language=${language}`;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Cart-Token': cartToken,
            'Nonce': nonce,
        };

        let response = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/coupons/${encodeURIComponent(couponCode.trim())}${langQuery}`, {
            method: 'DELETE',
            headers,
            cache: 'no-store',
        });

        let newToken = response.headers.get('cart-token');
        let newNonce = response.headers.get('nonce');

        // If it's a 403 Forbidden, the nonce might have expired.
        // Try to fetch a fresh nonce and retry ONCE.
        if (response.status === 403) {
            console.log('removeCouponAction: 403 Forbidden, retrying with fresh nonce...');
            const freshRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, {
                headers: { 'Cart-Token': cartToken },
                cache: 'no-store'
            });
            const freshNonce = freshRes.headers.get('nonce');
            const freshToken = freshRes.headers.get('cart-token');

            if (freshNonce) {
                const retryHeaders: Record<string, string> = { ...headers, 'Nonce': freshNonce };
                if (freshToken) retryHeaders['Cart-Token'] = freshToken;

                response = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/coupons/${encodeURIComponent(couponCode.trim())}${langQuery}`, {
                    method: 'DELETE',
                    headers: retryHeaders,
                    cache: 'no-store',
                });
                newToken = response.headers.get('cart-token') || freshToken;
                newNonce = response.headers.get('nonce') || freshNonce;
            }
        }

        // WooCommerce Store API might return 204 No Content for DELETE, 
        // or a JSON body with the updated cart. We should handle both.
        let result: any = {};
        try {
            const text = await response.text();
            if (text) {
                result = JSON.parse(text);
            }
        } catch (e) {
            console.warn('removeCouponAction: Could not parse response as JSON', e);
        }

        // If it's OK or it's a 404 (already gone), we consider it a success for the user.
        if (response.ok || response.status === 404) {
            return { 
            success: true, 
            data: result,
            cartToken: newToken ?? undefined,
            nonce: newNonce ?? undefined
        };
        }

        return { success: false, error: result?.message || `Failed to remove coupon (status: ${response.status}).` };
    } catch (error) {
        console.error('removeCouponAction error:', error);
        return { success: false, error: 'Failed to remove coupon. Please try again.' };
    }
}

/**
 * Fetch the free shipping minimum order amount from WooCommerce shipping zones.
 * Iterates all zones, finds the first enabled `free_shipping` method, and returns its min_amount.
 * Returns null if no free shipping rule is configured.
 * Cached for 1 hour (revalidate: 3600).
 */
export async function fetchFreeShippingThreshold(lang?: string): Promise<number | null> {
    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;
        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
        const language = await resolveLanguage(lang);

        if (!key || !secret) return null;
        const auth = Buffer.from(`${key}:${secret}`).toString('base64');
        const headers = { Authorization: `Basic ${auth}` };

        // 1. Get all shipping zones
        const zonesRes = await fetch(`${WP_URL}/wp-json/wc/v3/shipping/zones?wpml_language=${language}`, {
            headers,
            next: { revalidate: 3600 }, // cache for 1 hour — changes rarely
        });
        if (!zonesRes.ok) return null;
        const zones: Array<{ id: number; name: string }> = await zonesRes.json();

        // 2. Check each zone's methods for a free_shipping rule
        for (const zone of zones) {
            const methodsRes = await fetch(`${WP_URL}/wp-json/wc/v3/shipping/zones/${zone.id}/methods?wpml_language=${language}`, {
                headers,
                next: { revalidate: 3600 },
            });
            if (!methodsRes.ok) continue;
            const methods: Array<{
                method_id: string;
                enabled: boolean;
                settings: any;
            }> = await methodsRes.json();

            // 1. Check native WooCommerce free_shipping method
            const freeShipping = methods.find(m => m.method_id === 'free_shipping' && m.enabled);
            if (freeShipping) {
                const minAmount = parseFloat(freeShipping.settings?.min_amount?.value ?? '0');
                if (minAmount > 0) return minAmount;
            }

            // 2. Check Flexible Shipping plugin (flexible_shipping_single, flexible_shipping)
            const flexibleShipping = methods.find(m => {
                if (!m.enabled || !m.settings) return false;
                // Some versions use 'free_shipping' (yes/no) and 'free_shipping_cart_total'
                const legacy = m.settings.free_shipping?.value === 'yes' && m.settings.free_shipping_cart_total?.value;
                // Others use 'method_free_shipping' directly with the cart total
                const current = m.settings.method_free_shipping?.value && parseFloat(m.settings.method_free_shipping.value) > 0;
                return legacy || current;
            });
            
            if (flexibleShipping) {
                const val = flexibleShipping.settings.method_free_shipping?.value 
                            || flexibleShipping.settings.free_shipping_cart_total?.value;
                const minAmount = parseFloat(val);
                if (minAmount > 0) return minAmount;
            }
        }

        return null; // no free shipping threshold configured
    } catch (e) {
        console.error('fetchFreeShippingThreshold error:', e);
        return null;
    }
}

// Note: getAuthHeaders is now imported from './api/auth'

// fetchBrands is now re-exported from './api/brands' with proper language filtering
export async function fetchBrands(lang?: string) {
    const { fetchBrands: fetchBrandsFromApi } = await import('./api/brands');
    return fetchBrandsFromApi(lang);
}

// Server action wrapper for fetchBrands
export async function fetchBrandsAction(lang?: string) {
    return fetchBrands(lang);
}

// Server action wrapper for fetchCategories
export async function fetchCategoriesAction(lang?: string) {
    const { fetchCategories } = await import('./api/categories');
    return fetchCategories(lang);
}

// Server action to fetch categories that have products for a specific brand
export async function fetchCategoriesByBrandAction(brandId: number, lang?: string) {
    const { fetchCategoriesByBrand } = await import('./api/categories');
    return fetchCategoriesByBrand(brandId, lang);
}

// Server action to fetch models (subcategories) for a brand and category
export async function fetchModelsByBrandAndCategoryAction(brandId: number, categoryId: number, lang?: string) {
    const { fetchModelsByBrandAndCategory } = await import('./api/categories');
    return fetchModelsByBrandAndCategory(brandId, categoryId, lang);
}

/**
 * Fetches a single attribute term by its slug for a given attribute ID.
 */
export async function fetchAttributeTermBySlug(attributeId: number, slug: string, lang?: string): Promise<AttributeTerm | null> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', `wc/v3/products/attributes/${attributeId}/terms`)}?slug=${slug}&wpml_language=${language}`, {
            headers: getAuthHeaders(),
            next: { revalidate: 86400 }
        });

        if (!response.ok) {
            return null;
        }

        const terms: AttributeTerm[] = await response.json();
        return terms.length > 0 ? terms[0] : null;
    } catch (error) {
        console.error(`Error fetching term for attribute ${attributeId} and slug ${slug}:`, error);
        return null;
    }
}

/**
 * Cached version of fetchAttributeTerms using unstable_cache
 * Cache for 24 hours (86400 seconds) with attribute and language-specific keys
 */
export const fetchAttributeTerms = unstable_cache(
    async (attributeId: number, lang?: string): Promise<AttributeTerm[]> => {
        try {
            const language = await resolveLanguage(lang);
            const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', `wc/v3/products/attributes/${attributeId}/terms`)}?per_page=100&hide_empty=true&wpml_language=${language}`, {
                headers: getAuthHeaders(),
                next: { revalidate: 86400 }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch attribute terms');
            }

            const terms: AttributeTerm[] = await response.json();
            return terms;
        } catch (error) {
            console.error(`Error fetching terms for attribute ${attributeId}:`, error);
            return [];
        }
    },
    ['attribute-terms-cache'],
    { revalidate: 86400, tags: ['attributes'] }
);

export async function fetchSubCategoriesAction(parentId: number, lang?: string) {
    return fetchSubCategories(parentId, lang);
}

export async function fetchProductsAction(
    search: string = '',
    page: number = 1,
    perPage: number = 24,
    categoryId?: number,
    brandId?: number,
    minPrice?: number,
    maxPrice?: number,
    orderBy: 'date' | 'price' | 'popularity' | 'rating' = 'date',
    order: 'asc' | 'desc' = 'desc',
    lang?: string
) {
    return fetchProducts(search, page, perPage, categoryId, brandId, minPrice, maxPrice, orderBy, order, [], lang);
}

export async function fetchProductAttributes(lang?: string): Promise<{ id: number; name: string; slug: string }[]> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/v3/products/attributes')}?per_page=100&wpml_language=${language}`, {
            headers: getAuthHeaders(),
            next: { revalidate: 86400 }
        });

        if (!response.ok) {
            throw new Error('Failed to fetch product attributes');
        }

        const attributes = await response.json();
        return attributes.map((a: { id: number; name: string; slug: string }) => ({
            id: a.id,
            name: a.name,
            slug: a.slug
        }));
    } catch (error) {
        console.error('Error fetching product attributes:', error);
        return [];
    }
}

// ─── Checkout ─────────────────────────────────────────────────────────────────

export interface PlaceOrderResult {
    success: boolean;
    orderId?: number;
    orderKey?: string;
    paymentMethod?: string;  // the WC payment_method id saved on the order
    paymentUrl?: string;     // the WooCommerce-provided redirect URL (Mollie / gateway)
    error?: string;
    errors?: Record<string, string>; // Field-specific errors (e.g., billing_address: "Postcode invalid")
}

interface CartItemInput {
    id: string;       // WooCommerce product ID (as string)
    quantity: number;
}

/**
 * Server action called from the checkout form.
 * FormData fields: first_name, last_name, email, phone, address_1, address_2,
 *   city, state, postcode, country, company, customer_note,
 *   shipping_method, cart (JSON-encoded CartItemInput[])
 */
export async function placeOrder(formData: FormData, lang?: string): Promise<PlaceOrderResult> {
    try {
        const get = (key: string) => (formData.get(key) as string | null) ?? '';

        const cartToken = get('cartToken'); // Passed from frontend to maintain session
        if (!cartToken) {
            return { success: false, error: 'Session expired or cart is empty. Please refresh the page.' };
        }

        const checkoutId = get('checkout_id');

        // Idempotency Check: Look for existing order with this checkout ID
        if (checkoutId) {
            const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
            const authHeaders = getAuthHeaders();
            
            // Search for orders with this checkout_id in metadata via standard REST API
            const searchResponse = await fetch(`${WP_URL}/wp-json/wc/v3/orders?search=${checkoutId}`, {
                headers: authHeaders,
                cache: 'no-store'
            });

            if (searchResponse.ok) {
                const existingOrders = await searchResponse.json();
                if (Array.isArray(existingOrders) && existingOrders.length > 0) {
                    const order = existingOrders[0];
                    console.log('Idempotency hit: returning existing order', order.id);
                    return {
                        success: true,
                        orderId: order.id,
                        orderKey: order.order_key,
                        paymentMethod: order.payment_method,
                        paymentUrl: order.payment_url,
                    };
                }
            }
        }

        const rawCountry = get('country') || 'NL';

        const billing = {
            first_name: get('first_name'),
            last_name: get('last_name'),
            company: get('company'),
            address_1: get('address_1'),
            address_2: get('address_2'),
            city: get('city'),
            state: get('state'),
            postcode: formatPostcode(get('postcode'), rawCountry),
            country: rawCountry,
            email: get('email'),
            phone: get('phone'),
        };

        const shippingOption = get('billing_option') || 'same';
        const shipping = {
            first_name: shippingOption === 'different' ? get('billing_first_name') : billing.first_name,
            last_name: shippingOption === 'different' ? get('billing_last_name') : billing.last_name,
            company: shippingOption === 'different' ? '' : billing.company,
            address_1: shippingOption === 'different' ? get('billing_address_1') : billing.address_1,
            address_2: '',
            city: shippingOption === 'different' ? get('billing_city') : billing.city,
            state: shippingOption === 'different' ? get('billing_state') : billing.state,
            postcode: shippingOption === 'different' ? formatPostcode(get('billing_postcode'), rawCountry) : billing.postcode,
            country: billing.country, // frontend only has one country field currently, but could be separate
        };

        const paymentMethodId = get('payment_method_id') || 'bacs';

        const checkoutPayload = {
            payment_method: paymentMethodId,
            billing_address: billing,
            shipping_address: shipping,
            customer_note: get('customer_note'),
            // Save checkout_id in order metadata for idempotency tracking
            meta_data: checkoutId ? [{ key: '_checkout_id', value: checkoutId }] : []
        };

        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
        const language = await resolveLanguage(lang);

        const session = await getAuthSession();
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
            'Cart-Token': cartToken,
        };

        if (session?.token) {
            headers['Authorization'] = `Bearer ${session.token}`;
        }

        // Use Store API to place the order, which natively calls the payment gateway
        const response = await fetch(`${WP_URL}/wp-json/wc/store/v1/checkout?wpml_language=${language}`, {
            method: 'POST',
            headers,
            body: JSON.stringify(checkoutPayload),
            cache: 'no-store'
        });

        const result = await response.json();

        if (!response.ok) {
            console.error('Store API checkout error:', result);
            
            // Extract detailed field-specific errors if available (e.g., "The provided postcode / ZIP is not valid")
            let fieldErrors: Record<string, string> = {};
            if (result.data?.params) {
                Object.entries(result.data.params).forEach(([key, val]) => {
                    if (typeof val === 'string') {
                        fieldErrors[key] = val;
                    }
                });
            }

            return { 
                success: false, 
                error: result?.message || 'Failed to place order.',
                errors: Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined
            };
        }

        const redirectUrl: string | undefined =
            result?.payment_result?.redirect_url || result?.payment_url || undefined;

        const isOnlinePayment = paymentMethodId.startsWith('mollie_wc_gateway');

        // For Mollie / online gateways we expect a redirect URL.
        // If WooCommerce/Mollie failed to initialise the payment and did not
        // provide a redirect, surface a clear error instead of pretending
        // the checkout succeeded.
        if (isOnlinePayment && !redirectUrl) {
            const paymentStatus = result?.payment_result?.payment_status;
            const baseMessage =
                result?.message ||
                'Payment could not be initialized. Please try again or use a different payment method.';
            const fullMessage = paymentStatus
                ? `${baseMessage} (status: ${paymentStatus}).`
                : baseMessage;

            console.error('Mollie payment initialisation failed:', {
                paymentStatus,
                paymentResult: result?.payment_result,
            });

            return {
                success: false,
                error: fullMessage,
            };
        }

        return {
            success: true,
            orderId: result.order_id || result.id,
            orderKey: result.order_key,
            paymentMethod: paymentMethodId,
            paymentUrl: redirectUrl,
        };
    } catch (error) {
        console.error('placeOrder action error:', error);
        return { success: false, error: 'An unexpected error occurred. Please try again.' };
    }
}

export async function fetchCurrentCustomer(lang?: string): Promise<Customer | null> {
    try {
        const customer = await getCustomer("me", lang);
        return customer;
    } catch (error) {
        console.error("Error fetching current customer:", error);
        return null;
    }
}