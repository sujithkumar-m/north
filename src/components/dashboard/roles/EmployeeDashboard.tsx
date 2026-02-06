"use client";

import React from "react";
import { Briefcase, DollarSign, Activity, MessageSquare, ArrowRight, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmployeeDashboard({ analytics, user, transactions, onSelectTx }: any) {
    const pendingAction = transactions.filter((tx: any) => tx.status === "PENDING" || tx.status === "ACCEPTED" || tx.status === "SUPPLIER_SELECTED").length;
    const [shippers, setShippers] = React.useState<any[]>([]);
    const [selectedShipper, setSelectedShipper] = React.useState<string>("");
    const [activeTx, setActiveTx] = React.useState<any>(null);

    React.useEffect(() => {
        if (user.countryId) {
            fetch(`/api/users?role=SHIPPER&countryId=${user.countryId}`)
                .then(res => res.json())
                .then(data => { if (Array.isArray(data)) setShippers(data); });
        }
    }, [user.countryId]);

    const handleAssignShipper = async () => {
        if (!activeTx || !selectedShipper) return;
        console.log('Assigning shipper:', { txId: activeTx.id, shipperId: selectedShipper, status: 'SHIPPER_ASSIGNED' });
        try {
            const response = await fetch("/api/transactions", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: activeTx.id,
                    status: "SHIPPER_ASSIGNED",
                    shipperId: selectedShipper,
                    actionBy: user.id,
                    note: "Shipper assigned via Action Hub"
                })
            });
            const result = await response.json();
            console.log('Shipper assignment result:', result);
            setActiveTx(null);
            setSelectedShipper("");
            window.location.reload();
        } catch (e) {
            console.error('Shipper assignment error:', e);
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[40px] text-white shadow-2xl shadow-indigo-500/30 relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12">
                    <Briefcase size={200} />
                </div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-black uppercase tracking-tighter">Action Hub</h3>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-80 mt-1">Logged in as {user.name}</p>

                    <div className="flex flex-wrap items-center gap-x-12 gap-y-6 mt-8">
                        <div className="flex flex-col">
                            <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Pending Tasks</p>
                            <p className="text-3xl font-black">{pendingAction}</p>
                        </div>
                        <div className="hidden sm:block h-10 w-[1px] bg-white/10" />
                        <div className="flex flex-col">
                            <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">My Commission</p>
                            <p className="text-3xl font-black text-emerald-300">
                                <span className="text-lg opacity-60 mr-1">$</span>
                                {user.wallet?.toFixed(2) || "0.00"}
                            </p>
                        </div>
                        <div className="hidden sm:block h-10 w-[1px] bg-white/10" />
                        <div className="flex flex-col">
                            <p className="text-[9px] font-black uppercase tracking-[0.2em] opacity-60 mb-1">Merit Points</p>
                            <div className="flex items-center gap-2">
                                <p className="text-3xl font-black text-amber-300">{user.points?.toFixed(0) || 0}</p>
                                <div className="px-1.5 py-0.5 rounded bg-amber-300/10 border border-amber-300/20 text-[8px] font-black text-amber-300 uppercase">Points</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Pipeline</h4>
                    <span className="px-3 py-1 bg-white/5 rounded-full text-[9px] text-indigo-400 font-black border border-white/5">{transactions.length} REQ</span>
                </div>

                <div className="space-y-3">
                    {transactions.slice(0, 5).map((tx: any) => (
                        <div
                            key={tx.id}
                            className="bg-slate-900 border border-white/5 hover:border-indigo-500/50 p-4 rounded-3xl flex items-center justify-between gap-4 transition-all group"
                        >
                            <div className="flex items-center gap-4">
                                <div className={cn(
                                    "w-10 h-10 rounded-2xl flex items-center justify-center transition-all",
                                    tx.status === "PENDING" ? "bg-amber-500/10 text-amber-500" : "bg-indigo-500/10 text-indigo-400"
                                )}>
                                    {tx.status === "PENDING" ? <Activity size={20} /> : <CheckCircle size={20} />}
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm tracking-tight">{tx.product.productname}</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">{tx.status}</p>
                                </div>
                            </div>

                            {tx.status === "PENDING" && (
                                <button
                                    onClick={() => onSelectTx(tx)}
                                    className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-400"
                                >
                                    Process
                                </button>
                            )}
                            {tx.status === "SUPPLIER_SELECTED" && (
                                <button
                                    onClick={() => setActiveTx(tx)}
                                    className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-400"
                                >
                                    Assign Shipper
                                </button>
                            )}
                        </div>
                    ))}
                    {transactions.length === 0 && (
                        <div className="text-center py-10 opacity-30 italic text-xs">Waiting for customer requests...</div>
                    )}
                </div>
            </div>

            {/* Shipper Selection Modal */}
            <AnimatePresence>
                {activeTx && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-slate-900 border border-white/10 p-8 rounded-[32px] w-full max-w-md">
                            <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Assign Logistics</h4>
                            <p className="text-xs text-slate-500 mb-6">Select a certified shipper for delivery.</p>

                            <div className="space-y-3 mb-8 max-h-[300px] overflow-y-auto">
                                {shippers.map(ship => (
                                    <button
                                        key={ship.id}
                                        onClick={() => setSelectedShipper(ship.id)}
                                        className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${selectedShipper === ship.id ? "bg-emerald-500/20 border-emerald-500" : "bg-white/5 border-white/5 hover:bg-white/10"}`}
                                    >
                                        <div className="text-left">
                                            <p className="text-sm font-bold text-white">{ship.name || ship.email}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">Express Logistics</p>
                                        </div>
                                        {selectedShipper === ship.id && <div className="w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]" />}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button onClick={() => setActiveTx(null)} className="flex-1 py-4 rounded-xl bg-white/5 text-slate-400 font-black text-xs uppercase hover:bg-white/10">Cancel</button>
                                <button onClick={handleAssignShipper} disabled={!selectedShipper} className="flex-1 py-4 rounded-xl bg-emerald-500 text-white font-black text-xs uppercase disabled:opacity-50 hover:bg-emerald-400">Dispatch</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="bg-slate-800/40 p-6 rounded-3xl border border-white/5">
                <div className="flex items-center gap-3 mb-4">
                    <MessageSquare size={16} className="text-indigo-400" />
                    <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Commission Protocol</h4>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                    You earn a <b>5% commission</b> on all successful deliveries within your region. Points bonus of 2% is also credited to your merit score.
                </p>
            </div>
        </div>
    );
}

function cn(...classes: any[]) {
    return classes.filter(Boolean).join(" ");
}
