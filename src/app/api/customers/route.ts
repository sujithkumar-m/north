import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CustomerSchema } from '@/lib/validations';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const country = searchParams.get('country');

        let customers = await prisma.customer.findMany({
            where: country ? { country: { contains: country, mode: 'insensitive' } } : {},
            orderBy: { custid: 'desc' }
        });

        if (country && customers.length === 0) {
            customers = await prisma.customer.findMany({
                orderBy: { custid: 'desc' },
                take: 10
            });
        }

        return NextResponse.json(customers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const validatedData = CustomerSchema.parse(body);

        const customer = await prisma.customer.create({
            data: validatedData
        });

        return NextResponse.json(customer);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Failed to create customer' }, { status: 400 });
    }
}
