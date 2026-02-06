"use client";

import React from "react";
import { Truck, MapPin, Package, CheckCircle, Clock, Navigation } from "lucide-react";

export default function ShipperDashboard({ user, transactions, onSelectTx }: any) {
    console.log('ShipperDashboard - User:', user.id, user.name);
    console.log('ShipperDashboard - All transactions:', transactions);
    const cargoQueue = transactions.filter((tx: any) => tx.status === "SHIPPER_ASSIGNED");
    console.log('ShipperDashboard - Filtered cargo queue:', cargoQueue);

    return (
        <div className="space-y-6">
            <div className="bg-slate-900 border border-white/10 p-8 rounded-[40px] flex items-center justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Navigation size={80} />
                </div>
                <div className="flex items-center gap-5 relative z-10">
                    <div className="w-16 h-16 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                        <Truck size={32} />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">CARGO HUB</h3>
                        <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.2em]">{user.name} Logistics</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900 border border-white/5 p-6 rounded-3xl">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Fuel Tokens</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-sm text-indigo-400 opacity-60">TX</span>
                        <p className="text-3xl font-black text-white leading-none">{user.wallet?.toFixed(0) || "0"}</p>
                    </div>
                </div>
                <div className="bg-slate-900 border border-white/5 p-6 rounded-3xl">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Merit Points</p>
                    <div className="flex items-center gap-2">
                        <p className="text-3xl font-black text-amber-300 leading-none">{user.points?.toFixed(0) || 0}</p>
                        <div className="px-1.5 py-0.5 rounded bg-amber-300/10 border border-amber-300/20 text-[8px] font-black text-amber-300 uppercase">Points</div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-1">Active Deliveries</h4>
                {cargoQueue.map((tx: any) => (
                    <div
                        key={tx.id}
                        onClick={() => onSelectTx(tx)}
                        className="bg-slate-800 border border-white/5 hover:border-emerald-500/50 p-6 rounded-[32px] transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-slate-400">
                                    <Package size={20} />
                                </div>
                                <div>
                                    <p className="text-white font-bold text-sm">{tx.product.productname}</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Destination: {tx.country.id}</p>
                                </div>
                            </div>
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        </div>

                        <div className="flex items-center gap-2 mb-6">
                            <MapPin size={12} className="text-indigo-500" />
                            <div className="h-[2px] flex-1 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                            </div>
                            <MapPin size={12} className="text-emerald-500" />
                        </div>

                        <button
                            onClick={async (e) => {
                                e.stopPropagation();
                                await fetch("/api/transactions", {
                                    method: "PATCH",
                                    headers: { "Content-Type": "application/json" },
                                    body: JSON.stringify({
                                        id: tx.id,
                                        status: "DELIVERED",
                                        actionBy: user.id,
                                        note: "Delivery confirmed"
                                    })
                                });
                                window.location.reload();
                            }}
                            className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all"
                        >
                            <CheckCircle size={16} /> Confirm Arrival
                        </button>
                    </div>
                ))}
                {cargoQueue.length === 0 && (
                    <div className="text-center py-20 bg-slate-900/30 rounded-[40px] border-2 border-dashed border-white/5 opacity-30">
                        <Truck size={40} className="mx-auto mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest">No Cargo in Transit</p>
                    </div>
                )}
            </div>
        </div>
    );
}
