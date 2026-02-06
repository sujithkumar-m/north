import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, password, name, role, countryId } = await req.json();

        if (!email || !password || !role) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        if (role === 'ADMIN' || role === 'MANAGER') {
            return NextResponse.json({ error: "Unauthorized role registration" }, { status: 403 });
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }

        // Auto-activate the VERY FIRST user as Admin for safety, otherwise PENDING
        const isFirstUser = (await prisma.user.count()) === 0;
        const initialStatus = isFirstUser ? "ACTIVE" : "PENDING";
        const initialRole = isFirstUser ? "ADMIN" : role;

        const user = await prisma.user.create({
            data: {
                email,
                password, // Note: In production, hash this!
                name,
                role: initialRole,
                status: initialStatus,
                countryId: countryId || null,
                wallet: 1000,
                points: 0
            },
        });

        return NextResponse.json({ user });
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
