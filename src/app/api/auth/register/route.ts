import { registerWithWP, authenticateWithWP, setAuthCookie } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { email, username, password, firstName, lastName } = body;

        // Basic validation
        if (!email || !username || !password || !firstName || !lastName) {
            return NextResponse.json(
                { error: "All fields are required" },
                { status: 400 }
            );
        }

        // 1. Create customer in WooCommerce
        const regResult = await registerWithWP({
            email,
            username,
            password,
            firstName,
            lastName,
        });

        if (!regResult.success) {
            return NextResponse.json(
                { error: regResult.error },
                { status: 400 }
            );
        }

        // 2. Auto-login the new user to get the JWT token
        const loginResult = await authenticateWithWP(username, password);

        if (!loginResult.success) {
            // Account created but login failed (rare edge case)
            return NextResponse.json(
                { error: "Account created but failed to log in automatically. Please log in manually." },
                { status: 201 } // Created but not fully auth'd
            );
        }

        // 3. Set the auth cookie
        await setAuthCookie(loginResult.data);

        return NextResponse.json({
            user: loginResult.data.user,
        });
    } catch {
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
