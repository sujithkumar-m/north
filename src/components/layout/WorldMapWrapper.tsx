"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Loader } from "@react-three/drei";
import Globe from "@/components/globe/Globe";
import CountryDashboard from "@/components/dashboard/CountryDashboard";
import EnterpriseOperations from "@/components/dashboard/EnterpriseOperations";
import ModeToggle from "@/components/layout/ModeToggle";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Database } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import ProfileSidebar from "@/components/dashboard/ProfileSidebar";

const MobileHeader = () => {
    const { fetchCountries } = useCommandCenter();
    const { user } = useAuth();

    if (user?.role !== "ADMIN" && user?.role !== "MANAGER") return null;

    return (
        <div className="absolute top-0 left-0 w-full z-10 p-6 flex items-center justify-between bg-transparent text-white pointer-events-none">
            <div className="flex items-center gap-4 pointer-events-auto">
                <button className="text-2xl font-light opacity-80">‹</button>
                <div
                    className="text-xl font-semibold tracking-wide cursor-pointer hover:text-amber-400 transition-colors"
                    onClick={async () => {
                        const name = prompt("Enter new country name:");
                        if (!name) return;
                        const id = prompt("Enter 3-letter ID (e.g. SGP):", name.substring(0, 3).toUpperCase());
                        if (!id) return;

                        try {
                            const res = await fetch('/api/countries', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ id, name, lat: (Math.random() * 120) - 60, lng: (Math.random() * 240) - 120 })
                            });
                            if (res.ok) fetchCountries();
                        } catch (e) { console.error(e); }
                    }}
                >
                    Add region
                </div>
            </div>
            <button className="p-2 opacity-80 pointer-events-auto">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            </button>
        </div>
    );
};

function Scene() {
    const { selectedCountry } = useCommandCenter();

    return (
        <>
            {/* Improved Space Night Sky */}
            <Stars
                radius={300}
                depth={60}
                count={8000}
                factor={7}
                saturation={0}
                fade
                speed={0.5}
            />
            <Globe />
            <OrbitControls
                enablePan={false}
                enableZoom={true}
                minDistance={6}
                maxDistance={20}
                autoRotate={!selectedCountry}
                autoRotateSpeed={0.5}
                enableDamping={true}
                dampingFactor={0.05}
            />
        </>
    );
}

export default function WorldMap() {
    const { displayMode, fetchCountries, selectedCountry, countries, setSelectedCountry } = useCommandCenter();
    const { user } = useAuth();
    const [showOperations, setShowOperations] = useState(false);

    useEffect(() => {
        fetchCountries();
    }, []);

    // Auto-select the user's country if they have one and none is selected
    useEffect(() => {
        if (user?.countryId && !selectedCountry && countries.length > 0) {
            const userCountry = countries.find(c => c.id === user.countryId);
            if (userCountry) {
                console.log(`Auto-selecting regional terminal: ${user.countryId}`);
                setSelectedCountry(userCountry);
            }
        }
    }, [user, countries, selectedCountry]);

    const isMobile = displayMode === "mobile";
    const isDesktop = displayMode === "desktop";

    // Dynamic Layout Calculation for centering and shrinking
    const leftPanelOpen = isDesktop && showOperations;
    const rightPanelOpen = isDesktop && !!selectedCountry;
    const profilePanelOpen = isDesktop && !!user;

    // Scale globe "display small" when selecting or opening panels
    const globeScale = (leftPanelOpen || rightPanelOpen || profilePanelOpen) ? 0.75 : 1;

    // Position offsets
    const leftOffset = leftPanelOpen ? 250 : (profilePanelOpen ? 150 : 0);
    const rightOffset = rightPanelOpen ? -225 : 0;
    const xCenter = leftOffset + rightOffset;

    return (
        <div className="relative w-full h-screen bg-[#020617] overflow-hidden flex items-center justify-center">
            {/* Professional Deep Space Environment */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#0f172a_0%,_#020617_60%,_#000000_100%)] -z-10" />

            {/* Dynamic Star/Nebula Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-[10s]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none -z-10 animate-pulse duration-[8s]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-indigo-500/[0.02] rounded-full blur-[150px] pointer-events-none -z-10" />

            <ModeToggle />

            <motion.div
                layout
                className={cn(
                    "relative overflow-hidden w-full h-full",
                    isMobile ? "max-h-[85vh] rounded-[48px] border-[12px] border-slate-900 shadow-2xl" : ""
                )}
            >
                {displayMode === "mobile" && <MobileHeader />}

                {/* Profile Panel (Left Side Column) */}
                {profilePanelOpen && !showOperations && <ProfileSidebar />}

                <CountryDashboard />

                <AnimatePresence>
                    {showOperations && <EnterpriseOperations onClose={() => setShowOperations(false)} />}
                </AnimatePresence>

                {/* 3D Container with high-performance scaling and shifting */}
                <motion.div
                    animate={{
                        x: xCenter,
                        scale: globeScale
                    }}
                    transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    className="absolute inset-0 z-0 pointer-events-none"
                >
                    <div className="w-full h-full pointer-events-auto">
                        <Canvas
                            camera={{ position: [0, 0, 10], fov: 45 }}
                            dpr={[1, 2]}
                            gl={{ antialias: true, alpha: true, stencil: false, depth: true }}
                        >
                            <Suspense fallback={null}>
                                <Scene />
                            </Suspense>
                        </Canvas>
                    </div>

                    <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center select-none">
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 0.3, y: 0 }}
                            className="text-[12px] font-black text-white tracking-[0.8em] uppercase"
                        >
                            Logistics Hub
                        </motion.div>
                        <h2 className="text-4xl font-black text-white/5 tracking-tighter mt-1">COMMAND</h2>
                    </div>
                </motion.div>

                {/* Fixed Interface Controls - Show only for Admin/Manager when country is selected */}
                {(selectedCountry && (user?.role === "ADMIN" || user?.role === "MANAGER")) && (
                    <div className="absolute bottom-12 left-12 z-20 pointer-events-auto">
                        <motion.button
                            layout
                            onClick={() => setShowOperations(!showOperations)}
                            whileHover={{ scale: 1.05, backgroundColor: "rgba(79, 70, 229, 0.9)" }}
                            whileTap={{ scale: 0.95 }}
                            className={cn(
                                "group flex items-center gap-4 px-10 py-5 rounded-full font-black text-[11px] tracking-[0.25em] transition-all border backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
                                showOperations
                                    ? "bg-rose-500/90 border-rose-400/50 text-white shadow-rose-500/20"
                                    : "bg-white/5 border-white/10 text-white hover:border-indigo-500/50"
                            )}
                        >
                            <div className={cn(
                                "w-2.5 h-2.5 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all",
                                showOperations ? "bg-white animate-pulse" : "bg-indigo-500 group-hover:bg-indigo-400"
                            )} />
                            <Database size={18} className={cn("transition-transform", showOperations ? "rotate-180" : "")} />
                            {showOperations ? "EXIT COMMAND" : "ENTERPRISE HUB"}
                        </motion.button>
                    </div>
                )}

                <Loader />
            </motion.div>
        </div>
    );
}
