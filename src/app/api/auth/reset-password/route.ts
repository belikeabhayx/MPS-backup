import { resetPasswordWithWP } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userLogin, key, password } = body;

        if (!userLogin || !key || !password) {
            return NextResponse.json(
                { error: "Username, reset key, and new password are required" },
                { status: 400 }
            );
        }

        const result = await resetPasswordWithWP(userLogin, key, password);

        if (!result.success) {
            return NextResponse.json(
                { error: result.error },
                { status: 401 }
            );
        }

        return NextResponse.json({
            message: result.message,
        });
    } catch {
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
