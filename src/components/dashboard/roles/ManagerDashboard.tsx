"use client";

import React from "react";
import { TrendingUp, Users, Package, MapPin, BarChart2, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function ManagerDashboard({ analytics, user }: any) {
    const [activeTab, setActiveTab] = React.useState("ops");

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h3 className="text-lg font-black text-white uppercase tracking-tighter">Regional Command</h3>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Operations Manager</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab("ops")}
                        className={`text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-xl border transition-all ${activeTab === 'ops' ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-transparent text-slate-500 border-transparent hover:border-white/10'}`}
                    >
                        Operations
                    </button>
                    <button
                        onClick={() => setActiveTab("hr")}
                        className={`relative text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-xl border transition-all ${activeTab === 'hr' ? 'bg-indigo-500 text-white border-indigo-500' : 'bg-transparent text-slate-500 border-transparent hover:border-white/10'}`}
                    >
                        HR & Staff
                        {analytics.pendingAuth > 0 && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-[#020617] animate-pulse" />
                        )}
                    </button>
                </div>
            </div>

            {activeTab === "ops" ? (
                <>
                    <div className="grid grid-cols-2 gap-4">
                        <MetricTile label="Staff Count" value={analytics.employees} icon={<Users size={18} />} trend="+4" />
                        <MetricTile label="Pending Auth" value={analytics.pendingAuth || 0} icon={<Package size={18} />} trend={analytics.pendingAuth > 0 ? "Action Required" : "All Clear"} />
                        <MetricTile label="Gross Growth" value={`${analytics.growth}%`} icon={<TrendingUp size={18} />} trend="Stable" />
                        <MetricTile label="Active Leads" value="84" icon={<BarChart2 size={18} />} trend="+12%" />
                    </div>

                    <div className="bg-white/5 border border-white/10 rounded-[32px] p-6">
                        <div className="flex justify-between items-center mb-6 px-1">
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Regional Staff Performance</h4>
                            <span className="text-[9px] text-emerald-500 font-bold uppercase">Live Ranking</span>
                        </div>
                        <StaffRanking user={user} />
                    </div>

                    <div className="bg-slate-900 border border-white/5 p-5 rounded-3xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-slate-400">
                                <MapPin size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] text-slate-500 font-bold uppercase">Base of Operations</p>
                                <p className="text-sm font-bold text-white tracking-tight">{user.countryId} Terminal</p>
                            </div>
                        </div>
                        <button className="text-[10px] font-black text-indigo-400 border border-indigo-400/30 px-4 py-2 rounded-xl uppercase">Map Settings</button>
                    </div>
                </>
            ) : (
                <HRManagement user={user} />
            )}
        </div>
    );
}

function HRManagement({ user }: any) {
    const [requests, setRequests] = React.useState<any[]>([]);
    const [refresh, setRefresh] = React.useState(0);

    React.useEffect(() => {
        // Fetch users. If manager has a country, filter by it. Otherwise fetch all.
        const url = user.countryId ? `/api/users?countryId=${user.countryId}` : '/api/users';
        console.log(`Manager fetching users from: ${url}`);

        fetch(url)
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data)) {
                    console.log(`Manager received ${data.length} users`);
                    setRequests(data);
                }
            })
            .catch(err => console.error("HR fetch error:", err));
    }, [user.countryId, refresh]);

    const handleAction = async (id: string, action: 'approve' | 'delete') => {
        try {
            if (action === 'delete') {
                await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
            } else if (action === 'approve') {
                await fetch('/api/users', {
                    method: 'PATCH',
                    body: JSON.stringify({ id, status: 'ACTIVE' })
                });
            }
            setRefresh(prev => prev + 1);
        } catch (e) { console.error(e); }
    };

    const pending = requests.filter(u => u.status === 'PENDING');
    const staff = requests.filter(u => u.status === 'ACTIVE' && u.role !== 'MANAGER' && u.role !== 'ADMIN');

    return (
        <div className="space-y-4">
            <div className="bg-slate-900 border border-white/5 p-6 rounded-[32px]">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Pending Regional Approvals</h4>
                <div className="space-y-3">
                    {pending.map(u => (
                        <div key={u.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-indigo-500/30">
                            <div>
                                <p className="text-white font-bold">{u.email}</p>
                                <p className="text-[10px] text-slate-400 uppercase">Apply: {u.role}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleAction(u.id, 'approve')} className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-[10px] font-black uppercase">Start</button>
                                <button onClick={() => handleAction(u.id, 'delete')} className="px-4 py-2 bg-rose-500/20 text-rose-500 rounded-xl text-[10px] font-black uppercase">Reject</button>
                            </div>
                        </div>
                    ))}
                    {pending.length === 0 && <p className="text-xs text-slate-600 italic">No pending applications.</p>}
                </div>
            </div>

            <div className="bg-slate-900 border border-white/5 p-6 rounded-[32px]">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Active Regional Personnel</h4>
                <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar">
                    {staff.map(u => (
                        <div key={u.id} className="flex justify-between items-center p-3 hover:bg-white/5 rounded-2xl group">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs text-slate-400">
                                    {u.name?.[0] || u.email[0].toUpperCase()}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{u.name || u.email}</p>
                                    <p className="text-[9px] text-slate-500 uppercase">{u.role}</p>
                                </div>
                            </div>
                            <button onClick={() => handleAction(u.id, 'delete')} className="text-[9px] text-rose-500 font-bold uppercase opacity-0 group-hover:opacity-100 transition-opacity">Dismiss</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StaffRanking({ user }: any) {
    const [staff, setStaff] = React.useState<any[]>([]);

    React.useEffect(() => {
        if (user?.countryId) {
            fetch(`/api/users?role=EMPLOYEE&countryId=${user.countryId}&sort=points&limit=5`)
                .then(async res => {
                    if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
                        return res.json();
                    }
                    return [];
                })
                .then(data => {
                    if (Array.isArray(data)) setStaff(data);
                })
                .catch(err => console.error("Staff rank fetch error", err));
        }
    }, [user]);

    return (
        <div className="space-y-4">
            {staff.map((emp: any, i: number) => (
                <div key={i} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold">
                        <span className="text-slate-300 uppercase tracking-wider">{i + 1}. {emp.name || emp.email.split('@')[0]}</span>
                        <div className="flex items-center gap-2">
                            <span className="text-amber-400">{emp.points.toFixed(0)} PTS</span>
                            <span className="text-slate-600">|</span>
                            <span className="text-emerald-400">${emp.wallet.toFixed(0)}</span>
                        </div>
                    </div>
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.min(emp.points / 100, 100)}%` }} // Normalized-ish
                            className="h-full bg-amber-500"
                        />
                    </div>
                </div>
            ))}
            {staff.length === 0 && <div className="text-center text-xs text-slate-500 italic">No active staff records found.</div>}
        </div>
    );
}

function MetricTile({ label, value, icon, trend }: any) {
    return (
        <div className="bg-slate-800/40 p-5 rounded-3xl border border-white/5">
            <div className="text-slate-500 mb-3">{icon}</div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{label}</p>
            <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-white">{value}</span>
                <span className="text-[9px] text-emerald-400 font-bold">{trend}</span>
            </div>
        </div>
    );
}
