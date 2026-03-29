import { lostPasswordWithWP } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { userLogin } = body;

        if (!userLogin) {
            return NextResponse.json(
                { error: "Email or username is required" },
                { status: 400 }
            );
        }

        const result = await lostPasswordWithWP(userLogin);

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
