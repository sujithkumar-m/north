require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const { Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const ACTIVE_COUNTRIES = [
    {
        id: "IND",
        name: "India",
        isActive: true,
        coordinates: [20.5937, 78.9629],
        totalSales: 1250000,
        growth: 12.5,
        topProduct: "Electronics",
        employees: 4500,
        forecast: "Up",
        history: [
            { date: "Jan", value: 400 }, { date: "Feb", value: 300 }, { date: "Mar", value: 550 }, { date: "Apr", value: 700 }, { date: "May", value: 900 }
        ],
        categories: [
            { name: "Retail", value: 40 }, { name: "Online", value: 35 }, { name: "B2B", value: 25 }
        ],
        performance: [
            { metric: "Efficiency", score: 85 }, { metric: "Sat", score: 90 }, { metric: "Attendance", score: 95 }
        ],
        groceries: [
            { name: "Basmati Rice", category: "Grains", revenue: "$45.2B", description: "Premium long-grain rice, a staple for biryani and daily meals." },
            { name: "Wheat Flour (Atta)", category: "Grains", revenue: "$30.5B", description: "Essential for making rotis and chapatis across North India." },
            { name: "Full Cream Milk", category: "Dairy", revenue: "$28.1B", description: "High consumption for direct drinking, tea, and homemade sweets." },
            { name: "Refined Sunflower Oil", category: "Cooking Essentials", revenue: "$18.4B", description: "Primary cooking medium for frying and daily food preparation." },
            { name: "Granulated Sugar", category: "Cooking Essentials", revenue: "$14.8B", description: "High demand driven by India's sweets culture and tea consumption." },
            { name: "Toor Dal (Pigeon Peas)", category: "Grains/Pulses", revenue: "$12.2B", description: "The most common protein source in vegetarian Indian diets." },
            { name: "Bananas (Robusta)", category: "Produce", revenue: "$9.7B", description: "Most affordable and widely consumed fruit throughout the year." },
            { name: "Refined Salt (Iodized)", category: "Cooking Essentials", revenue: "$2.1B", description: "Essential mineral staple with high penetration even in rural areas." },
            { name: "Maggi Instant Noodles", category: "Snacks", revenue: "$1.8B", description: "Iconic snack product with a massive market share in households." },
            { name: "Assam Black Tea", category: "Beverages", revenue: "$4.3B", description: "Fundamental part of daily culture, consumed multiple times a day." }
        ]
    },
    {
        id: "CHN",
        name: "China",
        isActive: true,
        coordinates: [35.8617, 104.1954],
        totalSales: 2100000,
        growth: 8.4,
        topProduct: "Manufacturing",
        employees: 8200,
        forecast: "Stable",
        history: [
            { date: "Jan", value: 800 }, { date: "Feb", value: 750 }, { date: "Mar", value: 820 }, { date: "Apr", value: 880 }, { date: "May", value: 950 }
        ],
        categories: [
            { name: "Retail", value: 20 }, { name: "Online", value: 60 }, { name: "B2B", value: 20 }
        ],
        performance: [
            { metric: "Efficiency", score: 92 }, { metric: "Sat", score: 80 }, { metric: "Attendance", score: 98 }
        ],
        groceries: [
            { name: "Long-Grain Rice", category: "Grains", revenue: "$58.4B", description: "Base staple for almost every meal in Southern and Central China." },
            { name: "Pork Belly", category: "Meat", revenue: "$145.0B", description: "The most consumed animal protein in China, critical for food security." },
            { name: "Soy Milk", category: "Beverages/Dairy Alt", revenue: "$12.5B", description: "Traditional breakfast staple, widely consumed as a healthy drink." },
            { name: "Leafy Greens (Bak Choy)", category: "Produce", revenue: "$85.2B", description: "Fresh seasonal vegetables are purchased daily in wet markets." },
            { name: "Green Tea (Longjing)", category: "Beverages", revenue: "$32.4B", description: "Premium and daily grade tea is a cultural and health staple." },
            { name: "Instant Noodles (Master Kong)", category: "Snacks", revenue: "$14.2B", description: "High-volume convenience food for students and workers." },
            { name: "Table Eggs", category: "Staples", revenue: "$19.8B", description: "High-frequency purchase for stir-fries and breakfast." },
            { name: "Tofu & Bean Curd", category: "Staples", revenue: "$22.1B", description: "Versatile plant protein used in thousands of regional recipes." },
            { name: "Apples (Fuji)", category: "Produce", revenue: "$45.6B", description: "The leading fruit by sales volume, often given as gifts." },
            { name: "Fresh Milk (UHT)", category: "Dairy", revenue: "$42.0B", description: "Rapidly growing category driven by health awareness among youth." }
        ]
    },
    {
        id: "USA",
        name: "United States of America",
        isActive: true,
        coordinates: [37.0902, -95.7129],
        totalSales: 3500000,
        growth: 4.2,
        topProduct: "Software",
        employees: 3200,
        forecast: "Up",
        history: [
            { date: "Jan", value: 1000 }, { date: "Feb", value: 1100 }, { date: "Mar", value: 1050 }, { date: "Apr", value: 1200 }, { date: "May", value: 1300 }
        ],
        categories: [
            { name: "Retail", value: 30 }, { name: "Online", value: 40 }, { name: "B2B", value: 30 }
        ],
        performance: [
            { metric: "Efficiency", score: 88 }, { metric: "Sat", score: 92 }, { metric: "Attendance", score: 90 }
        ],
        groceries: [
            { name: "Fresh Beef", category: "Meat", revenue: "$105.4B", description: "Mainstay of the American diet, particularly for grilling and burgers." },
            { name: "Cow's Milk (Whole/2%)", category: "Dairy", revenue: "$38.2B", description: "Essential for cereal, baking, and direct consumption." },
            { name: "Sliced Bread", category: "Bakery", revenue: "$15.6B", description: "Universal sandwich staple with high household penetration." },
            { name: "Soft Drinks (Soda)", category: "Beverages", revenue: "$34.1B", description: "Dominant beverage category despite health-driven shifts." },
            { name: "Potato Chips", category: "Snacks", revenue: "$24.5B", description: "The most popular salty snack for lunchboxes and gatherings." },
            { name: "Breakfast Cereal", category: "Grains/Snacks", revenue: "$10.2B", description: "Convenient morning meal for families with high brand loyalty." },
            { name: "Fresh Bananas", category: "Produce", revenue: "$5.4B", description: "Consistent top-selling item by volume in the produce aisle." },
            { name: "Large Grade A Eggs", category: "Staples", revenue: "$9.8B", description: "Basic protein staple with high price sensitivity and frequency." },
            { name: "Bottled Spring Water", category: "Beverages", revenue: "$26.3B", description: "Fastest growing beverage as consumers move away from sugar." },
            { name: "Frozen Pizza", category: "Packaged Foods", revenue: "$6.5B", description: "Top-selling convenience meal for quick family dinners." }
        ]
    },
    {
        id: "LKA",
        name: "Sri Lanka",
        isActive: true,
        coordinates: [7.8731, 80.7718],
        totalSales: 120000,
        growth: 2.1,
        topProduct: "Tea",
        employees: 300,
        forecast: "Stable",
        history: [{ date: "Jan", value: 50 }, { date: "Feb", value: 45 }, { date: "Mar", value: 55 }, { date: "Apr", value: 60 }, { date: "May", value: 65 }],
        categories: [{ name: "Retail", value: 60 }, { name: "Online", value: 10 }, { name: "B2B", value: 30 }],
        performance: [{ metric: "Efficiency", score: 80 }, { metric: "Sat", score: 88 }, { metric: "Attendance", score: 92 }],
        groceries: [
            { name: "Coconut Milk Powder", category: "Staples", revenue: "$195M", description: "Critical for Sri Lankan curries to achieve proper texture and flavor." },
            { name: "Keeri Samba Rice", category: "Grains", revenue: "$1.4B", description: "Preferred premium rice variety for daily consumption and feasts." },
            { name: "Nestomalt (Malted Milk)", category: "Beverages", revenue: "$120M", description: "Widely trusted 'power' drink consumed for breakfast and energy." },
            { name: "Ceylon Black Tea", category: "Beverages", revenue: "$450M", description: "High-quality local produce consumed multiple times per day." },
            { name: "Red Lentils (Mysore Dhal)", category: "Grains", revenue: "$230M", description: "The primary accompaniment to rice, consumed in almost every meal." },
            { name: "Roasted Curry Powder", category: "Spices", revenue: "$140M", description: "Standardized spice mix essential for the island's unique cuisine." },
            { name: "Lemon Puff Biscuits", category: "Snacks", revenue: "$115M", description: "The iconic tea-time biscuit across all social strata." },
            { name: "White Refined Sugar", category: "Essentials", revenue: "$280M", description: "High demand for sweetening tea and traditional desserts." },
            { name: "Local Potatoes", category: "Produce", revenue: "$165M", description: "Versatile vegetable staple used in temperate and dry zone diets." },
            { name: "Dried Sprats", category: "Seafood", revenue: "$185M", description: "Popular preserved protein used to add depth to vegetable dishes." }
        ]
    },
    {
        id: "PAK",
        name: "Pakistan",
        isActive: true,
        coordinates: [30.3753, 69.3451],
        totalSales: 450000,
        growth: 15.2,
        topProduct: "Textiles",
        employees: 1200,
        forecast: "Up",
        history: [{ date: "Jan", value: 100 }, { date: "Feb", value: 120 }, { date: "Mar", value: 180 }, { date: "Apr", value: 200 }, { date: "May", value: 250 }],
        categories: [{ name: "Retail", value: 50 }, { name: "Online", value: 20 }, { name: "B2B", value: 30 }],
        performance: [{ metric: "Efficiency", score: 78 }, { metric: "Sat", score: 85 }, { metric: "Attendance", score: 88 }],
        groceries: [
            { name: "Stone-Ground Wheat Flour", category: "Grains", revenue: "$14.2B", description: "Used for making Roti/Naan, the core of the Pakistani diet." },
            { name: "Fresh Buffalo Milk", category: "Dairy", revenue: "$24.5B", description: "High-fat milk preferred for tea (Chai) and drinking." },
            { name: "Basmati Rice", category: "Grains", revenue: "$4.8B", description: "Top-tier rice variety for Pulao and Biryani." },
            { name: "Vanaspati Ghee", category: "Essentials", revenue: "$3.9B", description: "Traditional cooking fat used for rich flavor in curries." },
            { name: "Loose Leaf Black Tea", category: "Beverages", revenue: "$1.8B", description: "Pakistan is one of the world's largest importers of tea for Chai." },
            { name: "White Granulated Sugar", category: "Essentials", revenue: "$2.9B", description: "Essential for the high-sugar Pakistani tea culture." },
            { name: "Moong Dal", category: "Grains", revenue: "$1.4B", description: "Popular protein-rich legume used for daily light meals." },
            { name: "Fresh Beef", category: "Meat", revenue: "$9.5B", description: "Leading meat category for traditional Karahi and Nihari dishes." },
            { name: "Potatoes & Onions", category: "Produce", revenue: "$7.2B", description: "Base vegetables for almost every Pakistani curry base (Salan)." },
            { name: "Fresh Chicken", category: "Meat", revenue: "$5.8B", description: "Rapidly growing protein source due to increasing affordability." }
        ]
    },
    {
        id: "SAU",
        name: "Saudi Arabia",
        isActive: true,
        coordinates: [23.8859, 45.0792],
        totalSales: 1800000,
        growth: 6.8,
        topProduct: "Oil & Gas",
        employees: 2100,
        forecast: "Up",
        history: [{ date: "Jan", value: 600 }, { date: "Feb", value: 650 }, { date: "Mar", value: 700 }, { date: "Apr", value: 720 }, { date: "May", value: 800 }],
        categories: [{ name: "Retail", value: 25 }, { name: "Online", value: 25 }, { name: "B2B", value: 50 }],
        performance: [{ metric: "Efficiency", score: 82 }, { metric: "Sat", score: 85 }, { metric: "Attendance", score: 85 }],
        groceries: [
            { name: "Al-Khalas Dates", category: "Produce", revenue: "$1.4B", description: "Premium local dates, consumed daily and given as gifts." },
            { name: "Fresh Laban (Buttermilk)", category: "Dairy", revenue: "$1.9B", description: "Traditional cooling drink consumed heavily during meals and Ramadan." },
            { name: "Basmati Rice", category: "Grains", revenue: "$3.1B", description: "Indispensable for 'Kabsa', the national dish of Saudi Arabia." },
            { name: "Fresh Lamb/Mutton", category: "Meat", revenue: "$5.2B", description: "Highest preference among meats for traditional hospitality." },
            { name: "Bottled Mineral Water", category: "Beverages", revenue: "$1.1B", description: "High consumption due to desert climate and low tap water trust." },
            { name: "Arabian Coffee Blend", category: "Beverages", revenue: "$650M", description: "Lightly roasted coffee with cardamom, central to Saudi culture." },
            { name: "Frozen Meat Samosas", category: "Packaged", revenue: "$780M", description: "High-volume snack especially during the holy month of Ramadan." },
            { name: "Refined Corn Oil", category: "Essentials", revenue: "$1.2B", description: "Light oil preferred for high-temperature traditional cooking." },
            { name: "Pure Honey (Sidr)", category: "Essentials", revenue: "$450M", description: "Valued for both nutritional and medicinal purposes." },
            { name: "Canned Chickpeas", category: "Staples", revenue: "$550M", description: "Key ingredient for hummus and various Middle Eastern stews." }
        ]
    },
    {
        id: "OMN",
        name: "Oman",
        isActive: true,
        coordinates: [21.4735, 55.9754],
        totalSales: 320000,
        growth: 3.5,
        topProduct: "Fisheries",
        employees: 500,
        forecast: "Up",
        history: [{ date: "Jan", value: 120 }, { date: "Feb", value: 130 }, { date: "Mar", value: 140 }, { date: "Apr", value: 150 }, { date: "May", value: 160 }],
        categories: [{ name: "Retail", value: 40 }, { name: "Online", value: 20 }, { name: "B2B", value: 40 }],
        performance: [{ metric: "Efficiency", score: 80 }, { metric: "Sat", score: 90 }, { metric: "Attendance", score: 88 }],
        groceries: [
            { name: "Fresh Kingfish", category: "Seafood", revenue: "$780M", description: "Most prized local fish, fundamental to the Omani coastal diet." },
            { name: "Sella Basmati Rice", category: "Grains", revenue: "$580M", description: "Robust rice variety used for 'Shuwaa' and daily meals." },
            { name: "Omani Fardh Dates", category: "Produce", revenue: "$390M", description: "Dominant local date variety known for its sweetness and texture." },
            { name: "Frankincense Infused Tea", category: "Beverages", revenue: "$180M", description: "Unique local specialty combining Omani heritage with tea." },
            { name: "Omani Halwa", category: "Snacks", revenue: "$220M", description: "Traditional gelatinous sweet made with saffron and rosewater." },
            { name: "Imported Wheat Flour", category: "Grains", revenue: "$240M", description: "Used for local breads like 'Khubz Rakhal'." },
            { name: "Full Cream Milk Powder", category: "Dairy", revenue: "$380M", description: "Long-shelf life staple used for cooking and beverages." },
            { name: "Refined Palm Oil", category: "Essentials", revenue: "$190M", description: "Affordable cooking medium for large-scale frying." },
            { name: "Fresh Tomatoes", category: "Produce", revenue: "$340M", description: "Major components of Omani salads and gravy bases." },
            { name: "Fresh Chicken (Halal)", category: "Meat", revenue: "$310M", description: "The most affordable meat source for the growing urban population." }
        ]
    },
    {
        id: "GRL",
        name: "Greenland",
        isActive: true,
        coordinates: [71.7069, -42.6043],
        totalSales: 50000,
        growth: 1.5,
        topProduct: "Seafood",
        employees: 100,
        forecast: "Stable",
        history: [{ date: "Jan", value: 20 }, { date: "Feb", value: 22 }, { date: "Mar", value: 21 }, { date: "Apr", value: 23 }, { date: "May", value: 24 }],
        categories: [{ name: "Retail", value: 50 }, { name: "Online", value: 40 }, { name: "B2B", value: 10 }],
        performance: [{ metric: "Efficiency", score: 90 }, { metric: "Sat", score: 95 }, { metric: "Attendance", score: 90 }],
        groceries: [
            { name: "Frozen Shrimp", category: "Seafood", revenue: "$145M", description: "Greenland's largest export, also a major local dietary staple." },
            { name: "Imported Wheat Flour", category: "Grains", revenue: "$48M", description: "Essential for baking bread in an area where crops cannot grow." },
            { name: "Canned Luncheon Meat", category: "Packaged", revenue: "$38M", description: "Crucial non-perishable protein for remote settlements." },
            { name: "Long-Life UHT Milk", category: "Dairy", revenue: "$28M", description: "Most milk is imported from Denmark via sea; UHT is vital for shelf life." },
            { name: "Wild Crowberries", category: "Produce", revenue: "$4M", description: "Locally foraged wild berries used in traditional desserts." },
            { name: "Ground Coffee", category: "Beverages", revenue: "$18M", description: "High consumption due to the dark, cold climate; social staple." },
            { name: "High-Calorie Snacks", category: "Snacks", revenue: "$32M", description: "Portability and energy are valued for hunting and travel." },
            { name: "Imported Potatoes", category: "Produce", revenue: "$12M", description: "Core vegetable staple, almost entirely imported." },
            { name: "Canned Green Peas", category: "Packaged", revenue: "$22M", description: "Primary vegetable source during the long winter months." },
            { name: "Local Seal Meat", category: "Meat", revenue: "$55M", description: "Subsistence hunting products sold in local 'Kalaaliaraq' markets." }
        ]
    },
    {
        id: "YEM",
        name: "Yemen",
        isActive: true,
        coordinates: [15.5527, 48.5164],
        totalSales: 85000,
        growth: -1.2,
        topProduct: "Agriculture",
        employees: 250,
        forecast: "Down",
        history: [{ date: "Jan", value: 40 }, { date: "Feb", value: 35 }, { date: "Mar", value: 30 }, { date: "Apr", value: 28 }, { date: "May", value: 25 }],
        categories: [{ name: "Retail", value: 80 }, { name: "Online", value: 5 }, { name: "B2B", value: 15 }],
        performance: [{ metric: "Efficiency", score: 60 }, { metric: "Sat", score: 70 }, { metric: "Attendance", score: 75 }],
        groceries: [
            { name: "Imported Wheat Flour", category: "Grains", revenue: "$1.15B", description: "The absolute lifeline, used for 'Malooga' and 'Lahooh' breads." },
            { name: "Long Grain White Rice", category: "Grains", revenue: "$780M", description: "Primary calorie source often served with meat or beans." },
            { name: "Vegetable Shortening", category: "Essentials", revenue: "$480M", description: "Preferred shelf-stable fat for cooking in areas with limited power." },
            { name: "Cane Sugar", category: "Essentials", revenue: "$390M", description: "Critical for the very sweet tea and coffee consumed daily." },
            { name: "Powdered Milk", category: "Dairy", revenue: "$290M", description: "Important source of protein in areas where fresh milk is scarce." },
            { name: "Canned Fava Beans", category: "Packaged", revenue: "$210M", description: "The most common and affordable protein-rich breakfast." },
            { name: "Loose Leaf Black Tea", category: "Beverages", revenue: "$145M", description: "Fundamental social drink, often brewed with mint or cloves." },
            { name: "Red Onions", category: "Produce", revenue: "$380M", description: "Base aromatics locally grown and traded in traditional souks." },
            { name: "Sidr Honey", category: "Essentials", revenue: "$95M", description: "Yemen's most famous product, valued globally for its quality." },
            { name: "Dried Dates", category: "Produce", revenue: "$140M", description: "Traditional non-perishable energy source for the mountainous regions." }
        ]
    }
];

async function main() {
    process.stdout.write('Clearing database... ');
    await prisma.groceryItem.deleteMany();
    await prisma.salesRecord.deleteMany();
    await prisma.categoryDistribution.deleteMany();
    await prisma.performanceMetric.deleteMany();
    await prisma.country.deleteMany();
    console.log('Done.');

    console.log('Seeding 9 countries with full grocery datasets...');
    for (const country of ACTIVE_COUNTRIES) {
        await prisma.country.create({
            data: {
                id: country.id,
                name: country.name,
                isActive: country.isActive,
                lat: country.coordinates[0],
                lng: country.coordinates[1],
                totalSales: country.totalSales,
                growth: country.growth,
                topProduct: country.topProduct,
                employees: country.employees,
                forecast: country.forecast,
                salesHistory: {
                    create: country.history
                },
                categories: {
                    create: country.categories
                },
                performance: {
                    create: country.performance
                },
                groceries: {
                    create: country.groceries
                }
            }
        });
        console.log(`- Created ${country.name}`);
    }
    console.log('\nSeeding complete.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
