import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const productId = parseInt(id);
        const body = await request.json();

        const product = await prisma.product.update({
            where: { productid: productId },
            data: {
                productname: body.productname,
                unitprice: body.unitprice,
                unitsinstock: body.unitsinstock,
                discontinued: body.discontinued,
                categoryid: body.categoryid ? parseInt(body.categoryid) : null,
                supplierid: body.supplierid ? parseInt(body.supplierid) : null
            }
        });
        return NextResponse.json(product);
    } catch (error) {
        console.error('Error updating product:', error);
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const productId = parseInt(id);

        // Check for dependencies (OrderDetail) before deleting if needed, 
        // or let the DB handle it (Cascade/Restrict)
        // In our SQL, OrderDetail has a foreign key to Product.

        await prisma.product.delete({
            where: { productid: productId }
        });
        return NextResponse.json({ message: 'Product deleted successfully' });
    } catch (error) {
        console.error('Error deleting product:', error);
        return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
    }
}
