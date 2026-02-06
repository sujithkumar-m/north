import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const country = searchParams.get('country');

        let employees = await prisma.employee.findMany({
            where: country ? { country: { contains: country, mode: 'insensitive' } } : {},
            orderBy: { empid: 'desc' }
        });

        // Fallback: If no regional employees, show all available (Global Workforce)
        if (country && employees.length === 0) {
            employees = await prisma.employee.findMany({
                orderBy: { empid: 'desc' },
                take: 10
            });
        }

        return NextResponse.json(employees);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch employees' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { firstname, lastname, title, city, country } = body;

        if (!firstname || !lastname) {
            return NextResponse.json({ error: 'First and Last name are required' }, { status: 400 });
        }

        const employee = await prisma.employee.create({
            data: {
                firstname,
                lastname,
                title,
                city,
                country
            }
        });
        return NextResponse.json(employee);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create employee' }, { status: 500 });
    }
}
