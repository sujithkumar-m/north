"use client";

import React from "react";
import { Shield, Activity, Users, Globe, Database, AlertCircle, User, Trophy } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard({ analytics, user }: any) {
    const [activeTab, setActiveTab] = React.useState("overview");

    return (
        <div className="space-y-6">
            <div className="flex gap-4 border-b border-white/10 pb-4">
                <button
                    onClick={() => setActiveTab("overview")}
                    className={`text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all ${activeTab === "overview" ? "bg-indigo-500 text-white" : "bg-transparent text-slate-500 hover:text-white"}`}
                >
                    System Overview
                </button>
                <button
                    onClick={() => setActiveTab("users")}
                    className={`text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all ${activeTab === "users" ? "bg-indigo-500 text-white" : "bg-transparent text-slate-500 hover:text-white"}`}
                >
                    User Management
                </button>
            </div>

            {activeTab === "overview" ? (
                <>
                    {/* System Status Banner */}
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-3xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping absolute opacity-75" />
                                <div className="w-3 h-3 bg-emerald-500 rounded-full relative" />
                            </div>
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] animate-pulse">System Online</span>
                        </div>
                        <div className="flex gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            <span>Uptime: 99.98%</span>
                            <span>Server: AP-Southeast-1</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 bg-gradient-to-r from-indigo-600/20 to-blue-600/20 border border-white/10 p-6 rounded-3xl flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
                                <Shield size={24} />
                            </div>
                            <div>
                                <h3 className="text-white font-black uppercase tracking-tighter text-lg">System Overseer</h3>
                                <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Global Master Access Level</p>
                            </div>
                            <div className="ml-auto">
                                <div className="px-4 py-2 bg-indigo-500/20 rounded-xl border border-indigo-500/30">
                                    <span className="text-[10px] font-black text-indigo-300 uppercase">v2.4.0 Switchboard</span>
                                </div>
                            </div>
                        </div>

                        <MetricSmall label="Total Users" value="1,284" icon={<Users size={14} />} color="text-blue-400" />
                        <div className="bg-slate-800/40 border border-white/5 p-4 rounded-2xl">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[9px] text-slate-500 font-bold uppercase">Admin Merit</span>
                                <span className="text-amber-400"><Trophy size={14} /></span>
                            </div>
                            <div className="flex items-center gap-2">
                                <p className="text-lg font-black text-amber-300 leading-none">{user.points?.toFixed(0) || 0}</p>
                                <div className="px-1 py-0.5 rounded bg-amber-300/10 border border-amber-300/20 text-[7px] font-black text-amber-300 uppercase tracking-tighter">PTS</div>
                            </div>
                        </div>
                        <MetricSmall label="DB Sync" value="99.9%" icon={<Database size={14} />} color="text-purple-400" />
                        <MetricSmall label="Latency" value="12ms" icon={<Globe size={14} />} color="text-amber-400" />
                    </div>


                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-slate-900/60 border border-white/5 rounded-[32px] p-6 space-y-4">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <AlertCircle size={14} className="text-rose-500" /> Global Transaction Audit
                                </h4>
                                <span className="text-[9px] text-slate-600 font-mono">LIVE FEED</span>
                            </div>
                            <div className="space-y-3 max-h-[200px] overflow-y-auto custom-scrollbar">
                                <AuditLogList />
                            </div>
                        </div>

                        <div className="bg-slate-900/60 border border-white/5 rounded-[32px] p-6 space-y-4">
                            <div className="flex justify-between items-center">
                                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] flex items-center gap-2">
                                    <Users size={14} className="text-amber-500" /> Top Regular Dealers
                                </h4>
                                <span className="text-[9px] text-amber-500/50 font-mono">CUSTOMER RANKING</span>
                            </div>
                            <TopCustomersList />
                        </div>
                    </div>

                    <div className="p-6 bg-indigo-600 rounded-3xl text-white shadow-2xl shadow-indigo-500/20 relative overflow-hidden group">
                        <div className="absolute -right-10 -bottom-10 opacity-10 rotate-12 group-hover:scale-110 transition-transform duration-700">
                            <Shield size={180} />
                        </div>
                        <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80 relative z-10">Global Revenue Override</p>
                        <p className="text-4xl font-black relative z-10">${(analytics.sales * 4.2 / 1000).toFixed(1)}k</p>
                        <div className="mt-6 flex gap-2 relative z-10">
                            <button className="flex-1 py-3 bg-white/20 rounded-xl text-[10px] font-black uppercase hover:bg-white/30 transition-all border border-white/10">Download Report</button>
                            <button className="flex-1 py-3 bg-black/20 rounded-xl text-[10px] font-black uppercase hover:bg-black/30 transition-all border border-black/10">Flush Log Table</button>
                        </div>
                    </div>
                </>
            ) : (
                <UserManagement />
            )}
        </div>
    );
}

