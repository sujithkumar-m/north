const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Seeding specific users...");

    // Admin: ajmal@gmail.com
    const admin = await prisma.user.upsert({
        where: { email: 'ajmal@gmail.com' },
        update: {
            password: '1234',
            role: 'ADMIN',
            status: 'ACTIVE',
            name: 'Ajmal Admin'
        },
        create: {
            email: 'ajmal@gmail.com',
            password: '1234',
            name: 'Ajmal Admin',
            role: 'ADMIN',
            status: 'ACTIVE',
            wallet: 1000,
            points: 100
        },
    });
    console.log('✅ Admin initialized:', admin.email);

    // Manager: aakib@gmail.com
    const manager = await prisma.user.upsert({
        where: { email: 'aakib@gmail.com' },
        update: {
            password: '1234',
            role: 'MANAGER',
            status: 'ACTIVE',
            name: 'Aakib Manager'
        },
        create: {
            email: 'aakib@gmail.com',
            password: '1234',
            name: 'Aakib Manager',
            role: 'MANAGER',
            status: 'ACTIVE',
            wallet: 1000,
            points: 100
        },
    });
    console.log('✅ Manager initialized:', manager.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
