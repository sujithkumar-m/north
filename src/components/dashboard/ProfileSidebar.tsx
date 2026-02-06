"use client";

import React from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { User, Wallet, Trophy, Shield, Power } from "lucide-react";

export default function ProfileSidebar() {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            className="absolute left-0 top-0 h-full w-[350px] z-40 p-8 flex flex-col gap-6"
        >
            <div className="glass-panel p-8 rounded-[40px] border border-white/10 flex flex-col gap-8 shadow-2xl bg-slate-950/40 backdrop-blur-3xl">
                <div className="flex flex-col items-center text-center gap-4">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-full blur opacity-40 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                        <div className="relative w-28 h-28 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 p-1">
                            <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center border-4 border-slate-900 overflow-hidden">
                                <img
                                    src={`https://api.dicebear.com/7.x/notionists/svg?seed=${user.email}`}
                                    alt="Avatar"
                                    className="w-full h-full object-cover scale-110"
                                />
                            </div>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white tracking-tight uppercase leading-none mb-2">{user.name || "Anonymous User"}</h2>
                        <div className="flex items-center justify-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.3em]">{user.role} IDENTITY</p>
                        </div>
                    </div>
                </div>

                <div className="grid gap-4">
                    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl group hover:border-indigo-500/30 transition-all">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Global Wallet</span>
                            <Wallet size={16} className="text-emerald-400" />
                        </div>
                        <p className="text-3xl font-black text-white leading-none">${user.wallet?.toLocaleString() || "0.00"}</p>
                    </div>

                    <div className="bg-white/5 border border-white/5 p-6 rounded-3xl group hover:border-purple-500/30 transition-all">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Reward Points</span>
                            <Trophy size={16} className="text-amber-400" />
                        </div>
                        <p className="text-3xl font-black text-white leading-none">{user.points?.toLocaleString() || "0"}</p>
                    </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4 px-4 py-3 bg-white/5 rounded-2xl border border-white/5">
                        <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center">
                            <Shield size={16} className="text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-none mb-1">Access Level</p>
                            <p className="text-[11px] text-white font-black uppercase">Standard Secured</p>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="w-full py-4 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-500 hover:text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3"
                    >
                        <Power size={14} />
                        Terminate Session
                    </button>
                </div>
            </div>

            <div className="mt-auto px-8 py-6 opacity-30">
                <p className="text-[9px] font-mono text-white leading-relaxed uppercase tracking-widest">
                    North Wind Global Command Terminal<br />
                    Node ID: {user.id.slice(-8)}<br />
                    Encryption: AES-256-GCM
                </p>
            </div>
        </motion.div>
    );
}
