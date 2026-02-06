import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function check() {
    const users = await prisma.user.findMany({
        select: { email: true, role: true, status: true, name: true }
    });
    console.log('Current Database Users:');
    console.table(users);
}

check().finally(() => prisma.$disconnect());
