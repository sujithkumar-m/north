"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, CheckCircle, AlertTriangle, MessageSquare, DollarSign, Package, Truck, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function TransactionDialog({ transaction, onClose, onRefresh }: any) {
    const { user } = useAuth();
    const [price, setPrice] = useState(transaction.price || "");
    const [buyingPrice, setBuyingPrice] = useState(transaction.buyingPrice || "");
    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(false);
    const [declineReason, setDeclineReason] = useState("");
    const [isDeclining, setIsDeclining] = useState(false);

    const updateStatus = async (newStatus: string, extra: any = {}) => {
        setLoading(true);
        try {
            const res = await fetch("/api/transactions", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    id: transaction.id,
                    status: newStatus,
                    actionBy: user?.id,
                    note: note || `Transition to ${newStatus}`,
                    ...extra
                })
            });
            if (res.ok) {
                onRefresh();
                onClose();
            }
        } catch (error) {
            console.error("Update error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#020617] border border-white/10 w-full max-w-xl rounded-[40px] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tighter">Transaction Protocol</h3>
                        <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-1">ID: {transaction.id.slice(-8)}</p>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-2xl border border-white/5 transition-all">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <div className="p-8 space-y-6">
                    <div className="flex items-center gap-4 bg-white/5 p-6 rounded-3xl border border-white/5">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                            <Package size={24} />
                        </div>
                        <div>
                            <p className="text-white font-bold">{transaction.product.productname}</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Qty: {transaction.quantity}</p>
                        </div>
                        <div className="ml-auto text-right">
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Current Status</p>
                            <p className="text-xs font-black text-indigo-400 uppercase">{transaction.status}</p>
                        </div>
                    </div>

                    {isDeclining ? (
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-rose-500 uppercase tracking-widest">Decline Reason</label>
                            <textarea
                                value={declineReason}
                                onChange={(e) => setDeclineReason(e.target.value)}
                                className="w-full bg-slate-950 border border-rose-500/30 rounded-2xl p-4 text-white text-sm focus:outline-none"
                                placeholder="Explain why the request is being declined..."
                                rows={3}
                            />
                            <div className="flex gap-3">
                                <button onClick={() => updateStatus("DECLINED", { declineReason })} className="flex-1 py-4 bg-rose-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-400">Confirm Decline</button>
                                <button onClick={() => setIsDeclining(false)} className="px-8 bg-slate-900 text-slate-500 rounded-2xl font-black uppercase text-xs">Back</button>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Role Based Actions */}
                            {user?.role === "EMPLOYEE" && transaction.status === "PENDING" && (
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Quote Sales Price</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                        <input
                                            type="number"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            className="w-full bg-slate-950 border border-white/10 rounded-2xl pl-10 pr-4 py-4 text-white text-sm"
                                            placeholder="Enter selling price"
                                        />
                                    </div>
                                    <button onClick={() => updateStatus("PRICED", { price: parseFloat(price), employeeId: user.id })} className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-emerald-400">Send Price to Customer</button>
                                </div>
                            )}

                            {user?.role === "CUSTOMER" && transaction.status === "PRICED" && (
                                <div className="space-y-4">
                                    <div className="p-6 bg-emerald-500/10 border border-emerald-500/20 rounded-3xl text-center">
                                        <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest mb-1">Offered Price</p>
                                        <p className="text-3xl font-black text-white">${transaction.price}</p>
                                    </div>
                                    <div className="flex gap-3">
                                        <button onClick={() => updateStatus("ACCEPTED")} className="flex-1 py-4 bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400">Accept Order</button>
                                        <button onClick={() => updateStatus("NEGOTIATING")} className="flex-1 py-4 bg-amber-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-amber-400">Negotiate</button>
                                    </div>
                                </div>
                            )}

                            {user?.role === "EMPLOYEE" && transaction.status === "ACCEPTED" && (
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Acquisition Price from Supplier</label>
                                    <div className="relative">
                                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                        <input
                                            type="number"
                                            value={buyingPrice}
                                            onChange={(e) => setBuyingPrice(e.target.value)}
                                            className="w-full bg-slate-950 border border-white/10 rounded-2xl pl-10 pr-4 py-4 text-white text-sm"
                                            placeholder="Supplier cost"
                                        />
                                    </div>
                                    <button onClick={() => updateStatus("SUPPLIER_SELECTED", { buyingPrice: parseFloat(buyingPrice) })} className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400">Assign Supplier</button>
                                </div>
                            )}

                            {user?.role === "EMPLOYEE" && transaction.status === "SUPPLIER_SELECTED" && (
                                <div className="space-y-4">
                                    <p className="text-xs text-slate-400 text-center">Assign to logistics partner for delivery</p>
                                    <button onClick={() => updateStatus("SHIPPER_ASSIGNED", { shipperId: "demo_shipper_id" })} className="w-full py-4 bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400">Assign Shipper & Dispatch</button>
                                </div>
                            )}

                            {user?.role === "SHIPPER" && transaction.status === "SHIPPER_ASSIGNED" && (
                                <div className="space-y-4">
                                    <button onClick={() => updateStatus("DELIVERED")} className="w-full py-5 bg-emerald-500 text-white rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-emerald-400 flex items-center justify-center gap-2">
                                        <CheckCircle size={18} /> Confirm Delivery
                                    </button>
                                </div>
                            )}

                            {/* Generic Decline for everyone but Customer (who uses NEGOTIATE or just ignores) */}
                            {user?.role !== "CUSTOMER" && transaction.status !== "DELIVERED" && transaction.status !== "DECLINED" && (
                                <button onClick={() => setIsDeclining(true)} className="w-full py-4 text-rose-400 font-black text-[10px] uppercase tracking-widest border border-rose-500/20 rounded-2xl hover:bg-rose-500/5 transition-all">Decline Process</button>
                            )}

                            {/* Status and History view for Admin/Manager */}
                            {(user?.role === "ADMIN" || user?.role === "MANAGER") && (
                                <div className="mt-6 pt-6 border-t border-white/5">
                                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Audit Trail</h4>
                                    <div className="space-y-4 max-h-[150px] overflow-y-auto no-scrollbar">
                                        {transaction.history.map((h: any, i: number) => (
                                            <div key={i} className="flex gap-3 items-start opacity-70">
                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1" />
                                                <div>
                                                    <p className="text-[10px] text-white font-bold">{h.fromStatus} → {h.toStatus}</p>
                                                    <p className="text-[9px] text-slate-500">{h.note}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}
