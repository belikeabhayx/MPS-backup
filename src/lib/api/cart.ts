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
    lang?: string,
    authToken?: string
) {
    try {
        const language = await resolveLanguage(lang);
        const langQuery = `?wpml_language=${language}`;

        let currentCartToken = cartToken;
        let currentNonce = '';

        const getHeaders = () => {
            const h: Record<string, string> = {
                'Content-Type': 'application/json',
            };
            if (currentCartToken) h['Cart-Token'] = currentCartToken;
            if (currentNonce) h['Nonce'] = currentNonce;
            if (authToken) h['Authorization'] = `Bearer ${authToken}`;
            return h;
        };

        const updateFromResponse = (res: Response) => {
            const token = res.headers.get('cart-token');
            if (token) currentCartToken = token;
            const nonce = res.headers.get('nonce');
            if (nonce) currentNonce = nonce;
        };

        // 1. Initial request to establish session/get token & nonce
        const initialRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, { 
            headers: getHeaders(), 
            cache: 'no-store' 
        });
        updateFromResponse(initialRes);

        // 2. Add / Sync Items
        const currentCartRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items${langQuery}`, { 
            headers: getHeaders(), 
            cache: 'no-store' 
        });
        updateFromResponse(currentCartRes);
        const currentItems = currentCartRes.ok ? await currentCartRes.json() : [];

        // Track which Zustand items have been matched to existing WooCommerce items
        const matchedZustandIds = new Set<string>();

        // Remove existing items that aren't in our Zustand cart or are duplicates
        for (const cItem of currentItems) {
            // Match against Zustand items. Match by item ID (could be product or variation ID)
            const match = items.find(i => 
                (Number(i.id) === cItem.id || Number(i.id) === cItem.product_id) && 
                !matchedZustandIds.has(i.id)
            );

            if (!match) {
                // Not in Zustand store OR we already matched this product (duplicate in session)
                const delRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items/${cItem.key}${langQuery}`, { 
                    method: 'DELETE', 
                    headers: getHeaders() 
                });
                updateFromResponse(delRes);
            } else {
                matchedZustandIds.add(match.id);
                // Update quantity if discrepancy exists
                if (match.quantity !== cItem.quantity) {
                    const putRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/items/${cItem.key}${langQuery}`, {
                        method: 'PUT',
                        headers: getHeaders(),
                        body: JSON.stringify({ quantity: match.quantity })
                    });
                    updateFromResponse(putRes);
                }
            }
        }

        // Add NEW items from Zustand that weren't found in WooCommerce
        for (const item of items) {
            if (!matchedZustandIds.has(item.id)) {
                const addRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/add-item${langQuery}`, {
                    method: 'POST',
                    headers: getHeaders(),
                    body: JSON.stringify({
                        id: item.id,
                        quantity: item.quantity
                    })
                });
                updateFromResponse(addRes);
            }
        }

        // 3. Update Addresses
        if (billingAddress || shippingAddress) {
            const updateRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/update-customer${langQuery}`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify({
                    billing_address: billingAddress || {},
                    shipping_address: shippingAddress || {}
                })
            });
            updateFromResponse(updateRes);
            if (!updateRes.ok) {
                const err = await updateRes.json();
                console.error("Update customer error:", err);
                // Extract detailed field-specific errors if available (e.g., "The provided postcode / ZIP is not valid")
                let fieldErrors: Record<string, string> = {};
                if (err.data?.params) {
                    Object.entries(err.data.params).forEach(([key, val]) => {
                        if (typeof val === 'string') fieldErrors[key] = val;
                    });
                }
                return { 
                    success: false, 
                    data: null, 
                    error: err?.message || 'Failed to update address.',
                    errors: Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined
                };
            }
        }

        // 4. Select Shipping Method
        if (shippingMethod) {
            const selectRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart/select-shipping-rate${langQuery}`, {
                method: 'POST',
                headers: getHeaders(),
                body: JSON.stringify({
                    package_id: 0,
                    rate_id: shippingMethod
                })
            });
            updateFromResponse(selectRes);
            if (!selectRes.ok) {
                const err = await selectRes.json();
                console.error("Select shipping rate error:", err);
            }
        }

        // 5. Fetch Final State
        const finalRes = await fetch(`${WP_URL}/wp-json/wc/store/v1/cart${langQuery}`, { 
            headers: getHeaders(), 
            cache: 'no-store' 
        });
        updateFromResponse(finalRes);
        const finalData = await finalRes.json();

        // Check for shipping issues in final response
        if (finalData.shipping_rates && finalData.shipping_rates.length > 0) {
            const rates = finalData.shipping_rates[0].shipping_rates;
            if (rates.length === 0) {
                console.warn("WooCommerce returned zero shipping rates for address:", shippingAddress);
            }
        } else {
            console.warn("No shipping rates object in WooCommerce response");
        }

        return {
            cartToken: currentCartToken,
            nonce: currentNonce,
            data: finalData,
            success: true
        };

    } catch (e) {
        console.error("Cart API Error", e);
        return { success: false, data: null, error: String(e) };
    }
}
