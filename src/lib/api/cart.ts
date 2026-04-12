import { CartItem } from "@/store/useCartStore";
import { resolveLanguage } from "./language";

// ✅ No NEXT_PUBLIC_ — this runs server-side only (API routes / Server Actions)
const WP_URL = process.env.WOOCOMMERCE_URL || "https://mps.digital-monkey.in";

/*
 * Note: The Store API `/wc/store/v1/cart` uses user sessions, not basic auth.
 * To interact with a specific user's cart, we either need a nonce (if logged in on WP)
 * or a server-maintained session token (Cart-Token header).
 *
 * For simplicity in a headless setup, we sync the local Zustand cart to a WooCommerce
 * server session identified by `cartToken`. The token is returned on first request and
 * must be persisted (e.g. in a cookie or Zustand) for subsequent calls.
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export interface WooCartItem {
  key: string;
  id: number;
  product_id: number;
  variation_id: number;
  quantity: number;
}

export interface WooCartData {
  items: any[];
  coupons: any[];
  fees: any[];
  items_count: number;
  items_weight: number;
  needs_shipping: boolean;
  needs_payment: boolean;
  shipping_rates: Array<{
    package_id: number;
    shipping_rates: Array<{
      rate_id: string;
      name: string;
      description: string;
      delivery_time: string;
      price: string;
      taxes: string;
      instance_id: number;
      method_id: string;
      meta_data: any[];
      selected: boolean;
      currency_code: string;
      currency_symbol: string;
      currency_minor_unit: number;
      currency_decimal_separator: string;
      currency_thousand_separator: string;
      currency_prefix: string;
      currency_suffix: string;
    }>;
  }>;
  shipping_address: Record<string, any>;
  billing_address: Record<string, any>;
  totals: {
    total_items: string;
    total_items_tax: string;
    total_fees: string;
    total_fees_tax: string;
    total_discount: string;
    total_discount_tax: string;
    total_shipping: string;
    total_shipping_tax: string;
    total_price: string;
    total_tax: string;
    tax_lines: any[];
    currency_code: string;
    currency_symbol: string;
    currency_minor_unit: number;
    currency_decimal_separator: string;
    currency_thousand_separator: string;
    currency_prefix: string;
    currency_suffix: string;
  };
  payment_methods: string[];
  errors: any[];
  extensions: Record<string, any>;
}

export interface SyncResult {
  success: boolean;
  data: WooCartData | null;
  cartToken?: string;
  nonce?: string;
  error?: string;
  errors?: Record<string, string>;
}

// ─── Main Function ────────────────────────────────────────────────────────────

/**
 * Sync the Zustand cart items to the WooCommerce Store API and return the full
 * calculated cart response (totals, taxes, shipping rates, etc.).
 *
 * Pass `cartToken` from a previous call (stored in a cookie / Zustand) to
 * maintain the same guest session across page loads.
 */
