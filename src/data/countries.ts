export interface CountryAnalytics {
    sales: number;
    growth: number;
    topProduct: string;
    employees: number;
    forecast: "Up" | "Down" | "Stable";
    history: { date: string; value: number }[];
    categories: { name: string; value: number }[];
    employeePerformance: { metric: string; score: number }[];
    topGroceryProducts?: { name: string; category: string; revenue: string; description: string }[];
    databaseStats?: {
        customerCount: number;
        orderCount: number;
        recentOrders: { id: number; date: string }[];
    };
}

export interface CountryData {
    id: string; // ISO 3166-1 alpha-3 code or name match
    name: string;
    isActive: boolean;
    coordinates: [number, number]; // Lat, Lon for camera focus
    totalSales?: number;
    growth?: number;
    topProduct?: string;
    employees?: number;
    forecast?: string;
    analytics?: CountryAnalytics;
}

// Active Transaction Countries
// India, China, USA, Pakistan, Sri Lanka, Saudi Arabia, Oman, Yemen, Greenland

export const ACTIVE_COUNTRIES: CountryData[] = [
    {
        id: "IND",
        name: "India",
        isActive: true,
        coordinates: [20.5937, 78.9629],
        analytics: {
            sales: 1250000,
            growth: 12.5,
            topProduct: "Electronics",
            employees: 4500,
            forecast: "Up",
            history: [
                { date: "Jan", value: 400 },
                { date: "Feb", value: 300 },
                { date: "Mar", value: 550 },
                { date: "Apr", value: 700 },
                { date: "May", value: 900 },
            ],
            categories: [
                { name: "Retail", value: 40 },
                { name: "Online", value: 35 },
                { name: "B2B", value: 25 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 85 },
                { metric: "Sat", score: 90 },
                { metric: "Attendance", score: 95 },
            ],
        },
    },
    {
        id: "CHN",
        name: "China",
        isActive: true,
        coordinates: [35.8617, 104.1954],
        analytics: {
            sales: 2100000,
            growth: 8.4,
            topProduct: "Manufacturing",
            employees: 8200,
            forecast: "Stable",
            history: [
                { date: "Jan", value: 800 },
                { date: "Feb", value: 750 },
                { date: "Mar", value: 820 },
                { date: "Apr", value: 880 },
                { date: "May", value: 950 },
            ],
            categories: [
                { name: "Retail", value: 20 },
                { name: "Online", value: 60 },
                { name: "B2B", value: 20 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 92 },
                { metric: "Sat", score: 80 },
                { metric: "Attendance", score: 98 },
            ],
        },
    },
    {
        id: "USA",
        name: "United States of America",
        isActive: true,
        coordinates: [37.0902, -95.7129],
        analytics: {
            sales: 3500000,
            growth: 4.2,
            topProduct: "Software",
            employees: 3200,
            forecast: "Up",
            history: [
                { date: "Jan", value: 1000 },
                { date: "Feb", value: 1100 },
                { date: "Mar", value: 1050 },
                { date: "Apr", value: 1200 },
                { date: "May", value: 1300 },
            ],
            categories: [
                { name: "Retail", value: 30 },
                { name: "Online", value: 40 },
                { name: "B2B", value: 30 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 88 },
                { metric: "Sat", score: 92 },
                { metric: "Attendance", score: 90 },
            ],
        },
    },
    {
        id: "PAK",
        name: "Pakistan",
        isActive: true,
        coordinates: [30.3753, 69.3451],
        analytics: {
            sales: 450000,
            growth: 15.2,
            topProduct: "Textiles",
            employees: 1200,
            forecast: "Up",
            history: [
                { date: "Jan", value: 100 },
                { date: "Feb", value: 120 },
                { date: "Mar", value: 180 },
                { date: "Apr", value: 200 },
                { date: "May", value: 250 },
            ],
            categories: [
                { name: "Retail", value: 50 },
                { name: "Online", value: 20 },
                { name: "B2B", value: 30 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 78 },
                { metric: "Sat", score: 85 },
                { metric: "Attendance", score: 88 },
            ],
        },
    },
    {
        id: "LKA",
        name: "Sri Lanka",
        isActive: true,
        coordinates: [7.8731, 80.7718],
        analytics: {
            sales: 120000,
            growth: 2.1,
            topProduct: "Tea",
            employees: 300,
            forecast: "Stable",
            history: [
                { date: "Jan", value: 50 },
                { date: "Feb", value: 45 },
                { date: "Mar", value: 55 },
                { date: "Apr", value: 60 },
                { date: "May", value: 65 },
            ],
            categories: [
                { name: "Retail", value: 60 },
                { name: "Online", value: 10 },
                { name: "B2B", value: 30 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 80 },
                { metric: "Sat", score: 88 },
                { metric: "Attendance", score: 92 },
            ],
        },
    },
    {
        id: "SAU",
        name: "Saudi Arabia",
        isActive: true,
        coordinates: [23.8859, 45.0792],
        analytics: {
            sales: 1800000,
            growth: 6.8,
            topProduct: "Oil & Gas",
            employees: 2100,
            forecast: "Up",
            history: [
                { date: "Jan", value: 600 },
                { date: "Feb", value: 650 },
                { date: "Mar", value: 700 },
                { date: "Apr", value: 720 },
                { date: "May", value: 800 },
            ],
            categories: [
                { name: "Retail", value: 25 },
                { name: "Online", value: 25 },
                { name: "B2B", value: 50 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 82 },
                { metric: "Sat", score: 85 },
                { metric: "Attendance", score: 85 },
            ],
        },
    },
    {
        id: "OMN",
        name: "Oman",
        isActive: true,
        coordinates: [21.4735, 55.9754],
        analytics: {
            sales: 320000,
            growth: 3.5,
            topProduct: "Fisheries",
            employees: 500,
            forecast: "Up",
            history: [
                { date: "Jan", value: 120 },
                { date: "Feb", value: 130 },
                { date: "Mar", value: 140 },
                { date: "Apr", value: 150 },
                { date: "May", value: 160 },
            ],
            categories: [
                { name: "Retail", value: 40 },
                { name: "Online", value: 20 },
                { name: "B2B", value: 40 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 80 },
                { metric: "Sat", score: 90 },
                { metric: "Attendance", score: 88 },
            ],
        },
    },
    {
        id: "YEM",
        name: "Yemen",
        isActive: true,
        coordinates: [15.5527, 48.5164],
        analytics: {
            sales: 85000,
            growth: -1.2,
            topProduct: "Agriculture",
            employees: 250,
            forecast: "Down",
            history: [
                { date: "Jan", value: 40 },
                { date: "Feb", value: 35 },
                { date: "Mar", value: 30 },
                { date: "Apr", value: 28 },
                { date: "May", value: 25 },
            ],
            categories: [
                { name: "Retail", value: 80 },
                { name: "Online", value: 5 },
                { name: "B2B", value: 15 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 60 },
                { metric: "Sat", score: 70 },
                { metric: "Attendance", score: 75 },
            ],
        },
    },
    {
        id: "GRL",
        name: "Greenland",
        isActive: true,
        coordinates: [71.7069, -42.6043],
        analytics: {
            sales: 50000,
            growth: 1.5,
            topProduct: "Seafood",
            employees: 100,
            forecast: "Stable",
            history: [
                { date: "Jan", value: 20 },
                { date: "Feb", value: 22 },
                { date: "Mar", value: 21 },
                { date: "Apr", value: 23 },
                { date: "May", value: 24 },
            ],
            categories: [
                { name: "Retail", value: 50 },
                { name: "Online", value: 40 },
                { name: "B2B", value: 10 },
            ],
            employeePerformance: [
                { metric: "Efficiency", score: 90 },
                { metric: "Sat", score: 95 },
                { metric: "Attendance", score: 90 },
            ],
        },
    },
];
