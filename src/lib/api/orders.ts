const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';
import { resolveLanguage } from './language';

function getAuthHeaders() {
    const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
    const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

    if (!key || !secret) {
        throw new Error('WooCommerce Consumer Key or Secret is missing.');
    }

    const auth = Buffer.from(`${key}:${secret}`).toString('base64');
    return {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/json',
    };
}

// ─── Types ───────────────────────────────────────────────────────────────────

export interface OrderBilling {
    first_name: string;
    last_name: string;
    company?: string;
    address_1: string;
    address_2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    email: string;
    phone: string;
}

export interface OrderShipping {
    first_name: string;
    last_name: string;
    company?: string;
    address_1: string;
    address_2?: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
}

export interface OrderLineItem {
    product_id: number;
    quantity: number;
    /** Optional: set for variable products */
    variation_id?: number;
}

export interface OrderShippingLine {
    id: number;
    method_title: string;
    method_id: string;
    total: string;
}

export interface OrderCouponLine {
    id: number;
    code: string;
    discount: string;
}

export interface CreateOrderPayload {
    payment_method: string;
    payment_method_title: string;
    set_paid: boolean;
    billing: OrderBilling;
    shipping?: OrderShipping;
    line_items: OrderLineItem[];
    shipping_lines?: Array<{
        method_id: string;
        method_title: string;
        total: string;
    }>;
    customer_note?: string;
    customer_id?: number;
}

export interface Order {
    id: number;
    status: string;
    order_key: string;
    number: string;
    total: string;
    total_tax: string;
    shipping_total: string;
    discount_total: string;
    currency: string;
    currency_symbol: string;
    billing: OrderBilling;
    shipping: OrderShipping;
    line_items: Array<{
        id: number;
        name: string;
        product_id: number;
        variation_id: number;
        quantity: number;
        sku: string;
        price: number;
        subtotal: string;
        subtotal_tax: string;
        total: string;
        total_tax: string;
        image?: { id: string; src: string };
        meta_data: Array<{ key: string; value: string; display_key: string; display_value: string }>;
    }>;
    shipping_lines: OrderShippingLine[];
    coupon_lines: OrderCouponLine[];
    tax_lines: Array<{
        id: number;
        rate_code: string;
        rate_id: number;
        label: string;
        compound: boolean;
        tax_total: string;
        shipping_tax_total: string;
        rate_percent: number;
    }>;
    date_created: string;
    date_modified: string;
    date_paid: string | null;
    date_completed: string | null;
    payment_method: string;
    payment_method_title: string;
    transaction_id: string;
    customer_note: string;
    customer_id: number;
    needs_payment: boolean;
    payment_url: string;
}

// ─── API functions ────────────────────────────────────────────────────────────

/**
 * Create a new WooCommerce order using consumer-key auth (server-side only).
 */
export async function createOrder(
    payload: CreateOrderPayload,
    lang?: string
): Promise<{ success: true; data: Order } | { success: false; error: string }> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(`${WP_URL}/wp-json/wc/v3/orders?wpml_language=${language}`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify(payload),
            cache: 'no-store',
        });

        const data = await response.json();

        if (!response.ok) {
            const message =
                data?.message ??
                `Failed to create order. Status: ${response.status}`;
            console.error('createOrder error:', message, data);
            return { success: false, error: message };
        }

        return { success: true, data: data as Order };
    } catch (error) {
        console.error('createOrder exception:', error);
        return { success: false, error: 'An unexpected error occurred while placing your order.' };
    }
}

/**
 * Fetch orders for a specific customer (by customer_id) using consumer-key auth.
 */
export async function getOrdersByCustomer(
    customerId: number,
    lang?: string
): Promise<Order[]> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(
            `${WP_URL}/wp-json/wc/v3/orders?customer=${customerId}&per_page=20&orderby=date&order=desc&wpml_language=${language}`,
            {
                headers: getAuthHeaders(),
                cache: 'no-store',
            }
        );

        if (!response.ok) {
            console.error('getOrdersByCustomer failed:', response.status);
            return [];
        }

        return (await response.json()) as Order[];
    } catch (error) {
        console.error('getOrdersByCustomer exception:', error);
        return [];
    }
}

/**
 * Fetch a single WooCommerce order by ID using consumer-key auth.
 */
export async function getOrderById(
    orderId: number,
    lang?: string
): Promise<Order | null> {
    try {
        const language = await resolveLanguage(lang);
        const response = await fetch(
            `${WP_URL}/wp-json/wc/v3/orders/${orderId}?wpml_language=${language}`,
            {
                headers: getAuthHeaders(),
                cache: 'no-store',
            }
        );

        if (!response.ok) {
            console.error('getOrderById failed:', response.status, orderId);
            return null;
        }

        return (await response.json()) as Order;
    } catch (error) {
        console.error('getOrderById exception:', error);
        return null;
    }
}
