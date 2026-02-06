const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function fix() {
    console.log("Activating all users for development...");
    const result = await prisma.user.updateMany({
        data: { status: 'ACTIVE' }
    });
    console.log(`✅ Activated ${result.count} users.`);
}

fix().catch(console.error).finally(() => prisma.$disconnect());
