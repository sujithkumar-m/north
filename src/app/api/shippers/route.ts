import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
    try {
        const shippers = await prisma.shipper.findMany({
            orderBy: { shipperid: 'desc' }
        });
        return NextResponse.json(shippers);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch shippers' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { companyname, phone } = body;

        if (!companyname) {
            return NextResponse.json({ error: 'Company Name is required' }, { status: 400 });
        }

        const shipper = await prisma.shipper.create({
            data: {
                companyname,
                phone
            }
        });
        return NextResponse.json(shipper);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create shipper' }, { status: 500 });
    }
}
