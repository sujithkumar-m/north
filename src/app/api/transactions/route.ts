import { TransactionStatus } from "@prisma/client";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { customerId, productId, quantity, countryId } = await req.json();

        if (!customerId || !productId || !quantity || !countryId) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const transaction = await prisma.transactionRequest.create({
            data: {
                customerId,
                productId,
                quantity,
                countryId,
                status: TransactionStatus.PENDING,
                history: {
                    create: {
                        fromStatus: TransactionStatus.PENDING,
                        toStatus: TransactionStatus.PENDING,
                        actionBy: customerId,
                        note: "Request initiated by customer",
                    }
                }
            },
            include: {
                history: true,
                customer: true,
                product: true,
            }
        });

        return NextResponse.json(transaction);
    } catch (error) {
        console.error("Transaction create error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

// ... (imports remain)

export async function PATCH(req: Request) {
    try {
        const { id, status, employeeId, supplierId, shipperId, price, buyingPrice, declineReason, actionBy, note } = await req.json();

        const currentTx = await prisma.transactionRequest.findUnique({
            where: { id },
            include: { customer: true, employee: true, product: true }
        });

        if (!currentTx) {
            return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
        }

        // State Machine Validation
        const allowedTransitions: any = {
            "PENDING": ["PRICED", "DECLINED"],
            "PRICED": ["ACCEPTED", "NEGOTIATING", "DECLINED"],
            "NEGOTIATING": ["PRICED", "DECLINED"],
            "ACCEPTED": ["SUPPLIER_SELECTED", "DECLINED"],
            "SUPPLIER_SELECTED": ["SHIPPER_ASSIGNED", "DECLINED"],
            "SHIPPER_ASSIGNED": ["DELIVERED", "DECLINED"],
            "DELIVERED": [],
            "DECLINED": []
        };

        if (status !== currentTx.status && !allowedTransitions[currentTx.status]?.includes(status)) {
            return NextResponse.json({ error: `Invalid state transition from ${currentTx.status} to ${status}` }, { status: 400 });
        }

        const updatedTx = await prisma.transactionRequest.update({
            where: { id },
            data: {
                status: status as TransactionStatus,
                employeeId,
                supplierId,
                shipperId,
                price,
                buyingPrice,
                declineReason,
                history: {
                    create: {
                        fromStatus: currentTx.status,
                        toStatus: status as TransactionStatus,
                        actionBy,
                        note,
                    }
                }
            },
            include: {
                history: true,
                customer: true,
                employee: true,
                supplier: true,
                shipper: true,
            }
        });

        // Handle points and commissions if DELIVERED
        if (status === TransactionStatus.DELIVERED) {
            const profit = (updatedTx.price || 0) - (updatedTx.buyingPrice || 0);

            // 5% Commission for Employee
            if (updatedTx.employeeId && profit > 0) {
                const commission = profit * 0.05;
                await prisma.user.update({
                    where: { id: updatedTx.employeeId },
                    data: {
                        wallet: { increment: commission },
                        points: { increment: profit * 0.02 } // 2% points from profit
                    }
                });
            }

            // 2% Points for Supplier (from buying price)
            if (updatedTx.supplierId && updatedTx.buyingPrice) {
                await prisma.user.update({
                    where: { id: updatedTx.supplierId },
                    data: { points: { increment: updatedTx.buyingPrice * 0.02 } }
                });
            }

            // 2% Points for Customer (from total price)
            if (updatedTx.customerId && updatedTx.price) {
                await prisma.user.update({
                    where: { id: updatedTx.customerId },
                    data: { points: { increment: updatedTx.price * 0.02 } }
                });
            }
        }

        return NextResponse.json(updatedTx);
    } catch (error) {
        console.error("Transaction update error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");
    const role = searchParams.get("role");
    const countryId = searchParams.get("countryId");

    const where: any = {};

    if (role === "ADMIN" || role === "MANAGER") {
        // Can see all (Manager might be scoped to country in future, but broadly visible for now as per "visible to admin and manager")
    } else if (role === "EMPLOYEE") {
        // Can see (1) Requests assigned to them OR (2) Pending requests in their country (to pick up)
        where.OR = [
            { employeeId: userId },
            { AND: [{ countryId: countryId }, { status: "PENDING" }, { employeeId: null }] }
        ];
    } else if (role === "CUSTOMER") {
        where.customerId = userId;
    } else if (role === "SUPPLIER") {
        where.supplierId = userId;
    } else if (role === "SHIPPER") {
        where.shipperId = userId;
    }

    try {
        // Only fetch history for Admin/Manager to comply with audit requirements
        const includeHistory = role === "ADMIN" || role === "MANAGER";

        const transactions = await prisma.transactionRequest.findMany({
            where,
            include: {
                customer: true,
                employee: true,
                product: true,
                supplier: true,
                shipper: true,
                history: includeHistory ? {
                    orderBy: { createdAt: 'desc' }
                } : false
            },
            orderBy: { updatedAt: 'desc' }
        });
        return NextResponse.json(transactions);
    } catch (error) {
        return NextResponse.json({ error: "Fetch error" }, { status: 500 });
    }
}
