import { CartItem } from "@/store/useCartStore";
import { resolveLanguage } from "./language";

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL || 'https://mps.digital-monkey.in';

/*
 * Note: The Store API `/wc/store/v1/cart` uses user sessions, not basic auth.
 * To interact with a specific user's cart, we either need a nonce (if logged in on WP) 
 * or a server-maintained session token (Cart-Token header). 
 * 
 * For simplicity in a headless setup, we can POST the local Zustand cart to `/wc/store/v1/cart/extensions`
 * or process it entirely on the fly to fetch accurate totals, but Woocommerce expects the 
 * items to physically exist in a server session if we want it to calculate taxes perfectly.
 */

// Helper to construct a temporary Store API request
// In a true headless setup, you maintain the `Cart-Token` returned in the header of the first
// /wc/store/v1/cart request so the server remembers this guest's cart.

/**
 * Sync the Zustand cart items to the WooCommerce Store API and return the full calculated response.
 * Uses a stateless approach by clearing the session cart and re-adding everything, 
 * or you can pass a `cartToken` to maintain session.
 */
export async function fetchLiveCart(
    items: CartItem[],
    cartToken?: string,
    billingAddress?: Record<string, string>,
    shippingAddress?: Record<string, string>,
    shippingMethod?: string,
    lang?: string
) {
    try {
        const language = await resolveLanguage(lang);
        const langQuery = `?wpml_language=${language}`;

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        if (cartToken) {
            headers['Cart-Token'] = cartToken;
        }

        // 1. If we have a token, we might want to clear items first or ensure it matches
        // For absolute robustness, the best way in Next.js + Zustand + WC API is to 
        // simply send the items array to the "Add to Cart" or "Update items" endpoints.

        // To keep it simple, let's fetch the empty cart to get a token if we don't have one
        if (!cartToken) {
            const initialRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, { headers, cache: 'no-store' });
            const returnedToken = initialRes.headers.get('cart-token');
            if (returnedToken) {
                headers['Cart-Token'] = returnedToken;
                cartToken = returnedToken;
            }
        }

        // 2. Add / Sync Items
        // Store API requires adding products one by one, or using the batch update.
        // If the cart is already populated in session, we might need to clear it or diff it.
        // A simpler way for calculation is to use the /wc/v3 or calculate directly if Store API is too stateful.
        // Let's use the Store API by POSTing the items.
        // First get current items
        const currentCartRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items${langQuery}`, { headers, cache: 'no-store' });
        const currentItems = currentCartRes.ok ? await currentCartRes.json() : [];

        // Remove existing items that aren't in our Zustand cart or have wrong quantities
        for (const cItem of currentItems) {
            const match = items.find(i => Number(i.id) === cItem.id || Number(i.id) === cItem.product_id); // store API uses .id for line item keys
            if (!match) {
                await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items/${cItem.key}${langQuery}`, { method: 'DELETE', headers });
            } else if (match.quantity !== cItem.quantity) {
                await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items/${cItem.key}${langQuery}`, {
                    method: 'PUT',
                    headers,
                    body: JSON.stringify({ quantity: match.quantity })
                });
            }
        }

        // Add NEW items from Zustand that aren't in the WooCommerce cart
        for (const item of items) {
            const match = currentItems.find((c: any) => c.product_id === Number(item.id));
            if (!match) {
                await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/add-item${langQuery}`, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        id: item.id,
                        quantity: item.quantity
                    })
                });
            }
        }

        // 3. Update Addresses for accurate Shipping and Taxes
        if (billingAddress || shippingAddress) {
            await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/update-customer${langQuery}`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    billing_address: billingAddress || {},
                    shipping_address: shippingAddress || {}
                })
            });
        }

        // 4. Select Shipping Method
        if (shippingMethod) {
            await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/select-shipping-rate${langQuery}`, {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    package_id: 0,
                    rate_id: shippingMethod
                })
            });
        }

        // 5. Fetch Final State
        const finalRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, { headers, cache: 'no-store' });
        const finalData = await finalRes.json();

        return {
            cartToken,
            data: finalData,
            success: true
        };

    } catch (e) {
        console.error("Cart API Error", e);
        return { success: false, data: null, error: String(e) };
    }
}
