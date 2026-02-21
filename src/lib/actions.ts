"use server";

import { Brand, AttributeTerm } from "./api/types";
import { createOrder, CreateOrderPayload } from "./api/orders";
import { getAuthSession } from "./auth";
import { getCustomer } from "./api/customers";
import { Customer } from "./api/types";
const WP_API_URL = 'https://mps.digital-monkey.in/wp-json/wp/v2/posts';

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
            shippingLines.push({
                method_id: shippingMethod.split(':')[0] || shippingMethod,
                method_title: shippingMethod, // Let WooCommerce resolve the correct title
                total: '0.00' // It's safer to not calculate totals locally if passing a predefined quote, let WC recalc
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
            payment_method_title: paymentMethodId, // Store API typically passes back the title, or WooCommerce resolves it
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
