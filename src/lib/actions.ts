"use server";

import { Brand, Category, AttributeTerm } from "./api";
import { unstable_cache } from "next/cache";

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
        const brandSlugs = new Set(brandsTaxonomy.map(b => b.slug));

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
