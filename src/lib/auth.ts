import { cookies } from "next/headers";
import { resolveLanguage } from "./api/language";

const WP_URL = process.env.NEXT_PUBLIC_WOOCOMMERCE_URL!;
const COOKIE_NAME = "wp_auth_token";
const COOKIE_MAX_AGE = 7 * 24 * 60 * 60; // 7 days

export interface AuthUser {
    id: number;
    email: string;
    displayName: string;
    nicename: string;
}

export interface AuthSession {
    user: AuthUser;
    token: string;
}

/**
 * Authenticate with WordPress JWT endpoint
 */
export async function authenticateWithWP(
    username: string,
    password: string
): Promise<{ success: true; data: AuthSession } | { success: false; error: string }> {
    try {
        const response = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.message
                    ? data.message.replace(/<[^>]*>/g, "") // Strip HTML tags from WP error messages
                    : "Invalid credentials",
            };
        }

        return {
            success: true,
            data: {
                user: {
                    id: getUserIdFromToken(data.token),
                    email: data.user_email,
                    displayName: data.user_display_name,
                    nicename: data.user_nicename,
                },
                token: data.token,
            },
        };
    } catch {
        return { success: false, error: "Failed to connect to authentication server" };
    }
}

/**
 * Register a new user with WooCommerce API
 */
export async function registerWithWP(
    userData: {
        email: string;
        username: string;
        password: string;
        firstName: string;
        lastName: string;
    },
    lang?: string
): Promise<{ success: true; data?: any } | { success: false; error: string }> {
    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

        if (!key || !secret) {
            return { success: false, error: "Server configuration error" };
        }

        const auth = Buffer.from(`${key}:${secret}`).toString('base64');
        const language = await resolveLanguage(lang);

        const response = await fetch(`${WP_URL}/wp-json/wc/v3/customers?wpml_language=${language}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Basic ${auth}`
            },
            body: JSON.stringify({
                email: userData.email,
                username: userData.username,
                password: userData.password,
                first_name: userData.firstName,
                last_name: userData.lastName,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.message || "Registration failed",
            };
        }

        return { success: true, data };
    } catch {
        return { success: false, error: "Failed to connect to registration server" };
    }
}

/**
 * Trigger lost password email in WordPress
 */
export async function lostPasswordWithWP(
    userLogin: string
): Promise<{ success: true; message: string } | { success: false; error: string }> {
    try {
        const key = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

        if (!key || !secret) {
            return { success: false, error: "Server configuration error" };
        }

        const auth = Buffer.from(`${key}:${secret}`).toString('base64');

        const response = await fetch(`${WP_URL}/wp-json/custom/v1/lostpassword`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Basic ${auth}` // Optional depending on how custom endpoint is configured
            },
            body: JSON.stringify({ user_login: userLogin }),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.message || "Could not process password reset request",
            };
        }

        return { success: true, message: data.message || "Reset link sent successfully" };
    } catch {
        return { success: false, error: "Failed to connect to authentication server" };
    }
}

/**
 * Set new password via custom WordPress endpoint
 */
export async function resetPasswordWithWP(
    userLogin: string,
    key: string,
    password: string
): Promise<{ success: true; message: string } | { success: false; error: string }> {
    try {
        const consumerKey = process.env.WOOCOMMERCE_CONSUMER_KEY;
        const secret = process.env.WOOCOMMERCE_CONSUMER_SECRET;

        if (!consumerKey || !secret) {
            return { success: false, error: "Server configuration error" };
        }

        const auth = Buffer.from(`${consumerKey}:${secret}`).toString('base64');

        const response = await fetch(`${WP_URL}/wp-json/custom/v1/resetpassword`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Basic ${auth}`
            },
            body: JSON.stringify({ user_login: userLogin, key, password }),
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                error: data.message || "Could not reset password. Your link may have expired.",
            };
        }

        return { success: true, message: data.message || "Password has been successfully updated" };
    } catch {
        return { success: false, error: "Failed to connect to password server" };
    }
}

/**
 * Validate an existing JWT token with WordPress
 */
export async function validateToken(token: string): Promise<boolean> {
    try {
        const response = await fetch(`${WP_URL}/wp-json/jwt-auth/v1/token/validate`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        return response.ok;
    } catch {
        return false;
    }
}

/**
 * Set the auth cookie with the JWT token and user data
 */
export async function setAuthCookie(session: AuthSession) {
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, JSON.stringify(session), {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: COOKIE_MAX_AGE,
        path: "/",
    });
}

/**
 * Helper to extract user ID from JWT token
 */
function getUserIdFromToken(token: string): number {
    try {
        const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
        return payload.data?.user?.id ? parseInt(payload.data.user.id) : 0;
    } catch {
        return 0;
    }
}

/**
 * Get the current auth session from cookie.
 * Fix #8: Checks JWT token expiry by decoding the exp claim.
 * Clears the cookie and returns null if the token has expired,
 * avoiding silent 403 errors on WooCommerce API calls.
 */
export async function getAuthSession(): Promise<AuthSession | null> {
    const cookieStore = await cookies();
    const cookie = cookieStore.get(COOKIE_NAME);

    if (!cookie) return null;

    try {
        const session: AuthSession = JSON.parse(cookie.value);

        // Backwards compatibility: if id is missing in session user object, extract it from token
        if (!session.user.id && session.token) {
            session.user.id = getUserIdFromToken(session.token);
        }

        // Fix #8: Check JWT token expiry to prevent silent 403 errors
        if (session.token) {
            try {
                const payload = JSON.parse(Buffer.from(session.token.split('.')[1], 'base64').toString());
                const expTimestamp: number = payload?.exp ?? 0;
                const nowInSeconds = Math.floor(Date.now() / 1000);
                if (expTimestamp > 0 && nowInSeconds > expTimestamp) {
                    // Token expired — clear the stale cookie
                    cookieStore.delete(COOKIE_NAME);
                    return null;
                }
            } catch {
                // If we can't decode the token, fall through and let the API call fail naturally
            }
        }

        return session;
    } catch {
        return null;
    }
}

/**
 * Clear the auth cookie (logout)
 */
export async function clearAuthCookie() {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
}
