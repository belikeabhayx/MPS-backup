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

            // Map WP User 'name' (Display Name) to our Customer 'display_name'
            if (data.name) {
                // @ts-ignore
                data.display_name = data.name;
            }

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

export async function updateCustomer(id: number | "me", data: Partial<Customer>): Promise<{ success: boolean; data?: Customer; error?: string }> {
    const session = await getAuthSession();

    if (!session || !session.token) {
        return { success: false, error: "Not authenticated" };
    }

    let url = `${WP_URL}/wp-json/wc/v3/customers/${id}`;
    if (id === "me") {
        url = `${WP_URL}/wp-json/wp/v2/users/me`;
    }

    try {
        const response = await fetch(url, {
            method: 'POST',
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
