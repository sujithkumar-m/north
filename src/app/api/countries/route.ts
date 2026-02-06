import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
    try {
        const countries = await prisma.country.findMany({
            include: {
                salesHistory: true,
                categories: true,
                performance: true,
                groceries: true
            }
        });

        // Fetch some Northwind stats to enrich the data (Pipelines)
        const customers = await prisma.customer.findMany({
            select: { country: true, custid: true }
        });

        const orders = await prisma.salesorder.findMany({
            select: { shipcountry: true, orderid: true, orderdate: true }
        });

        const users = await prisma.user.findMany({
            select: { countryId: true, status: true }
        });

        const data = countries.map((country: any) => {
            // Match Northwind data by name
            const countryCustomers = customers.filter(c => c.country?.toLowerCase() === country.name.toLowerCase() || c.country?.toLowerCase() === country.id.toLowerCase());
            const countryOrders = orders.filter(o => o.shipcountry?.toLowerCase() === country.name.toLowerCase() || o.shipcountry?.toLowerCase() === country.id.toLowerCase());
            const countryPendingUsers = users.filter(u => u.countryId === country.id && u.status === 'PENDING');

            return {
                id: country.id,
                name: country.name,
                isActive: country.isActive,
                coordinates: [country.lat, country.lng],
                // Root level fields used by Globe
                totalSales: country.totalSales,
                growth: country.growth,

                // Nested analytics object as expected by CountryDashboard.tsx
                analytics: {
                    sales: country.totalSales,
                    growth: country.growth,
                    topProduct: country.topProduct,
                    employees: country.employees,
                    pendingAuth: countryPendingUsers.length,
                    forecast: country.forecast,
                    history: country.salesHistory,
                    categories: country.categories.map((c: any) => ({ name: c.name, value: c.value })),
                    employeePerformance: country.performance.map((p: any) => ({ metric: p.metric, score: p.score })),
                    topGroceryProducts: country.groceries || [],

                    // Added "Pipeline" data from Northwind database
                    databaseStats: {
                        customerCount: countryCustomers.length,
                        orderCount: countryOrders.length,
                        recentOrders: countryOrders.slice(0, 5).map(o => ({
                            id: o.orderid,
                            date: o.orderdate ? new Date(o.orderdate).toLocaleDateString() : 'N/A'
                        }))
                    }
                }
            };
        });

        return NextResponse.json(data);
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { id, name, lat, lng } = body;

        const newCountry = await prisma.country.create({
            data: {
                id,
                name,
                lat,
                lng,
                isActive: true
            }
        });

        return NextResponse.json(newCountry);
    } catch (error) {
        console.error('POST Error:', error);
        return NextResponse.json({ error: 'Failed to create country' }, { status: 500 });
    }
}
