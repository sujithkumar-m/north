import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, password, role } = await req.json();

        if (!email || !password || !role) {
            return NextResponse.json({ error: "Missing identity credentials" }, { status: 400 });
        }

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return NextResponse.json({ error: "Identity not found" }, { status: 404 });
        }

        if (user.password !== password) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        if (user.role !== role) {
            return NextResponse.json({ error: `Unauthorized: User is not registered as ${role}` }, { status: 403 });
        }

        if (user.status !== "ACTIVE") {
            return NextResponse.json({ error: "Account is PENDING approval. Please contact your Manager." }, { status: 403 });
        }

        return NextResponse.json({ user });
    } catch (error) {
        console.error("Auth error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
