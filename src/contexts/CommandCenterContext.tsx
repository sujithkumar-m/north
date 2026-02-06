"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { CountryData } from "@/data/countries";

type DisplayMode = "desktop" | "mobile";

interface CommandCenterContextType {
    displayMode: DisplayMode;
    setDisplayMode: (mode: DisplayMode) => void;
    selectedCountry: CountryData | null;
    setSelectedCountry: (country: CountryData | null) => void;
    toggleDisplayMode: () => void;
    countries: CountryData[];
    setCountries: (countries: CountryData[]) => void;
    loading: boolean;
    fetchCountries: () => Promise<void>;
}

const CommandCenterContext = createContext<CommandCenterContextType | undefined>(
    undefined
);

export function CommandCenterProvider({ children }: { children: ReactNode }) {
    const [displayMode, setDisplayMode] = useState<DisplayMode>("desktop");
    const [selectedCountry, setSelectedCountry] = useState<CountryData | null>(
        null
    );
    const [countries, setCountries] = useState<CountryData[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchCountries = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/countries');

            if (!res.ok) {
                console.error("Failed to fetch countries:", res.status, res.statusText);
                return;
            }

            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                console.error("Invalid JSON from /api/countries");
                return;
            }

            const data = await res.json();
            if (Array.isArray(data)) {
                setCountries(data);
            }
        } catch (error) {
            console.error("Failed to fetch countries", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleDisplayMode = () => {
        setDisplayMode((prev) => (prev === "desktop" ? "mobile" : "desktop"));
    };

    return (
        <CommandCenterContext.Provider
            value={{
                displayMode,
                setDisplayMode,
                selectedCountry,
                setSelectedCountry,
                toggleDisplayMode,
                countries,
                setCountries,
                loading,
                fetchCountries,
            }}
        >
            {children}
        </CommandCenterContext.Provider>
    );
}

export function useCommandCenter() {
    const context = useContext(CommandCenterContext);
    if (context === undefined) {
        throw new Error(
            "useCommandCenter must be used within a CommandCenterProvider"
        );
    }
    return context;
}
