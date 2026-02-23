"use server";

import { Brand, AttributeTerm } from "./api/types";
import { createOrder, CreateOrderPayload } from "./api/orders";
import { getAuthSession } from "./auth";
import { getCustomer } from "./api/customers";
import { Customer } from "./api/types";
import { fetchLiveCart } from "./api/cart";
import { CartItem } from "@/store/useCartStore";
const WP_API_URL = 'https://mps.digital-monkey.in/wp-json/wp/v2/posts';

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
    shippingMethod?: string
) {
    return fetchLiveCart(items, cartToken, billingAddress, shippingAddress, shippingMethod);
}

/**
 * Fetch the free shipping minimum order amount from WooCommerce shipping zones.
 * Iterates all zones, finds the first enabled `free_shipping` method, and returns its min_amount.
 * Returns null if no free shipping rule is configured.
 * Cached for 1 hour (revalidate: 3600).
 */
export async function fetchFreeShippingThreshold(): Promise<number | null> {
    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;
        const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';

        if (!key || !secret) return null;
        const auth = Buffer.from(`${key}:${secret}`).toString('base64');
        const headers = { Authorization: `Basic ${auth}` };

        // 1. Get all shipping zones
        const zonesRes = await fetch(`${WP_URL}/wp-json/wc/v3/shipping/zones`, {
            headers,
            next: { revalidate: 3600 }, // cache for 1 hour — changes rarely
        });
        if (!zonesRes.ok) return null;
        const zones: Array<{ id: number; name: string }> = await zonesRes.json();

        // 2. Check each zone's methods for a free_shipping rule
        for (const zone of zones) {
            const methodsRes = await fetch(`${WP_URL}/wp-json/wc/v3/shipping/zones/${zone.id}/methods`, {
                headers,
                next: { revalidate: 3600 },
            });
            if (!methodsRes.ok) continue;
            const methods: Array<{
                method_id: string;
                enabled: boolean;
                settings: { min_amount?: { value: string } };
            }> = await methodsRes.json();

            const freeShipping = methods.find(m => m.method_id === 'free_shipping' && m.enabled);
            if (freeShipping) {
                const minAmount = parseFloat(freeShipping.settings?.min_amount?.value ?? '0');
                if (minAmount > 0) return minAmount;
            }
        }

        return null; // no free shipping threshold configured
    } catch (e) {
        console.error('fetchFreeShippingThreshold error:', e);
        return null;
    }
}

function getAuthHeaders() {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

    if (!key || !secret) {
        throw new Error('WooCommerce Consumer Key or Secret is missing in environment variables.');
    }

    const auth = Buffer.from(`${key}:${secret}`).toString('base64');
    return {
        Authorization: `Basic ${auth}`
    };
}

export async function fetchBrands(): Promise<Brand[]> {
    try {
        console.log("Calling fetchBrands (direct, bypass cache)...");
        // 1. Fetch all brands from the brand taxonomy
        const brandsResponse = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/v3/products/brands')}?per_page=100&hide_empty=true`, {
            headers: getAuthHeaders(),
            next: { revalidate: 86400 }
        });

        if (!brandsResponse.ok) {
            console.error(`Failed to fetch brands taxonomy: ${brandsResponse.status}`);
            return [];
        }

        const brandsTaxonomy: Brand[] = await brandsResponse.json();

        console.log(`Successfully fetched ${brandsTaxonomy.length} brand taxonomy items.`);
        return brandsTaxonomy;
    } catch (error) {
        console.error('Error fetching dynamic brands:', error);
        return [];
    }
}

/*
export const fetchBrands = unstable_cache(
    async (): Promise<Brand[]> => {
        ...
    },
    ['brands-cache'],
    { revalidate: 86400, tags: ['brands'] }
);
*/

export async function fetchAttributeTerms(attributeId: number): Promise<AttributeTerm[]> {
    try {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', `wc/v3/products/attributes/${attributeId}/terms`)}?per_page=100&hide_empty=true`, {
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
}

export async function fetchProductAttributes(): Promise<{ id: number; name: string; slug: string }[]> {
    try {
        const response = await fetch(`${WP_API_URL.replace('wp/v2/posts', 'wc/v3/products/attributes')}?per_page=100`, {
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
export async function placeOrder(formData: FormData): Promise<PlaceOrderResult> {
    try {
        const get = (key: string) => (formData.get(key) as string | null) ?? '';

        // Parse cart items submitted from client
        const cartJson = get('cart');
        let cartItems: CartItemInput[] = [];
        try {
            cartItems = JSON.parse(cartJson);
        } catch {
            return { success: false, error: 'Invalid cart data.' };
        }

        if (!cartItems.length) {
            return { success: false, error: 'Your cart is empty.' };
        }

        const lineItems = cartItems.map((item) => ({
            product_id: parseInt(item.id, 10),
            quantity: item.quantity,
        }));

        const billing = {
            first_name: get('first_name'),
            last_name: get('last_name'),
            company: get('company'),
            address_1: get('address_1'),
            address_2: get('address_2'),
            city: get('city'),
            state: get('state'),
            postcode: get('postcode'),
            country: get('country'),
            email: get('email'),
            phone: get('phone'),
        };

        const shippingMethod = get('shipping_method'); // rate id from store API (e.g. flat_rate:1)

        const shippingLines: CreateOrderPayload['shipping_lines'] = [];

        if (shippingMethod) {
            // Fix #3: Use real shipping total sent from client (from apiCartData.totals.total_shipping)
            const shippingTotal = get('shipping_total') || '0.00';
            shippingLines.push({
                method_id: shippingMethod.split(':')[0] || shippingMethod,
                method_title: getPaymentMethodTitle(shippingMethod),
                total: shippingTotal,
            });
        }

        // Optionally attach customer ID if logged in
        let customerId: number | undefined;
        try {
            const session = await getAuthSession();
            if (session?.user?.id) customerId = session.user.id;
        } catch { /* guest checkout — no session required */ }

        // Resolve payment method from form
        const paymentMethodId = get('payment_method_id') || 'bacs';

        const payload: CreateOrderPayload = {
            payment_method: paymentMethodId,
            // Fix #4: Use human-readable title, not the raw method ID
            payment_method_title: getPaymentMethodTitle(paymentMethodId),
            set_paid: false,
            billing,
            shipping: {
                first_name: billing.first_name,
                last_name: billing.last_name,
                company: billing.company,
                address_1: billing.address_1,
                address_2: billing.address_2,
                city: billing.city,
                state: billing.state,
                postcode: billing.postcode,
                country: billing.country,
            },
            line_items: lineItems,
            shipping_lines: shippingLines,
            customer_note: get('customer_note'),
            ...(customerId ? { customer_id: customerId } : {}),
        };

        const result = await createOrder(payload);

        if (!result.success) {
            return { success: false, error: result.error };
        }

        return {
            success: true,
            orderId: result.data.id,
            orderKey: result.data.order_key,
            paymentMethod: paymentMethodId,
            paymentUrl: result.data.payment_url || undefined,
        };
    } catch (error) {
        console.error('placeOrder action error:', error);
        return { success: false, error: 'An unexpected error occurred. Please try again.' };
    }
}

export async function fetchCurrentCustomer(): Promise<Customer | null> {
    try {
        const customer = await getCustomer("me");
        return customer;
    } catch (error) {
        console.error("Error fetching current customer:", error);
        return null;
    }
}
