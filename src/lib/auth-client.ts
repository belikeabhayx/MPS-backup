"use client";

import { useState, useEffect, useCallback } from "react";
import type { AuthUser } from "./auth";

interface AuthState {
    user: AuthUser | null;
    isPending: boolean;
}

export function useAuth() {
    const [state, setState] = useState<AuthState>({
        user: null,
        isPending: true,
    });

    const fetchSession = useCallback(async () => {
        try {
            const res = await fetch("/api/auth/session");
            const data = await res.json();
            setState({ user: data.user || null, isPending: false });
        } catch {
            setState({ user: null, isPending: false });
        }
    }, []);

    useEffect(() => {
        fetchSession();
    }, [fetchSession]);

    return {
        user: state.user,
        isPending: state.isPending,
        refresh: fetchSession,
    };
}

export async function login(
    username: string,
    password: string
): Promise<{ success: true; user: AuthUser } | { success: false; error: string }> {
    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            return { success: false, error: data.error || "Login failed" };
        }

        return { success: true, user: data.user };
    } catch {
        return { success: false, error: "Something went wrong" };
    }
}

export async function register(
    data: {
        email: string;
        username: string;
        password: string;
        firstName: string;
        lastName: string;
    }
): Promise<{ success: true; user: AuthUser } | { success: false; error: string }> {
    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });

        const result = await res.json();

        if (!res.ok) {
            return { success: false, error: result.error || "Registration failed" };
        }

        return { success: true, user: result.user };
    } catch {
        return { success: false, error: "Something went wrong" };
    }
}

export async function logout(): Promise<void> {
    await fetch("/api/auth/logout", { method: "POST" });
}

export async function lostPassword(
    userLogin: string
): Promise<{ success: boolean; message: string }> {
    try {
        const res = await fetch("/api/auth/lost-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userLogin }),
        });

        const data = await res.json();
        return {
            success: res.ok,
            message: data.message || (res.ok ? "Success" : "Failed")
        };
    } catch {
        return { success: false, message: "Something went wrong" };
    }
}

export async function resetPassword(
    userLogin: string,
    key: string,
    password: string
): Promise<{ success: boolean; message: string }> {
    try {
        const res = await fetch("/api/auth/reset-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userLogin, key, password }),
        });

        const data = await res.json();
        return {
            success: res.ok,
            message: data.message || (res.ok ? "Success" : data.error || "Failed")
        };
    } catch {
        return { success: false, message: "Something went wrong" };
    }
}
