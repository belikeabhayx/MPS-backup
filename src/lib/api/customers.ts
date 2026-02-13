import { getAuthSession } from "@/lib/auth";
import { Customer } from "./types";

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL;

export async function getCustomer(id: number | "me" = "me"): Promise<Customer | null> {
    const session = await getAuthSession();

    if (!session || !session.token) {
        return null;
    }

    const endpoint = id === "me" ? "me" : id;

    try {
        const response = await fetch(`${WP_URL}/wp-json/wc/v3/customers/${endpoint}`, {
            headers: {
                Authorization: `Bearer ${session.token}`,
            },
            cache: "no-store",
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Failed to fetch customer (Endpoint: ${endpoint}, Status: ${response.status}):`, text);
            return null;
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching customer:", error);
        return null;
    }
}
