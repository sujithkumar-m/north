import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const country = searchParams.get('country');
        const db = prisma as any;
        const model = db.markettransaction || db.marketTransaction;

        if (!model) throw new Error("Database Model 'markettransaction' not found on Prisma Client");

        const transactions = await model.findMany({
            where: country ? { country: country } : {},
            orderBy: { transactionDate: 'desc' }
        });
        return NextResponse.json(transactions);
    } catch (error: any) {
        return NextResponse.json({ error: error.message || 'Failed to fetch market transactions' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const db = prisma as any;
        console.log("Creating Market Transaction. Available Models:", Object.keys(db).filter(k => k.includes('market')));

        const { customerId, productId, employeeId, shipperId, country, buyingPrice, sellingPrice, status, shipperMessage } = body;

        if (!customerId || !productId || !employeeId || !shipperId) {
            return NextResponse.json({ error: 'Missing Required Entities: ID validation failed.' }, { status: 400 });
        }

        const bPrice = parseFloat(buyingPrice.toString()) || 0;
        const sPrice = parseFloat(sellingPrice.toString()) || 0;
        const profit = sPrice - bPrice;

        const model = db.markettransaction || db.marketTransaction;
        if (!model) throw new Error("Database Model 'markettransaction' not found on Client");

        const transaction = await model.create({
            data: {
                customerId: Number(customerId),
                productId: Number(productId),
                employeeId: Number(employeeId),
                shipperId: Number(shipperId),
                country: country || 'Unknown',
                buyingPrice: bPrice,
                sellingPrice: sPrice,
                profit: profit,
                status: status || 'Pending',
                shipperMessage: shipperMessage || ''
            }
        });

        if (status === 'Approved' && profit > 0) {
            try {
                const commissionModel = db.employeecommission || db.employeeCommission;
                if (commissionModel) {
                    const commissionAmount = profit * 0.05;
                    await commissionModel.create({
                        data: {
                            employeeId: Number(employeeId),
                            transactionId: transaction.id,
                            commissionAmount: commissionAmount
                        }
                    });
                    console.log(`PROFIT DETECTED: 5% Commission credited to Employee ${employeeId}`);
                }
            } catch (commError: any) {
                console.error("COMMISSION PROTOCOL FAILED:", commError.message);
            }
        }

        return NextResponse.json(transaction);
    } catch (error: any) {
        console.error("Prisma Market Transaction Error:", error);
        return NextResponse.json({
            error: error.message || 'Database record creation failed',
            details: error.code || 'Unknown Error'
        }, { status: 400 });
    }
}
