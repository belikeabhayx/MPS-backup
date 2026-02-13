import { getAuthSession } from "@/lib/auth";
import { Customer } from "./types";

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL;

export async function getCustomer(id: number | "me" = "me"): Promise<Customer | null> {
    const session = await getAuthSession();

    if (!session || !session.token) {
        return null;
    }

    let url = `${WP_URL}/wp-json/wc/v3/customers/${id}`;
    if (id === "me") {
        url = `${WP_URL}/wp-json/wp/v2/users/me?context=edit`;
    }

    try {
        const response = await fetch(url, {
            headers: {
                Authorization: `Bearer ${session.token}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Failed to fetch customer (URL: ${url}, Status: ${response.status}):`, text);
            return null;
        }

        const data = await response.json();
        console.log("Raw User API Response:", data);

        // Map WP User format to Customer format if needed (WP User api structure differs slightly from WC Customer)
        if (id === "me") {
            // Ensure billing/shipping exist to verify Customer type compatibility, 
            // though WP/v2/users/me might strictly be user fields. 
            // WC typically adds billing/shipping to user meta or extended response? 
            // safely default them.
            if (!data.billing) data.billing = {};
            if (!data.shipping) data.shipping = {};
            // WP API uses 'name' for display name usually, but 'first_name', 'last_name', 'email' should be there if context=edit
            // or sometimes nested in 'meta'. But assuming standard fields for now.
            // If data comes back as { id, name, slug... } we might need to map it.
            // Let's rely on what the user said: "get and post request" to this endpoint.
        }

        return data as Customer;
    } catch (error) {
        console.error("Error fetching customer:", error);
        return null;
    }
}

export async function updateCustomer(id: number | "me", data: Partial<Customer>): Promise<Customer | null> {
    const session = await getAuthSession();

    if (!session || !session.token) {
        return null;
    }

    let url = `${WP_URL}/wp-json/wc/v3/customers/${id}`;
    if (id === "me") {
        url = `${WP_URL}/wp-json/wp/v2/users/me`;
    }

    try {
        const response = await fetch(url, {
            method: 'POST', // WP REST API often uses POST for updates on existing resources, or PUT. User said "post request".
            headers: {
                Authorization: `Bearer ${session.token}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
            cache: "no-store",
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Failed to update customer (URL: ${url}, Status: ${response.status}):`, text);
            return null;
        }

        const result = await response.json();
        return result as Customer;
    } catch (error) {
        console.error("Error updating customer:", error);
        return null;
    }
}
