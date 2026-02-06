import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");
    const countryId = searchParams.get("countryId");
    const status = searchParams.get("status");
    const sort = searchParams.get("sort");
    const limit = searchParams.get("limit");

    const where: any = {};
    if (role) where.role = role;
    if (countryId) where.countryId = countryId;
    if (status) where.status = status;

    console.log("Fetching users with filter:", where);

    try {
        const orderBy: any = {};
        if (sort === "points") orderBy.points = "desc";
        else if (sort === "wallet") orderBy.wallet = "desc";
        else orderBy.createdAt = "desc";

        const users = await prisma.user.findMany({
            where,
            orderBy,
            take: limit ? parseInt(limit) : undefined,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                status: true,
                countryId: true,
                points: true,
                wallet: true,
                createdAt: true,
            }
        });

        return NextResponse.json(users);
    } catch (error) {
        console.error("User fetch error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    try {
        const { id, status, role, countryId } = await req.json();

        console.log(`Updating user ${id}:`, { status, role, countryId });

        const updateData: any = {};
        if (status) updateData.status = status;
        if (role) updateData.role = role;
        if (countryId) updateData.countryId = countryId;

        const user = await prisma.user.update({
            where: { id },
            data: updateData
        });

        return NextResponse.json({ user });
    } catch (error) {
        console.error("User update error:", error);
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}

export async function DELETE(req: Request) {
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");
        if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

        console.log(`Deleting user ${id}`);

        await prisma.user.delete({ where: { id } });
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("User delete error:", error);
        return NextResponse.json({ error: "Delete failed" }, { status: 500 });
    }
}
