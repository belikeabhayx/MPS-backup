import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Helper to format postcode to satisfy WooCommerce strict validation.
 * Particularly important for NL postcodes which often expect '1234 AB' format.
 */
export function formatPostcode(postcode: string, countryCode: string): string {
    if (!postcode) return '';
    const clean = postcode.toUpperCase().trim();
    
    if (countryCode === 'NL') {
        // Remove all spaces, then re-add one space before the last two letters
        const compressed = clean.replace(/\s+/g, '');
        if (compressed.length >= 6 && /^[0-9]{4}[A-Z]{2}$/i.test(compressed)) {
            return `${compressed.substring(0, 4)} ${compressed.substring(4)}`.toUpperCase();
        }
    }
    return clean;
}
