"use client";

import React from "react";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import { X, TrendingUp, DollarSign, Package, Users, Shield } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";
import TransactionDialog from "./TransactionDialog";
import { useRouter } from "next/navigation";

// Role-specific imports
import AdminDashboard from "./roles/AdminDashboard";
import ManagerDashboard from "./roles/ManagerDashboard";
import EmployeeDashboard from "./roles/EmployeeDashboard";
import CustomerDashboard from "./roles/CustomerDashboard";
import SupplierDashboard from "./roles/SupplierDashboard";
import ShipperDashboard from "./roles/ShipperDashboard";

export default function CountryDashboard() {
    const { selectedCountry, setSelectedCountry, displayMode } = useCommandCenter();
    const { user, logout: authLogout } = useAuth();
    const [view, setView] = React.useState<"main" | "orders">("main");
    const [transactions, setTransactions] = React.useState<any[]>([]);
    const [selectedTx, setSelectedTx] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(false);

    const router = useRouter();

    const fetchTransactions = async () => {
        if (!user || !selectedCountry) return;
        setLoading(true);
        try {
            // For shippers, don't filter by country - they should see all assigned deliveries
            const countryParam = user.role === "SHIPPER" ? "" : `&countryId=${selectedCountry.id}`;
            const res = await fetch(`/api/transactions?userId=${user.id}&role=${user.role}${countryParam}`);

            if (!res.ok) {
                const text = await res.text();
                // console.error("API Error:", res.status, text); // Optional logging
                return;
            }

            const contentType = res.headers.get("content-type");
            if (!contentType || !contentType.includes("application/json")) {
                const text = await res.text();
                // console.error("Invalid JSON response:", text); // Optional logging
                return;
            }

            const data = await res.json();
            setTransactions(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error("Fetch TX network error:", e);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        if (selectedCountry) {
            fetchTransactions();
        }
    }, [selectedCountry, user]);

    if (!selectedCountry || !selectedCountry.analytics) return null;

    const { analytics, name } = selectedCountry;
    const isDesktop = displayMode === "desktop";

    const handleCreateOrder = async (productId: number, employeeId: string) => {
        if (!user || user.role !== "CUSTOMER") return;
        try {
            const res = await fetch("/api/transactions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    customerId: user.id,
                    employeeId, // Added employee ID
                    productId,
                    quantity: 1,
                    countryId: selectedCountry.id
                })
            });
            if (res.ok) {
                fetchTransactions();
            }
        } catch (e) { console.error(e); }
    };

    const renderRoleDashboard = () => {
        const props = { analytics, user, transactions, onSelectTx: setSelectedTx, onCreateOrder: handleCreateOrder };

        switch (user?.role) {
            case "ADMIN": return <AdminDashboard {...props} />;
            case "MANAGER": return <ManagerDashboard {...props} />;
            case "EMPLOYEE": return <EmployeeDashboard {...props} />;
            case "CUSTOMER": return <CustomerDashboard {...props} />;
            case "SUPPLIER": return <SupplierDashboard {...props} />;
            case "SHIPPER": return <ShipperDashboard {...props} />;
            default: return (
                <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-6">
                    <div className="w-20 h-20 bg-slate-800 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl">
                        <Shield className="text-rose-500" size={40} />
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-xl font-black text-white uppercase tracking-tight">Restricted Access</h3>
                        <p className="text-xs text-slate-400 font-medium max-w-[250px] mx-auto leading-relaxed">
                            You must be authenticated to access the commercial logic for this terminal.
                        </p>
                    </div>
                    <button
                        onClick={() => router.push('/login')}
                        className="px-8 py-4 bg-white text-slate-950 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-200 transition-all shadow-lg"
                    >
                        Authenticate User
                    </button>
                    <div className="pt-8 border-t border-white/5 w-full">
                        <p className="text-[9px] text-slate-600 font-mono uppercase">System Log: Authorization Missing</p>
                    </div>
                </div>
            );
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={isDesktop ? { x: "100%" } : { y: "100%" }}
                animate={isDesktop ? { x: 0 } : { y: 0 }}
                exit={isDesktop ? { x: "100%" } : { y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className={cn(
                    "absolute z-50 glass-panel overflow-hidden flex flex-col",
                    isDesktop
                        ? "right-0 top-0 h-full w-[450px] border-l border-white/10"
                        : "bottom-0 left-0 w-full h-[90vh] rounded-t-[40px] border-t border-white/10 bg-[#0d1b2a]"
                )}
            >
                {/* Header Section */}
                <div className="relative p-10 border-b border-white/5 bg-gradient-to-bl from-indigo-900/10 to-transparent">
                    <div className="flex items-start justify-between relative z-10">
                        <div className="flex items-center gap-5">
                            <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl flex-shrink-0 bg-slate-800">
                                <img
                                    src={`https://flagcdn.com/w80/${selectedCountry.id.toLowerCase().slice(0, 2)}.png`}
                                    alt={name}
                                    className="w-full h-full object-cover scale-125"
                                    onError={(e: any) => e.target.style.display = 'none'}
                                />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`w-2 h-2 rounded-full ${user ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`} />
                                    <h2 className="text-2xl font-black text-white tracking-tight uppercase leading-none">{name}</h2>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-[10px] text-indigo-400 font-black uppercase tracking-[0.3em]">
                                        {user?.role || "SECURE"} TERMINAL • REG: {selectedCountry.id}
                                    </p>
                                    {user && (
                                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                                            ACTIVE SESSION: <span className="text-white">{user.name || user.email}</span>
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            {user && (
                                <button title="Logout" onClick={() => { authLogout(); setSelectedCountry(null); }} className="p-3 bg-rose-500/10 hover:bg-rose-500/20 rounded-2xl border border-rose-500/20 transition-all text-rose-500">
                                    <Shield size={20} />
                                </button>
                            )}
                            <button onClick={() => setSelectedCountry(null)} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/5 transition-all">
                                <X size={20} className="text-slate-400" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-10 space-y-8 no-scrollbar">
                    {renderRoleDashboard()}
                </div>

                <AnimatePresence>
                    {selectedTx && (
                        <TransactionDialog
                            transaction={selectedTx}
                            onClose={() => setSelectedTx(null)}
                            onRefresh={fetchTransactions}
                        />
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>
    );
}
