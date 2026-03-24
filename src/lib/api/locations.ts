import { WC_API_BASE, getWcAuthHeader } from './config';

export interface WcState {
    code: string;
    name: string;
}

export interface WcCountry {
    code: string;
    name: string;
    states: WcState[];
}

export async function fetchCountries(): Promise<WcCountry[]> {
    try {
        const authHeader = getWcAuthHeader();
        // The /wc/v3/data/countries endpoint returns all configured countries and their states.
        const response = await fetch(`${WC_API_BASE}/data/countries`, {
            headers: { Authorization: authHeader },
            next: { revalidate: 86400 } // Cache for 24 hours
        });
        
        if (!response.ok) {
            console.error('Failed to fetch countries, status:', response.status);
            return [];
        }
        
        return await response.json();
    } catch (error) {
        console.error("Failed to fetch WooCommerce countries", error);
        return [];
    }
}
