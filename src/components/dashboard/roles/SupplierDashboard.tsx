"use client";

import React from "react";
import { Factory, DollarSign, Package, CheckCircle, Clock } from "lucide-react";

export default function SupplierDashboard({ user, transactions, onSelectTx }: any) {
    const supplyRequests = transactions.filter((tx: any) => tx.status === "ACCEPTED" || tx.status === "SUPPLIER_SELECTED");

    return (
        <div className="space-y-6">
            <div className="bg-slate-950 border border-white/10 p-8 rounded-[40px] flex items-center justify-between shadow-2xl">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[24px] bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                        <Factory size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tighter">Supply Core</h3>
                        <p className="text-[10px] text-emerald-500 font-black uppercase tracking-[0.2em]">{user.name} Operations</p>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[140px] bg-slate-900 border border-white/5 p-6 rounded-3xl">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Total Earnings</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-lg text-emerald-400 opacity-60">$</span>
                        <p className="text-3xl font-black text-white leading-none">{user.wallet?.toFixed(0) || "0"}</p>
                    </div>
                </div>
                <div className="flex-1 min-w-[140px] bg-slate-900 border border-white/5 p-6 rounded-3xl">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Merit Points</p>
                    <div className="flex items-center gap-2">
                        <p className="text-3xl font-black text-amber-300 leading-none">{user.points?.toFixed(0) || 0}</p>
                        <div className="px-1.5 py-0.5 rounded bg-amber-300/10 border border-amber-300/20 text-[8px] font-black text-amber-300 uppercase">Points</div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Fulfillment Queue</h4>
                {supplyRequests.map((tx: any) => (
                    <div
                        key={tx.id}
                        onClick={() => onSelectTx(tx)}
                        className="bg-slate-800/40 border border-white/5 hover:bg-slate-800 p-5 rounded-3xl transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="text-white font-bold tracking-tight">{tx.product.productname}</p>
                                <p className="text-[10px] text-slate-500 font-bold uppercase">Requested Qty: {tx.quantity}</p>
                            </div>
                            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-500/20">Fulfilling</span>
                        </div>
                        <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                            <Clock size={12} className="text-slate-600" />
                            <span className="text-[10px] text-slate-500">Awaiting pick by logistics</span>
                        </div>
                    </div>
                ))}
                {supplyRequests.length === 0 && (
                    <div className="text-center py-20 bg-slate-900/30 rounded-[40px] border-2 border-dashed border-white/5 opacity-30">
                        <Package size={40} className="mx-auto mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest">Storage Empty</p>
                    </div>
                )}
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5">
                <div className="flex justify-between items-center px-1">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Live Inventory</h4>
                    <button className="text-[9px] text-indigo-400 font-bold uppercase hover:text-indigo-300">Manage Stock</button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    {["Premium Coffee", "Organic Tea", "Spices", "Textiles"].map((item, i) => (
                        <div key={i} className="p-4 bg-slate-900/50 border border-white/5 rounded-2xl flex justify-between items-center">
                            <div>
                                <p className="text-xs font-bold text-slate-300">{item}</p>
                                <p className="text-[9px] text-slate-600 uppercase">Stock: {120 + i * 50} Units</p>
                            </div>
                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
