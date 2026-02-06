"use client";

import React from "react";
import { Monitor, Smartphone } from "lucide-react";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function ModeToggle() {
    const { displayMode, toggleDisplayMode } = useCommandCenter();

    return (
        <div className="fixed top-6 right-6 z-50">
            <motion.button
                onClick={toggleDisplayMode}
                className="glass-button flex items-center gap-3 px-4 py-2 rounded-full text-white overflow-hidden relative group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                <div className="relative z-10 flex items-center gap-2">
                    {displayMode === "desktop" ? (
                        <>
                            <Monitor size={18} className="text-blue-400" />
                            <span className="text-sm font-medium">Desktop Mode</span>
                        </>
                    ) : (
                        <>
                            <Smartphone size={18} className="text-amber-400" />
                            <span className="text-sm font-medium">Mobile Mode</span>
                        </>
                    )}
                </div>

                {/* Hover Gradient Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>

            {/* Help tooltip or small indicator */}
            <div className="absolute top-12 right-0 bg-black/80 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                Click to toggle layout
            </div>
        </div>
    );
}
