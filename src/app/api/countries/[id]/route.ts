import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const country = await prisma.country.findUnique({
            where: { id },
            include: {
                salesHistory: true,
                categories: true,
                performance: true,
                groceries: true
            }
        });

        if (!country) {
            return NextResponse.json({ error: 'Country not found' }, { status: 404 });
        }

        return NextResponse.json(country);
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const updatedCountry = await prisma.country.update({
            where: { id },
            data: body
        });

        return NextResponse.json(updatedCountry);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to update country' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.country.delete({
            where: { id }
        });

        return NextResponse.json({ message: 'Country deleted successfully' });
    } catch (error) {
        console.error('Delete Error:', error);
        return NextResponse.json({ error: 'Failed to delete country' }, { status: 500 });
    }
}