export async function fetchLiveCart(
  items: CartItem[],
  cartToken?: string,
  billingAddress?: Record<string, string>,
  shippingAddress?: Record<string, string>,
  shippingMethod?: string,
  lang?: string,
  authToken?: string
): Promise<SyncResult> {
  try {
    const language = await resolveLanguage(lang);
    const langQuery = `?wpml_language=${language}`;

    // ── Session state ──────────────────────────────────────────────────────
    let currentCartToken = cartToken;
    let currentNonce = "";

    // ── Helpers ────────────────────────────────────────────────────────────

    /** Build request headers, injecting the latest token / nonce each time. */
    const getHeaders = (): Record<string, string> => {
      const h: Record<string, string> = { "Content-Type": "application/json" };
      if (currentCartToken) h["Cart-Token"] = currentCartToken;
      // ✅ FIX: Use X-WC-Store-API-Nonce (correct header for WooCommerce 8+)
      if (currentNonce) {
        h["Nonce"] = currentNonce;
        h["X-WC-Store-API-Nonce"] = currentNonce;
      }
      if (authToken) h["Authorization"] = `Bearer ${authToken}`;
      return h;
    };

    /** Capture updated token / nonce from every response. */
    const updateFromResponse = (res: Response) => {
      const token = res.headers.get("cart-token");
      if (token) currentCartToken = token;
      // ✅ FIX: Also check X-WC-Store-API-Nonce in response headers
      const nonce =
        res.headers.get("x-wc-store-api-nonce") ||
        res.headers.get("nonce") ||
        res.headers.get("X-WC-Store-API-Nonce") ||
        res.headers.get("Nonce");
      if (nonce) currentNonce = nonce;
    };

    // ✅ URL builder — avoids repetitive template literals
    // Appends a cache buster because LiteSpeed often aggressively caches REST GET requests
    const url = (path: string) =>
      `${WP_URL}/wp-json/wc/store/v1${path}${langQuery}&_cb=${Date.now()}`;

    // ── Step 1: Establish session (get token + nonce) ──────────────────────
    const initialRes = await fetch(url("/cart"), {
      headers: getHeaders(),
      cache: "no-store",
    });
    if (!initialRes.ok) {
      const err = await initialRes.json().catch(() => ({}));
      return {
        success: false,
        data: null,
        error: err?.message || "Failed to initialise cart session.",
      };
    }
    updateFromResponse(initialRes);

    // ── Step 2: Fetch current WooCommerce session items ────────────────────
    const currentCartRes = await fetch(url("/cart/items"), {
      headers: getHeaders(),
      cache: "no-store",
    });
    updateFromResponse(currentCartRes);
    const currentItems: WooCartItem[] = currentCartRes.ok
      ? await currentCartRes.json()
      : [];

    // Track which Zustand items have been matched to existing WooCommerce items
    const matchedZustandIds = new Set<string>();

    // ── Step 3: Reconcile session cart with Zustand cart ──────────────────
    //
    // ✅ FIX: The original ternary was misplaced — it only applied to the last
    // condition (`Number(i.id) === cItem.id`), so matchedZustandIds was never
    // properly checked, causing items to be wrongly deleted/skipped and leaving
    // WooCommerce with an empty cart (which returns no shipping rates).
    //
    // Corrected logic: check !matchedZustandIds FIRST (short-circuit) then
    // match by variation_id → product_id → id.

    for (const cItem of currentItems) {
      const match = items.find(
        (i) =>
          !matchedZustandIds.has(i.id) &&
          ((cItem.variation_id && Number(i.id) === cItem.variation_id) ||
            Number(i.id) === cItem.product_id ||
            Number(i.id) === cItem.id)
      );

      if (!match) {
        // Item no longer in Zustand cart — remove from WooCommerce session
        const delRes = await fetch(url(`/cart/items/${cItem.key}`), {
          method: "DELETE",
          headers: getHeaders(),
        });
        updateFromResponse(delRes);

        // ✅ Log but don't abort — a stale item failing to delete is non-fatal
        if (!delRes.ok) {
          const err = await delRes.json().catch(() => ({}));
          console.error(`Failed to remove cart item [key=${cItem.key}]:`, err);
        }
      } else {
        matchedZustandIds.add(match.id);

        // Update quantity if it has changed
        if (match.quantity !== cItem.quantity) {
          const putRes = await fetch(url(`/cart/items/${cItem.key}`), {
            method: "PUT",
            headers: getHeaders(),
            body: JSON.stringify({ quantity: match.quantity }),
          });
          updateFromResponse(putRes);

          // ✅ Warn but continue — quantity mismatch isn't checkout-blocking
          if (!putRes.ok) {
            const err = await putRes.json().catch(() => ({}));
            console.error(
              `Failed to update quantity for item [key=${cItem.key}]:`,
              err
            );
          }
        }
      }
    }

    // ── Step 4: Add NEW items that weren't found in the WooCommerce session ─
    for (const item of items) {
      if (!matchedZustandIds.has(item.id)) {
        const addRes = await fetch(url("/cart/add-item"), {
          method: "POST",
          headers: getHeaders(),
          body: JSON.stringify({ id: item.id, quantity: item.quantity }),
        });
        updateFromResponse(addRes);

        if (!addRes.ok) {
          const err = await addRes.json().catch(() => ({}));

          // ✅ VARIABLE PRODUCT FIX: Category/featured listings use wc/v3 which
          // returns the parent product ID. The Store API requires a variation ID.
          // When we get "missing_attributes", auto-resolve the default variation
          // via wc/v3 and retry — transparent to the user.
          if (err?.code === "woocommerce_rest_missing_attributes") {
            console.warn(
              `Item [id=${item.id}] is a variable product. Resolving default variation…`
            );
            try {
              const variationRes = await fetch(
                `${WP_URL}/wp-json/wc/v3/products/${item.id}/variations?per_page=1&status=publish&orderby=menu_order&order=asc`,
                {
                  headers: {
                    Authorization: `Basic ${Buffer.from(
                      `${process.env.WOOCOMMERCE_CONSUMER_KEY}:${process.env.WOOCOMMERCE_CONSUMER_SECRET}`
                    ).toString("base64")}`,
                  },
                }
              );
              if (variationRes.ok) {
                const variations = await variationRes.json();
                if (variations?.length > 0) {
                  const variationId = variations[0].id;
                  console.log(
                    `Retrying add-item with variation [id=${variationId}]…`
                  );
                  const retryRes = await fetch(url("/cart/add-item"), {
                    method: "POST",
                    headers: getHeaders(),
                    body: JSON.stringify({
                      id: variationId,
                      quantity: item.quantity,
                    }),
                  });
                  updateFromResponse(retryRes);
                  if (retryRes.ok) {
                    // Success — continue to next item
                    continue;
                  }
                  const retryErr = await retryRes.json().catch(() => ({}));
                  console.error(
                    `Variation retry also failed [id=${variationId}]:`,
                    retryErr
                  );
                  return {
                    success: false,
                    data: null,
                    cartToken: currentCartToken,
                    error:
                      retryErr?.message ||
                      `Failed to add variation "${variationId}" to cart.`,
                  };
                }
              }
            } catch (variationErr) {
              console.error("Error resolving variation:", variationErr);
            }
          }

          // All other errors — surface to the user
          console.error(`Failed to add item [id=${item.id}]:`, err);
          return {
            success: false,
            data: null,
            cartToken: currentCartToken,
            error:
              err?.message ||
              `Failed to add item "${item.id}" to cart. It may be out of stock.`,
          };
        }
      }
    }

    // ── Step 4.5: Re-fetch cart after item sync ────────────────────────────
    //
    // ✅ FIX: WooCommerce needs a fresh cart state after all items are synced
    // before it can correctly calculate shipping rates for a given address.
    // Without this intermediate fetch, the address update in Step 5 can land
    // on a stale/empty session, causing WooCommerce to return zero rate packages.

    const postSyncRes = await fetch(url("/cart"), {
      headers: getHeaders(),
      cache: "no-store",
    });
    updateFromResponse(postSyncRes);

    if (!postSyncRes.ok) {
      const err = await postSyncRes.json().catch(() => ({}));
      console.error("Post-sync cart fetch failed:", err);
      // Non-fatal — continue so address update still runs
    } else {
      const postSyncData = await postSyncRes.json();

      // ✅ Early diagnostics: if WooCommerce says the cart doesn't need
      // shipping at this point, rates will never appear regardless of address.
      if (!postSyncData?.needs_shipping) {
        console.warn(
          "Cart does not require shipping — all items may be marked as Virtual in WooCommerce."
        );
      }
    }

    // ── Step 5: Update billing / shipping addresses ────────────────────────
    if (billingAddress || shippingAddress) {
      const updateRes = await fetch(url("/cart/update-customer"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify({
          billing_address: billingAddress || {},
          shipping_address: shippingAddress || {},
        }),
      });
      updateFromResponse(updateRes);

      if (!updateRes.ok) {
        const err = await updateRes.json().catch(() => ({}));
        console.error("Update customer error:", err);

        // Extract per-field validation messages when available
        const fieldErrors: Record<string, string> = {};
        if (err?.data?.params) {
          Object.entries(err.data.params).forEach(([key, val]) => {
            if (typeof val === "string") fieldErrors[key] = val;
          });
        }

        return {
          success: false,
          data: null,
          cartToken: currentCartToken,
          error: err?.message || "Failed to update address.",
          errors:
            Object.keys(fieldErrors).length > 0 ? fieldErrors : undefined,
        };
      }
    }

    // ── Step 6: Select shipping rate ───────────────────────────────────────
    if (shippingMethod) {
      // ✅ Fetch current cart state to know which packages exist
      const preShipRes = await fetch(url("/cart"), {
        headers: getHeaders(),
        cache: "no-store",
      });
      updateFromResponse(preShipRes);

      if (preShipRes.ok) {
        const preShipData = await preShipRes.json();
        const packages: Array<{ package_id: number }> =
          preShipData?.shipping_rates || [];

        if (packages.length === 0) {
          console.warn(
            "No shipping packages returned before rate selection. " +
              "Check WooCommerce shipping zones cover the destination address."
          );
        }

        // ✅ Iterate all packages instead of hardcoding package_id: 0
        for (const pkg of packages) {
          const selectRes = await fetch(url("/cart/select-shipping-rate"), {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({
              package_id: pkg.package_id,
              rate_id: shippingMethod,
            }),
          });
          updateFromResponse(selectRes);

          if (!selectRes.ok) {
            const err = await selectRes.json().catch(() => ({}));
            console.error(
              `Failed to select shipping rate for package [id=${pkg.package_id}]:`,
              err
            );
            // Non-fatal — continue to next package
          }
        }
      }
    }

    // ── Step 7: Fetch final cart state ─────────────────────────────────────
    const finalRes = await fetch(url("/cart"), {
      headers: getHeaders(),
      cache: "no-store",
    });
    updateFromResponse(finalRes);

    if (!finalRes.ok) {
      const err = await finalRes.json().catch(() => ({}));
      return {
        success: false,
        data: null,
        cartToken: currentCartToken,
        error: err?.message || "Failed to fetch final cart state.",
      };
    }

    const finalData: WooCartData = await finalRes.json();

    // ── Diagnostics — warn in server logs if no shipping rates came back ───
    if (shippingAddress) {
      const rates = finalData?.shipping_rates ?? [];

      if (!finalData.needs_shipping) {
        console.warn(
          "Final cart: needs_shipping=false. " +
            "All products may be virtual or shipping is disabled."
        );
      } else if (rates.length === 0) {
        console.warn(
          "WooCommerce returned no shipping rate packages for address:",
          shippingAddress
        );
      } else if (rates[0]?.shipping_rates?.length === 0) {
        console.warn(
          "WooCommerce returned zero shipping rates for package 0. " +
            "Check that a shipping method is enabled in the matching zone. Address:",
          shippingAddress
        );
      } else {
        console.log(
          `Shipping rates resolved: ${rates[0].shipping_rates.length} rate(s) available.`
        );
      }
    }

    return {
      success: true,
      cartToken: currentCartToken,
      nonce: currentNonce,
      data: finalData,
    };
  } catch (e) {
    console.error("fetchLiveCart unexpected error:", e);
    return { success: false, data: null, error: String(e) };
  }
}