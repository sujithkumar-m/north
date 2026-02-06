"use client";

import React from "react";
import { ShoppingBag, Package, Star, Clock, ArrowRight, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomerDashboard({ analytics, user, transactions, onSelectTx, onCreateOrder }: any) {
    const [employees, setEmployees] = React.useState<any[]>([]);
    const [selectedEmployee, setSelectedEmployee] = React.useState<string>("");
    const [isOrderModalOpen, setIsOrderModalOpen] = React.useState(false);
    const [pendingProductId, setPendingProductId] = React.useState<number | null>(null);

    React.useEffect(() => {
        if (user.countryId) {
            fetch(`/api/users?role=EMPLOYEE&countryId=${user.countryId}`)
                .then(res => res.json())
                .then(data => { if (Array.isArray(data)) setEmployees(data); });
        }
    }, [user.countryId]);

    const initiateOrder = (productId: number) => {
        setPendingProductId(productId);
        setIsOrderModalOpen(true);
    };

    const confirmOrder = () => {
        if (pendingProductId && selectedEmployee) {
            onCreateOrder(pendingProductId, selectedEmployee);
            setIsOrderModalOpen(false);
            setPendingProductId(null);
            setSelectedEmployee("");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center bg-slate-900/40 p-6 rounded-3xl border border-white/5 mb-2">
                <div>
                    <h3 className="text-2xl font-black text-white uppercase tracking-tighter italic">MY MARKET</h3>
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-widest">Member Rank: Gold Hub</p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex flex-col items-end">
                        <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1">Merit Points</p>
                        <div className="flex items-center gap-2">
                            <Star size={14} className="text-amber-400 fill-amber-400" />
                            <span className="text-3xl font-black text-white leading-none">{user.points?.toFixed(0) || 0}</span>
                            <div className="px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/20 text-[8px] font-black text-amber-400 uppercase">PTS</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                <input
                    className="w-full bg-slate-900/80 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    placeholder="Search regional inventory..."
                />
            </div>

            <div className="space-y-4">
                <div className="flex justify-between items-center px-1">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Regional Catalog</h4>
                    <span className="text-[9px] text-indigo-400 font-medium">Auto-synced</span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                    {analytics.topGroceryProducts?.map((product: any, idx: number) => (
                        <div key={idx} className="bg-slate-900 border border-white/5 hover:border-indigo-500/30 p-5 rounded-3xl transition-all group flex items-center justify-between">
                            <div>
                                <h4 className="font-bold text-white text-md tracking-tight">{product.name}</h4>
                                <p className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">{product.revenue} • Verified</p>
                            </div>
                            <button
                                onClick={() => initiateOrder(idx + 1)}
                                className="px-6 py-3 bg-indigo-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-indigo-400 shadow-lg shadow-indigo-500/20 transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0"
                            >
                                Request
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Employee Selection Modal */}
            <AnimatePresence>
                {isOrderModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-slate-900 border border-white/10 p-8 rounded-[32px] w-full max-w-md">
                            <h4 className="text-xl font-black text-white uppercase tracking-tighter mb-2">Select Agent</h4>
                            <p className="text-xs text-slate-500 mb-6">Choose a regional employee to handle your request.</p>

                            <div className="space-y-3 mb-8 max-h-[300px] overflow-y-auto">
                                {employees.map(emp => (
                                    <button
                                        key={emp.id}
                                        onClick={() => setSelectedEmployee(emp.id)}
                                        className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${selectedEmployee === emp.id ? "bg-indigo-500/20 border-indigo-500" : "bg-white/5 border-white/5 hover:bg-white/10"}`}
                                    >
                                        <div className="text-left">
                                            <p className="text-sm font-bold text-white">{emp.name || emp.email}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">Sales Representative</p>
                                        </div>
                                        {selectedEmployee === emp.id && <div className="w-3 h-3 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)]" />}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button onClick={() => setIsOrderModalOpen(false)} className="flex-1 py-4 rounded-xl bg-white/5 text-slate-400 font-black text-xs uppercase hover:bg-white/10">Cancel</button>
                                <button onClick={confirmOrder} disabled={!selectedEmployee} className="flex-1 py-4 rounded-xl bg-indigo-500 text-white font-black text-xs uppercase disabled:opacity-50 hover:bg-indigo-400 shadow-lg shadow-indigo-500/20">Confirm Request</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="pt-6 border-t border-white/5 space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Order Pipeline</h4>
                {transactions.slice(0, 3).map((tx: any) => (
                    <div
                        key={tx.id}
                        onClick={() => onSelectTx(tx)}
                        className="p-4 bg-slate-950/50 rounded-2xl border border-white/5 flex items-center justify-between cursor-pointer hover:bg-slate-900 transition-all"
                    >
                        <div className="flex items-center gap-4">
                            <Clock size={16} className="text-amber-500" />
                            <div>
                                <p className="text-white font-bold text-xs">{tx.product.productname}</p>
                                <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest">{tx.status}</p>
                            </div>
                        </div>
                        {tx.employee && <p className="text-[9px] text-indigo-400 uppercase font-bold">{tx.employee.name}</p>}
                        <ArrowRight size={14} className="text-slate-700" />
                    </div>
                ))}
            </div>
        </div>
    );
}