function UserManagement() {
    const [users, setUsers] = React.useState<any[]>([]);
    const [refresh, setRefresh] = React.useState(0);

    React.useEffect(() => {
        // Fetch all users
        fetch('/api/users')
            .then(res => res.json())
            .then(data => { if (Array.isArray(data)) setUsers(data); });
    }, [refresh]);

    const handleAction = async (id: string, action: 'approve' | 'delete' | 'promote', role?: string) => {
        if (!confirm("Are you sure?")) return;

        try {
            if (action === 'delete') {
                await fetch(`/api/users?id=${id}`, { method: 'DELETE' });
            } else if (action === 'approve') {
                await fetch('/api/users', {
                    method: 'PATCH',
                    body: JSON.stringify({ id, status: 'ACTIVE' })
                });
            } else if (action === 'promote') {
                await fetch('/api/users', {
                    method: 'PATCH',
                    body: JSON.stringify({ id, role: 'MANAGER', status: 'ACTIVE' }) // Promote to Manager
                });
            }
            setRefresh(prev => prev + 1);
        } catch (e) {
            console.error(e);
            alert("Action failed");
        }
    };

    return (
        <div className="space-y-4">
            <div className="bg-slate-900 border border-white/5 p-6 rounded-[32px]">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Pending Registrations</h4>
                <div className="space-y-3">
                    {users.filter(u => u.status === 'PENDING').map(u => (
                        <div key={u.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-emerald-500/30">
                            <div>
                                <p className="text-white font-bold">{u.email}</p>
                                <p className="text-[10px] text-slate-400 uppercase">Requested Role: {u.role}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleAction(u.id, 'approve')} className="px-4 py-2 bg-emerald-500 text-white rounded-xl text-[10px] font-black uppercase">Approve</button>
                                <button onClick={() => handleAction(u.id, 'delete')} className="px-4 py-2 bg-rose-500/20 text-rose-500 rounded-xl text-[10px] font-black uppercase">Reject</button>
                            </div>
                        </div>
                    ))}
                    {users.filter(u => u.status === 'PENDING').length === 0 && <p className="text-xs text-slate-600 italic">No pending requests.</p>}
                </div>
            </div>

            <div className="bg-slate-900 border border-white/5 p-6 rounded-[32px]">
                <div className="flex justify-between items-center mb-6">
                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global User Directory</h4>
                    <span className="text-[10px] text-slate-600 font-mono">TOTAL: {users.length}</span>
                </div>

                <div className="space-y-3 max-h-[400px] overflow-y-auto custom-scrollbar">
                    {users.filter(u => u.status !== 'PENDING').map(u => (
                        <div key={u.id} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-2xl transition-all group">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white ${u.role === 'MANAGER' ? 'bg-purple-500' : 'bg-slate-800'}`}>
                                    {u.role === 'MANAGER' ? <Shield size={14} /> : <User size={14} />}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-white">{u.name || u.email} {u.role === 'MANAGER' && <span className="text-purple-400 text-[10px] ml-1">(Manager)</span>}</p>
                                    <p className="text-[9px] text-slate-500 uppercase">{u.role} • {u.countryId || 'Global'}</p>
                                </div>
                            </div>
                            <div className="flex gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                                {u.role !== 'MANAGER' && u.role !== 'ADMIN' && (
                                    <button onClick={() => handleAction(u.id, 'promote')} className="text-[9px] text-purple-400 font-bold uppercase hover:underline">Appoint Manager</button>
                                )}
                                {u.role !== 'ADMIN' && (
                                    <button onClick={() => handleAction(u.id, 'delete')} className="text-[9px] text-rose-500 font-bold uppercase hover:underline">Remove</button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

function AuditLogList() {
    const [logs, setLogs] = React.useState<any[]>([]);

    React.useEffect(() => {
        fetch('/api/transactions?role=ADMIN')
            .then(async res => {
                if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
                    return res.json();
                }
                return [];
            })
            .then(data => {
                if (Array.isArray(data)) {
                    // Extract all history items from all transactions
                    const allHistory = data.flatMap(tx =>
                        tx.history.map((h: any) => ({
                            ...h,
                            txId: tx.id
                        }))
                    );
                    // Sort by newest first
                    allHistory.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                    setLogs(allHistory.slice(0, 20));
                }
            })
            .catch(err => console.error("Audit log fetch error", err));
    }, []);

    if (logs.length === 0) return <div className="text-xs text-slate-500 italic">No audit records found.</div>;

    return (
        <>
            {logs.map((log, i) => (
                <LogEntry
                    key={i}
                    time={new Date(log.createdAt).toLocaleTimeString()}
                    msg={`${log.fromStatus} -> ${log.toStatus}: ${log.note || 'No note'}`}
                    status={log.toStatus === 'DECLINED' ? 'error' : 'success'}
                />
            ))}
        </>
    );
}

function MetricSmall({ label, value, icon, color }: any) {
    return (
        <div className="bg-slate-800/40 border border-white/5 p-4 rounded-2xl">
            <div className="flex justify-between items-center mb-1">
                <span className="text-[9px] text-slate-500 font-bold uppercase">{label}</span>
                <span className={color}>{icon}</span>
            </div>
            <p className="text-lg font-black text-white">{value}</p>
        </div>
    );
}


function LogEntry({ time, msg, status }: any) {
    return (
        <div className="flex gap-3 items-center opacity-70 border-b border-white/5 pb-2">
            <span className="text-[9px] font-mono text-slate-500">{time}</span>
            <span className="text-[10px] text-white font-medium">{msg}</span>
        </div>
    );
}

function TopCustomersList() {
    const [customers, setCustomers] = React.useState<any[]>([]);

    React.useEffect(() => {
        fetch('/api/users?role=CUSTOMER&sort=points&limit=5')
            .then(async res => {
                if (res.ok && res.headers.get("content-type")?.includes("application/json")) {
                    return res.json();
                }
                return [];
            })
            .then(data => {
                if (Array.isArray(data)) setCustomers(data);
            })
            .catch(e => console.error(e));
    }, []);

    if (customers.length === 0) return <div className="text-xs text-slate-500 italic">No customer data available.</div>;

    return (
        <div className="space-y-3">
            {customers.map((c, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-2xl border border-white/5">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-black text-slate-400">
                            {i + 1}
                        </div>
                        <div>
                            <p className="text-xs font-bold text-white">{c.name || c.email.split('@')[0]}</p>
                            <p className="text-[9px] text-slate-500 uppercase">{c.countryId} Region</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-black text-amber-500">{c.points.toFixed(0)} PTS</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
