import { getAuthSession } from "@/lib/auth";
import { Customer } from "./types";
import { resolveLanguage } from "./language";

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';

export async function getCustomer(id: number | "me" = "me", lang?: string): Promise<Customer | null> {
    const session = await getAuthSession();

    if (!session || !session.token || !session.user?.id) {
        return null;
    }

    const targetId = id === "me" ? session.user.id : id;
    const language = await resolveLanguage(lang);
    const url = `${WP_URL}/wp-json/wc/v3/customers/${targetId}?wpml_language=${language}`;

    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

        if (!key || !secret) {
            console.error("Missing WooCommerce API credentials");
            return null;
        }

        const auth = Buffer.from(`${key}:${secret}`).toString('base64');

        const response = await fetch(url, {
            headers: {
                Authorization: `Basic ${auth}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Failed to fetch customer (URL: ${url}, Status: ${response.status}):`, text);
            return null;
        }

        const data = await response.json();
        return data as Customer;
    } catch (error) {
        console.error("Error fetching customer:", error);
        return null;
    }
}

export async function updateCustomer(
    id: number | "me",
    data: Partial<Customer>,
    lang?: string
): Promise<{ success: boolean; data?: Customer; error?: string }> {
    const session = await getAuthSession();

    if (!session || !session.token || !session.user?.id) {
        return { success: false, error: "Not authenticated" };
    }

    const targetId = id === "me" ? session.user.id : id;
    const language = await resolveLanguage(lang);
    const url = `${WP_URL}/wp-json/wc/v3/customers/${targetId}?wpml_language=${language}`;

    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

        if (!key || !secret) {
            return { success: false, error: "Server configuration error" };
        }

        const auth = Buffer.from(`${key}:${secret}`).toString('base64');

        const response = await fetch(url, {
            method: 'POST', // WooCommerce API uses POST or PUT to update
            headers: {
                Authorization: `Basic ${auth}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
            cache: "no-store",
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Failed to update customer (URL: ${url}, Status: ${response.status}):`, text);

            // Try to parse the error message from WP response
            try {
                const errorData = JSON.parse(text);
                return { success: false, error: errorData.message || `Failed to update profile. Status: ${response.status}` };
            } catch (e) {
                return { success: false, error: `Failed to update profile. Status: ${response.status}` };
            }
        }

        const result = await response.json();
        return { success: true, data: result as Customer };
    } catch (error) {
        console.error("Error updating customer:", error);
        return { success: false, error: "An unexpected error occurred." };
    }
}
