import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const country = searchParams.get('country');

        const suppliers = await prisma.supplier.findMany({
            where: country ? { country: { contains: country, mode: 'insensitive' } } : {},
            orderBy: { supplierid: 'desc' }
        });
        return NextResponse.json(suppliers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch suppliers' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { companyname, contactname, contacttitle, city, country, phone } = body;

        if (!companyname) {
            return NextResponse.json({ error: 'Company Name is required' }, { status: 400 });
        }

        const supplier = await prisma.supplier.create({
            data: {
                companyname,
                contactname,
                contacttitle,
                city,
                country,
                phone
            }
        });
        return NextResponse.json(supplier);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create supplier' }, { status: 500 });
    }
}
