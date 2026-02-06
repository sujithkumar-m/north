const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function debugTransactions() {
    try {
        console.log('\n=== ALL TRANSACTIONS ===');
        const transactions = await prisma.transactionRequest.findMany({
            include: {
                customer: { select: { name: true, email: true } },
                employee: { select: { name: true, email: true } },
                shipper: { select: { name: true, email: true, id: true } },
                supplier: { select: { name: true, email: true } },
                product: { select: { productname: true } },
            },
            orderBy: { createdAt: 'desc' },
            take: 5
        });

        transactions.forEach(tx => {
            console.log('\n---');
            console.log(`ID: ${tx.id}`);
            console.log(`Status: ${tx.status}`);
            console.log(`Product: ${tx.product?.productname}`);
            console.log(`Customer: ${tx.customer?.name || tx.customer?.email}`);
            console.log(`Employee: ${tx.employee?.name || tx.employee?.email || 'None'}`);
            console.log(`Shipper ID: ${tx.shipperId || 'None'}`);
            console.log(`Shipper: ${tx.shipper?.name || tx.shipper?.email || 'None'}`);
            console.log(`Country: ${tx.countryId}`);
        });

        console.log('\n\n=== ALL SHIPPERS ===');
        const shippers = await prisma.user.findMany({
            where: { role: 'SHIPPER' },
            select: { id: true, name: true, email: true, countryId: true, status: true }
        });

        shippers.forEach(s => {
            console.log(`ID: ${s.id} | Name: ${s.name || s.email} | Country: ${s.countryId} | Status: ${s.status}`);
        });

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await prisma.$disconnect();
    }
}

debugTransactions();
