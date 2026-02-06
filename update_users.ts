import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
    console.log("Updating Manager/Admin country assignments...");

    // Assign Aakib to USA for testing
    await prisma.user.update({
        where: { email: 'aakib@gmail.com' },
        data: { countryId: 'USA' }
    });

    // Assign Ajmal to GBR for testing (or keep global)
    await prisma.user.update({
        where: { email: 'ajmal@gmail.com' },
        data: { countryId: 'USA' } // Also USA so they see same for demo
    });

    console.log("✅ Users updated.");
}

main().catch(console.error).finally(() => prisma.$disconnect());
