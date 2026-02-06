import { z } from "zod";

export const SalesRecordSchema = z.object({
    date: z.string().min(1),
    value: z.number().nonnegative(),
});

export const CategorySchema = z.object({
    name: z.string().min(1),
    value: z.number().min(0).max(100),
});

export const PerformanceSchema = z.object({
    metric: z.string().min(1),
    score: z.number().min(0).max(100),
});

export const GroceryItemSchema = z.object({
    name: z.string().min(1),
    category: z.string().min(1),
    revenue: z.string().min(1),
    description: z.string().min(1),
});

export const CountryDataSchema = z.object({
    id: z.string().length(3),
    name: z.string().min(2),
    isActive: z.boolean(),
    coordinates: z.tuple([z.number(), z.number()]),
    analytics: z.object({
        sales: z.number().nonnegative(),
        growth: z.number(),
        topProduct: z.string(),
        employees: z.number().int().nonnegative(),
        forecast: z.enum(["Up", "Down", "Stable"]),
        history: z.array(SalesRecordSchema),
        categories: z.array(CategorySchema),
        employeePerformance: z.array(PerformanceSchema),
        topGroceryProducts: z.array(GroceryItemSchema).optional(),
    }),
});

export const EmployeeSchema = z.object({
    firstname: z.string().min(2, "First name must be at least 2 characters"),
    lastname: z.string().min(2, "Last name must be at least 2 characters"),
    title: z.string().min(2, "Title is required"),
    city: z.string().min(2, "City is required"),
    country: z.string().min(2, "Country is required"),
});

export const SupplierSchema = z.object({
    companyname: z.string().min(2, "Company name is required"),
    contactname: z.string().min(2, "Contact name is required"),
    contacttitle: z.string().min(2, "Contact title is required"),
    city: z.string().min(2, "City is required"),
    country: z.string().min(2, "Country is required"),
    phone: z.string().min(5, "Valid phone number is required"),
});

export const ShipperSchema = z.object({
    companyname: z.string().min(2, "Company name is required"),
    phone: z.string().min(5, "Valid phone number is required"),
});

export const CustomerSchema = z.object({
    companyname: z.string().min(2, "Company name is required"),
    contactname: z.string().min(2, "Contact name is required"),
    contacttitle: z.string().min(2, "Contact title is required").optional(),
    city: z.string().min(2, "City is required"),
    country: z.string().min(2, "Country is required"),
    phone: z.string().min(5, "Valid phone number is required"),
});

export type ValidatedCountry = z.infer<typeof CountryDataSchema>;
export type ValidatedEmployee = z.infer<typeof EmployeeSchema>;
export type ValidatedSupplier = z.infer<typeof SupplierSchema>;
export type ValidatedShipper = z.infer<typeof ShipperSchema>;
export type ValidatedCustomer = z.infer<typeof CustomerSchema>;
