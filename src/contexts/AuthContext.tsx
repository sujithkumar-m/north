"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type Role = "ADMIN" | "MANAGER" | "EMPLOYEE" | "SHIPPER" | "CUSTOMER" | "SUPPLIER";

interface User {
    id: string;
    email: string;
    role: Role;
    countryId?: string;
    name?: string;
    points: number;
    wallet: number;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string, role: Role) => Promise<void>;
    register: (data: any) => Promise<any>;
    logout: () => void;
    isAuthenticated: boolean;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Simple mock session persistence
        const storedUser = localStorage.getItem("nw_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string, role: Role) => { // Updated signature
        setLoading(true);
        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role }),
            });
            const data = await res.json();
            if (res.ok) {
                setUser(data.user);
                localStorage.setItem("nw_user", JSON.stringify(data.user));
                router.push("/");
            } else {
                throw new Error(data.error);
            }
        } catch (error: any) {
            console.error("Login history error:", error);
            throw error; // Re-throw to handle in UI
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData: any) => {
        setLoading(true);
        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });
            const data = await res.json();
            if (res.ok) {
                return data.user;
            } else {
                throw new Error(data.error);
            }
        } catch (error: any) {
            throw error;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("nw_user");
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user, loading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
