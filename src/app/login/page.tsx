"use client";

import React, { useState } from "react";
import { useAuth, Role } from "@/contexts/AuthContext";
import { motion } from "framer-motion";
import { Shield, User, Briefcase, Truck, ShoppingBag, Factory, LogIn } from "lucide-react";

const roles: { id: Role; label: string; icon: any; color: string }[] = [
    { id: "ADMIN", label: "Admin", icon: Shield, color: "from-purple-500 to-indigo-600" },
    { id: "MANAGER", label: "Manager", icon: Factory, color: "from-blue-500 to-cyan-600" },
    { id: "EMPLOYEE", label: "Employee", icon: Briefcase, color: "from-emerald-500 to-teal-600" },
    { id: "SHIPPER", label: "Shipper", icon: Truck, color: "from-amber-500 to-orange-600" },
    { id: "CUSTOMER", label: "Customer", icon: ShoppingBag, color: "from-pink-500 to-rose-600" },
    { id: "SUPPLIER", label: "Supplier", icon: User, color: "from-slate-500 to-slate-700" },
];

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: "",
        role: "CUSTOMER" as Role,
        countryId: ""
    });
    const [countries, setCountries] = useState<{ id: string, name: string }[]>([]);
    const { login, register, loading } = useAuth();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    React.useEffect(() => {
        fetch("/api/countries")
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    setCountries(data.map(c => ({ id: c.id, name: c.name })));
                }
            })
            .catch(err => console.error("Failed to fetch countries:", err));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            if (mode === "login") {
                await login(formData.email, formData.password, formData.role);
            } else {
                const user = await register(formData);
                if (user.status === "PENDING") {
                    setSuccess("Registration successful! Your account is PENDING approval from a Manager.");
                    setMode("login");
                } else {
                    await login(formData.email, formData.password, formData.role);
                }
            }
        } catch (err: any) {
            setError(err.message || "Authentication failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05)_0%,transparent_100%)] overflow-y-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-3xl shadow-2xl"
            >
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-white tracking-tighter uppercase mb-2">North Wind Access</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Select your identity and authenticate</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-4 mb-8 bg-slate-950/50 p-2 rounded-2xl border border-white/5">
                    <button
                        onClick={() => setMode("login")}
                        className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === "login" ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/25" : "text-slate-500 hover:text-white"}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => {
                            setMode("register");
                            if (formData.role === "ADMIN" || formData.role === "MANAGER") {
                                setFormData(prev => ({ ...prev, role: "CUSTOMER" }));
                            }
                        }}
                        className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${mode === "register" ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25" : "text-slate-500 hover:text-white"}`}
                    >
                        Register
                    </button>
                </div>

                {error && <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-400 text-xs font-bold text-center uppercase tracking-wider">{error}</div>}
                {success && <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-bold text-center uppercase tracking-wider">{success}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Credentials</label>
                        <div className="grid gap-4">
                            <input
                                type="email"
                                required
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-slate-950/80 border border-white/10 rounded-[20px] px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-700"
                            />
                            <input
                                type="password"
                                required
                                placeholder="Password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="w-full bg-slate-950/80 border border-white/10 rounded-[20px] px-6 py-4 text-white focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-700"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Identity Role</label>
                        <div className="grid grid-cols-2 gap-4">
                            {roles
                                .filter(role => mode === "login" || (role.id !== "ADMIN" && role.id !== "MANAGER"))
                                .map((role) => {
                                    const Icon = role.icon;
                                    const isActive = formData.role === role.id;
                                    return (
                                        <button
                                            key={role.id}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role.id })}
                                            className={`relative group p-4 rounded-[20px] border transition-all flex flex-col items-center gap-2 ${isActive
                                                ? `${mode === 'login' ? 'bg-indigo-500/20 border-indigo-500' : 'bg-emerald-500/20 border-emerald-500'} text-white`
                                                : "bg-slate-950/50 border-white/5 text-slate-600 hover:border-white/20"
                                                }`}
                                        >
                                            <Icon size={20} className={isActive ? (mode === 'login' ? "text-indigo-400" : "text-emerald-400") : ""} />
                                            <span className={`text-[9px] font-black uppercase tracking-widest ${isActive ? (mode === 'login' ? "text-indigo-400" : "text-emerald-400") : ""}`}>
                                                {role.label}
                                            </span>
                                        </button>
                                    );
                                })}
                        </div>
                    </div>

                    {mode === "register" && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="space-y-6 overflow-hidden">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] px-2">Profile Info</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <input
                                        type="text"
                                        required
                                        placeholder="Full Name"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-slate-950/80 border border-white/10 rounded-[20px] px-6 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all placeholder:text-slate-700"
                                    />
                                    <select
                                        required
                                        value={formData.countryId}
                                        onChange={(e) => setFormData({ ...formData, countryId: e.target.value })}
                                        className="w-full bg-slate-950/80 border border-white/10 rounded-[20px] px-6 py-4 text-white focus:outline-none focus:border-emerald-500 transition-all"
                                    >
                                        <option value="">Select Region</option>
                                        {countries.map(c => <option key={c.id} value={c.id} className="bg-slate-900 border-none">{c.name}</option>)}
                                    </select>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-5 rounded-[24px] font-black uppercase tracking-[0.4em] text-sm shadow-2xl transition-all flex items-center justify-center gap-3 ${mode === "login"
                            ? "bg-indigo-500 hover:bg-indigo-400 shadow-indigo-500/40 text-white"
                            : "bg-emerald-500 hover:bg-emerald-400 shadow-emerald-500/40 text-white"
                            }`}
                    >
                        {loading ? "Processing..." : (mode === "login" ? <><LogIn size={20} /> Access System</> : <><User size={20} /> Submit Application</>)}
                    </button>
                </form>
            </motion.div>
        </div>
    );
}
