import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const country = searchParams.get('country');

        let products = await prisma.product.findMany({
            where: country ? {
                supplier: {
                    country: { contains: country, mode: 'insensitive' }
                }
            } : {},
            include: {
                supplier: true,
                category: true
            },
            orderBy: { productid: 'desc' }
        });

        if (country && products.length === 0) {
            products = await prisma.product.findMany({
                include: { supplier: true, category: true },
                orderBy: { productid: 'desc' },
                take: 10
            });
        }

        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}
