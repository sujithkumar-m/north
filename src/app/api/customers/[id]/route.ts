import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { CustomerSchema } from '@/lib/validations';

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const validatedData = CustomerSchema.partial().parse(body);

        const customer = await prisma.customer.update({
            where: { custid: parseInt(params.id) },
            data: validatedData
        });

        return NextResponse.json(customer);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Failed to update customer' }, { status: 400 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        await prisma.customer.delete({
            where: { custid: parseInt(params.id) }
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete customer' }, { status: 500 });
    }
}
