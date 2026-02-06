"use client";

import React, { useState, useEffect, useMemo, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X, Users, Truck, Factory, Plus, Trash2, Edit2, ShoppingBag,
    Save, AlertCircle, Building2, Phone, User as UserIcon,
    Briefcase, MapPin, Globe, Database as DbIcon, Loader2,
    ArrowRight, CheckCircle2, ShieldCheck, Activity, Package
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCommandCenter } from "@/contexts/CommandCenterContext";
import {
    EmployeeSchema, SupplierSchema, ShipperSchema, CustomerSchema
} from "@/lib/validations";

type ResourceType = "employees" | "suppliers" | "shippers" | "customers" | "history";

// --- Components ---

const InputField = ({ label, value, error, onChange }: any) => (
    <div className="space-y-1.5">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] px-1">{label}</label>
        <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            className={cn(
                "w-full bg-slate-950/80 border rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 placeholder:text-slate-800 transition-all",
                error ? "border-rose-500/50 focus:ring-rose-500/10" : "border-white/5 focus:border-indigo-500/50 focus:ring-indigo-500/10"
            )}
        />
        {error && (
            <div className="flex items-center gap-1.5 text-rose-500/80 text-[10px] font-bold px-1 mt-1">
                <AlertCircle size={10} /> {error}
            </div>
        )}
    </div>
);

const ResourceForm = ({ view, initialData, errors: serverErrors, onSave, onCancel }: any) => {
    const [formData, setFormData] = useState(initialData || {});
    const [localErrors, setLocalErrors] = useState<any>({});

    const handleSave = () => {
        const schema = view === "employees" ? EmployeeSchema :
            view === "suppliers" ? SupplierSchema :
                view === "shippers" ? ShipperSchema : CustomerSchema;

        const result = schema.safeParse(formData);
        if (!result.success) {
            const fieldErrors: any = {};
            result.error.issues.forEach(issue => { fieldErrors[issue.path[0]] = issue.message; });
            setLocalErrors(fieldErrors);
            return;
        }
        onSave(formData);
    };

    const combinedErrors = { ...localErrors, ...serverErrors };

    return (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-indigo-500/10 border border-indigo-500/30 rounded-[32px] p-6 space-y-5 shadow-2xl">
            <div className="grid grid-cols-2 gap-4">
                {view === "employees" ? (
                    <>
                        <InputField label="First Name" value={formData.firstname} error={combinedErrors.firstname} onChange={(v: any) => setFormData({ ...formData, firstname: v })} />
                        <InputField label="Last Name" value={formData.lastname} error={combinedErrors.lastname} onChange={(v: any) => setFormData({ ...formData, lastname: v })} />
                    </>
                ) : (
                    <div className="col-span-2">
                        <InputField label="Company Entity" value={formData.companyname} error={combinedErrors.companyname} onChange={(v: any) => setFormData({ ...formData, companyname: v })} />
                    </div>
                )}
                <InputField label="Primary Contact" value={formData.contactname} error={combinedErrors.contactname} onChange={(v: any) => setFormData({ ...formData, contactname: v })} />
                <InputField label="City Hub" value={formData.city} error={combinedErrors.city} onChange={(v: any) => setFormData({ ...formData, city: v })} />
                <InputField label="Region" value={formData.country} error={combinedErrors.country} onChange={(v: any) => setFormData({ ...formData, country: v })} />
                <InputField label="Direct Line" value={formData.phone} error={combinedErrors.phone} onChange={(v: any) => setFormData({ ...formData, phone: v })} />
            </div>
            <div className="flex gap-3">
                <button onClick={handleSave} className="flex-1 py-4 bg-indigo-500 text-white rounded-2xl font-black text-[10px] tracking-widest uppercase hover:bg-indigo-400 transition-all"><Save size={16} className="inline mr-2" /> COMMIT SQL</button>
                <button onClick={onCancel} className="px-8 bg-slate-900 text-slate-500 rounded-2xl font-black uppercase text-[10px] tracking-widest">Abort</button>
            </div>
        </motion.div>
    );
};

const ResourceCard = memo(({ view, item, onEdit, onDelete, onConnect }: any) => (
    <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="group bg-slate-900/40 border border-white/5 rounded-3xl p-5 hover:bg-slate-800/60 transition-all relative overflow-hidden">
        <div className="flex justify-between items-center relative z-10">
            <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-white/5 flex items-center justify-center text-indigo-400">
                    {view === "employees" ? <UserIcon size={20} /> : view === "suppliers" ? <Factory size={20} /> : view === "shippers" ? <Truck size={20} /> : <Users size={20} />}
                </div>
                <div>
                    <h4 className="font-bold text-white text-md tracking-tight">{view === "employees" ? `${item.firstname} ${item.lastname}` : item.companyname}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{item.city}, {item.country}</p>
                </div>
            </div>
            <div className="flex gap-2">
                {view === "customers" && (
                    <button onClick={onConnect} className="p-2.5 bg-emerald-500/10 hover:bg-emerald-500/30 text-emerald-400 rounded-xl border border-emerald-500/20 transition-all group-hover:scale-105">
                        <Activity size={16} />
                    </button>
                )}
                <button onClick={onEdit} className="p-2.5 bg-slate-950/50 hover:bg-blue-500/20 text-blue-400 rounded-xl transition-all border border-white/5"><Edit2 size={16} /></button>
                <button onClick={onDelete} className="p-2.5 bg-slate-950/50 hover:bg-rose-500/20 text-rose-400 rounded-xl transition-all border border-white/5"><Trash2 size={16} /></button>
            </div>
        </div>
    </motion.div>
));
ResourceCard.displayName = "ResourceCard";

// --- Main Hub ---

export default function EnterpriseOperations({ onClose }: { onClose: () => void }) {
    const { displayMode, selectedCountry } = useCommandCenter();
    const [view, setView] = useState<ResourceType>("employees");
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [transactionFlow, setTransactionFlow] = useState<any>(null); // To manage the connection pipeline

    const isDesktop = displayMode === "desktop";

    useEffect(() => { fetchData(); setIsAdding(false); setEditingId(null); }, [view]);

    const fetchData = async () => {
        setLoading(true);
        setData([]);
        try {
            let endpoint = view;
            let url = `/api/${endpoint}`;

            if (view === "history") {
                url = `/api/transactions?role=ADMIN&countryId=${selectedCountry?.id || ''}`; // Admin view sees all of country
            } else {
                url = `/api/${endpoint}?country=${selectedCountry?.name || ''}`;
            }

            const res = await fetch(url);
            const json = await res.json();
            setData(Array.isArray(json) ? json : []);
        } catch (e) { console.error(e); }
        finally { setLoading(false); }
    };

    const handleCrudAction = async (payload: any, id?: number) => {
        const method = id ? 'PATCH' : 'POST';
        const url = id ? `/api/${view}/${id}` : `/api/${view}`;
        try {
            const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (res.ok) { setIsAdding(false); setEditingId(null); fetchData(); }
        } catch (e) { console.error(e); }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Confirm persistent SQL deletion?")) return;
        try {
            const res = await fetch(`/api/${view}/${id}`, { method: 'DELETE' });
            if (res.ok) setData(prev => prev.filter(item => (item.empid || item.supplierid || item.shipperid || item.custid) !== id));
        } catch (e) { console.error(e); }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={isDesktop ? { x: "-100%" } : { y: "100%" }}
                animate={isDesktop ? { x: 0 } : { y: 0 }}
                exit={isDesktop ? { x: "-100%" } : { y: "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 200 }}
                className={cn(
                    "absolute z-[70] glass-panel overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)]",
                    isDesktop ? "left-0 top-0 h-full w-[520px] border-r border-white/10" : "bottom-0 left-0 w-full h-[95vh] rounded-t-[50px] bg-[#020617] border-t border-white/10"
                )}
            >
                {/* Hub Header */}
                <div className="p-10 border-b border-white/5 bg-gradient-to-br from-indigo-950/20 to-transparent">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-indigo-500 rounded-3xl shadow-2xl shadow-indigo-500/20">
                                <DbIcon size={24} className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-black text-white tracking-tighter uppercase">Enterprise Hub</h1>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Transaction Pipeline Active</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-4 hover:bg-white/5 rounded-3xl transition-all border border-white/5"><X size={20} className="text-slate-500" /></button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex p-1.5 gap-1 bg-slate-950/50 rounded-[24px] border border-white/5">
                        <TabItem active={view === "employees"} icon={<Users size={14} />} label="Staff" onClick={() => setView("employees")} />
                        <TabItem active={view === "suppliers"} icon={<Factory size={14} />} label="Supply" onClick={() => setView("suppliers")} />
                        <TabItem active={view === "shippers"} icon={<Truck size={14} />} label="Logistics" onClick={() => setView("shippers")} />
                        <TabItem active={view === "customers"} icon={<ShoppingBag size={14} />} label="Consumers" onClick={() => setView("customers")} />
                        <TabItem active={view === "history"} icon={<Activity size={14} />} label="History" onClick={() => setView("history")} />
                    </div>
                </div>

                {/* Dynamic Content Registry */}
                <div className="flex-1 overflow-y-auto p-10 space-y-8 scrollbar-hide">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-black text-white tracking-tight capitalize">{view === "history" ? "Market Transaction Logs" : `${view} Registry`}</h2>
                        {(!isAdding && view !== "history") && (
                            <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3.5 bg-indigo-500 hover:bg-indigo-400 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all">
                                <Plus size={16} /> NEW {view.slice(0, -1)}
                            </button>
                        )}
                    </div>

                    <div className="space-y-4">
                        <AnimatePresence mode="popLayout">
                            {isAdding && (
                                <ResourceForm view={view} onSave={(p: any) => handleCrudAction(p)} onCancel={() => setIsAdding(false)} />
                            )}

                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-40">
                                    <Loader2 className="animate-spin text-indigo-500" size={32} />
                                    <span className="text-[10px] font-black tracking-widest text-slate-400">QUERYING SQL...</span>
                                </div>
                            ) : data.length === 0 ? (
                                <div className="text-center py-20 border-2 border-dashed border-white/5 rounded-[40px] opacity-30">
                                    <DbIcon className="mx-auto mb-4" size={40} />
                                    <p className="text-sm font-bold uppercase tracking-widest">No Records Found</p>
                                </div>
                            ) : view === "history" ? (
                                data.map((tx, idx) => (
                                    <motion.div key={`tx-${tx.id || idx}`} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-slate-900/40 border border-white/5 rounded-3xl space-y-4">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-3">
                                                <div className={cn("w-2 h-2 rounded-full",
                                                    tx.status === 'DELIVERED' ? "bg-emerald-500" :
                                                        tx.status === 'DECLINED' ? "bg-rose-500" :
                                                            "bg-amber-500")}
                                                />
                                                <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">TRANS-ID: {tx.id.slice(-8)}</span>
                                                <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[8px] text-slate-400 font-black uppercase">{tx.country.id}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-slate-500">{new Date(tx.updatedAt).toLocaleDateString()}</span>
                                        </div>

                                        <div className="flex items-center gap-4 bg-black/20 p-4 rounded-2xl border border-white/5">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                                                <Package size={20} />
                                            </div>
                                            <div>
                                                <p className="text-white font-bold text-sm">{tx.product.productname}</p>
                                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Qty: {tx.quantity}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-3 gap-6">
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Pricing</p>
                                                <p className="text-xs font-bold text-white">${tx.price || 0}</p>
                                            </div>
                                            <div className="space-y-1 text-center">
                                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Commission</p>
                                                <p className="text-xs font-black text-emerald-400">
                                                    +${((tx.price - tx.buyingPrice) * 0.05 || 0).toFixed(2)}
                                                </p>
                                            </div>
                                            <div className="space-y-1 text-right">
                                                <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Status</p>
                                                <p className={cn("text-xs font-black uppercase tracking-widest",
                                                    tx.status === 'DELIVERED' ? "text-emerald-500" :
                                                        tx.status === 'DECLINED' ? "text-rose-500" :
                                                            "text-amber-500")}>
                                                    {tx.status}
                                                </p>
                                            </div>
                                        </div>

                                        {tx.history && tx.history.length > 0 && (
                                            <div className="pt-3 border-t border-white/5">
                                                <p className="text-[9px] font-bold text-slate-500 uppercase flex items-center gap-2">
                                                    <Activity size={10} className="text-indigo-400" /> Latest Act: <span className="text-slate-300 normal-case italic">"{tx.history[0].note}"</span>
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                ))
                            ) : data.map((item, idx) => {
                                const id = item.empid || item.supplierid || item.shipperid || item.custid || `idx-${idx}`;
                                return (
                                    <div key={`${view}-${id}`}>
                                        {editingId === id ? (
                                            <ResourceForm view={view} initialData={item} onSave={(p: any) => handleCrudAction(p, id)} onCancel={() => setEditingId(null)} />
                                        ) : (
                                            <ResourceCard
                                                view={view}
                                                item={item}
                                                onEdit={() => setEditingId(id)}
                                                onDelete={() => handleDelete(id)}
                                                onConnect={() => setTransactionFlow({ customer: item, step: 1 })}
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Transaction Pipeline Overlay */}
                <AnimatePresence>
                    {transactionFlow && (
                        <TransactionWorkflow
                            flow={transactionFlow}
                            onClose={() => setTransactionFlow(null)}
                            onComplete={() => { setTransactionFlow(null); fetchData(); }}
                        />
                    )}
                </AnimatePresence>
            </motion.div>
        </AnimatePresence>
    );
}

function TabItem({ active, icon, label, onClick }: any) {
    return (
        <button onClick={onClick} className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-[18px] transition-all",
            active ? "bg-indigo-500 text-white shadow-xl shadow-indigo-500/20" : "text-slate-500 hover:text-white hover:bg-white/5"
        )}>
            {icon}
            <span className="text-[9px] font-black uppercase tracking-widest">{label}</span>
        </button>
    );
}

// --- Transaction Pipeline Component ---

// --- Transaction Pipeline Component ---

function TransactionWorkflow({ flow, onClose, onComplete }: any) {
    const { selectedCountry } = useCommandCenter();
    const [step, setStep] = useState(1); // 1: Product, 2: Prices, 3: Staff, 4: Logistics, 5: Shipper Auth
    const [products, setProducts] = useState<any[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);
    const [shippers, setShippers] = useState<any[]>([]);
    const [selection, setSelection] = useState<any>({
        customer: flow.customer,
        buyingPrice: 0,
        sellingPrice: 0,
        shipperNote: ""
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState<"idle" | "processing" | "approved" | "rejected" | "error">("idle");

    useEffect(() => {
        const load = async () => {
            const [p, e, s] = await Promise.all([
                fetch('/api/products').then(r => r.json()),
                fetch('/api/employees').then(r => r.json()),
                fetch('/api/shippers').then(r => r.json())
            ]);
            setProducts(p); setEmployees(e); setShippers(s);
        };
        load();
    }, []);

    const processFinalTransaction = async (finalStatus: "Approved" | "Rejected") => {
        setLoading(true); setStatus("processing");
        const payload = {
            customerId: Number(selection.customer?.custid || 0),
            productId: Number(selection.product?.productid || 0),
            employeeId: Number(selection.employee?.empid || 0),
            shipperId: Number(selection.shipper?.shipperid || 0),
            country: selectedCountry?.name || "Unknown",
            buyingPrice: Number(selection.buyingPrice || 0),
            sellingPrice: Number(selection.sellingPrice || 0),
            status: finalStatus,
            shipperMessage: selection.shipperNote || ""
        };
        console.log("PIPELINE FINAL PAYLOAD:", payload);

        try {
            const res = await fetch('/api/market-transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            console.log("PIPELINE SERVER STATUS:", res.status);

            if (res.ok) {
                setStatus(finalStatus === "Approved" ? "approved" : "rejected");
                setTimeout(onComplete, 2500);
            } else {
                const errText = await res.text();
                console.error("PIPELINE SERVER ERROR RAW:", errText);
                setStatus("error");
            }
        } catch (e) {
            console.error("PIPELINE FETCH EXCEPTION:", e);
            setStatus("error");
        }
        finally { setLoading(false); }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-[80] bg-slate-950/95 backdrop-blur-2xl p-10 flex flex-col">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h3 className="text-2xl font-black text-white tracking-widest uppercase">Pipeline Core v2.1 [DEBUG]</h3>
                    <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-[0.3em] mt-1">Advanced Market Logistics Protocol</p>
                </div>
                <button onClick={onClose} className="p-4 bg-white/5 rounded-3xl border border-white/5 text-slate-500 hover:text-white"><X size={20} /></button>
            </div>

            {/* Visual Progress Map */}
            <div className="flex items-center justify-between px-10 mb-12 relative">
                <div className="absolute top-1/2 left-20 right-20 h-0.5 bg-white/5 -z-10" />
                <WorkflowNode active={step >= 1} done={step > 1} label="Consumer" icon={<Users size={16} />} />
                <WorkflowNode active={step >= 3} done={step > 3} label="Staff" icon={<Briefcase size={16} />} />
                <WorkflowNode active={step >= 5} done={status === "approved" || status === "rejected"} label="Auth" icon={<ShieldCheck size={16} />} />
            </div>

            <div className="flex-1 overflow-y-auto space-y-6">
                {step === 1 && (
                    <SelectionGroup title="Assign Product" items={products} onSelect={(p: any) => { setSelection({ ...selection, product: p, buyingPrice: Number(p.unitprice) }); setStep(2); }}
                        render={(p: any) => (
                            <div className="flex justify-between items-center w-full">
                                <div>
                                    <p className="text-white font-bold">{p.productname}</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase">Base Unit Price: ${p.unitprice}</p>
                                </div>
                                <div className="px-3 py-1 bg-white/5 rounded-lg border border-white/5 text-[9px] text-slate-400 font-black uppercase">{p.supplier?.companyname}</div>
                            </div>
                        )}
                    />
                )}

                {step === 2 && (
                    <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="p-10 bg-white/5 border border-white/10 rounded-[40px] space-y-8">
                        <div className="flex items-center gap-3">
                            <div className="w-1 h-3 bg-indigo-500 rounded-full" />
                            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Negotiate Market Prices</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-8">
                            <InputField label="Acquisition Price (Buy)" value={selection.buyingPrice} onChange={(v: any) => setSelection({ ...selection, buyingPrice: Number(v) })} />
                            <InputField label="Liquidated Price (Sell)" value={selection.sellingPrice} onChange={(v: any) => setSelection({ ...selection, sellingPrice: Number(v) })} />
                        </div>
                        <div className="p-6 bg-slate-950/80 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center">
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Projected Gross Profit</p>
                                <p className={cn("text-xl font-black", (selection.sellingPrice - selection.buyingPrice) >= 0 ? "text-emerald-400" : "text-rose-400")}>
                                    ${(selection.sellingPrice - selection.buyingPrice).toFixed(2)}
                                </p>
                            </div>
                        </div>
                        <button onClick={() => setStep(3)} className="w-full py-5 bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-400">Continue to Authorization</button>
                    </motion.div>
                )}

                {step === 3 && (
                    <SelectionGroup title="Assign Transaction Staff" items={employees} onSelect={(e: any) => { setSelection({ ...selection, employee: e }); setStep(4); }}
                        render={(e: any) => (
                            <div className="flex items-center gap-4 w-full">
                                <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400 text-[10px] font-black">{e.firstname[0]}{e.lastname[0]}</div>
                                <h4 className="font-bold text-white">{e.firstname} {e.lastname}</h4>
                            </div>
                        )}
                    />
                )}

                {step === 4 && (
                    <SelectionGroup title="Assign Logistic Entity" items={shippers} onSelect={(s: any) => { setSelection({ ...selection, shipper: s }); setStep(5); }}
                        render={(s: any) => (
                            <div className="w-full">
                                <p className="text-white font-bold">{s.companyname}</p>
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Logistics Ready</p>
                            </div>
                        )}
                    />
                )}

                {step === 5 && (
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-10 bg-slate-900 border border-white/10 rounded-[40px] space-y-8">
                        <div className="flex justify-between items-center bg-black/40 p-6 rounded-3xl border border-white/5">
                            <EntitySummary label="Product" value={selection.product.productname} />
                            <ArrowRight className="text-indigo-500" />
                            <EntitySummary label="Shipper" value={selection.shipper.companyname} />
                        </div>

                        {status === "idle" ? (
                            <div className="space-y-6">
                                <div className="text-center space-y-2">
                                    <h4 className="text-xl font-black text-white uppercase tracking-tighter">Shipper Authentication Required</h4>
                                    <p className="text-slate-500 text-xs">Does the logistics entity accept the transport risk?</p>
                                </div>
                                <InputField label="Internal Logistics Note" value={selection.shipperNote} onChange={(v: any) => setSelection({ ...selection, shipperNote: v })} />
                                <div className="grid grid-cols-2 gap-4">
                                    <button onClick={() => processFinalTransaction("Approved")} className="py-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-2xl font-black uppercase text-xs tracking-widest">Accept & Sync</button>
                                    <button onClick={() => processFinalTransaction("Rejected")} className="py-5 bg-rose-500 hover:bg-rose-400 text-white rounded-2xl font-black uppercase text-xs tracking-widest">Reject Connection</button>
                                </div>
                            </div>
                        ) : status === "processing" ? (
                            <div className="flex flex-col items-center py-20 gap-4">
                                <Loader2 className="animate-spin text-indigo-500" size={40} />
                                <span className="text-xs font-black tracking-widest text-slate-400 uppercase">Committing to PGAdmin...</span>
                            </div>
                        ) : status === "approved" ? (
                            <div className="text-center p-10 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 animate-pulse">
                                <ShieldCheck size={60} className="text-emerald-500 mx-auto mb-4" />
                                <h4 className="text-2xl font-black text-white uppercase tracking-tighter">Connection Transferred</h4>
                                <p className="text-emerald-500 font-bold text-xs uppercase tracking-widest mt-2">SQL Records Updated Successfully</p>
                            </div>
                        ) : status === "rejected" ? (
                            <div className="text-center p-10 bg-rose-500/10 rounded-3xl border border-rose-500/20">
                                <X size={60} className="text-rose-500 mx-auto mb-4" />
                                <h4 className="text-2xl font-black text-white uppercase tracking-tighter">Request Denied</h4>
                                <p className="text-rose-500 font-bold text-xs uppercase tracking-widest mt-2">Logistics Pipeline Terminated</p>
                            </div>
                        ) : (
                            <div className="text-center">
                                <AlertCircle size={60} className="text-rose-500 mx-auto mb-4" />
                                <h4 className="text-xl font-black text-white uppercase">Pipeline Fault</h4>
                                <button onClick={() => setStep(1)} className="mt-4 text-indigo-400 underline uppercase text-[10px] font-black">Reset Core</button>
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}

function WorkflowNode({ active, done, label, icon }: any) {
    return (
        <div className="flex flex-col items-center gap-4 relative">
            <div className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                done ? "bg-indigo-500 border-indigo-400 text-white scale-110 shadow-2xl shadow-indigo-500/50" :
                    active ? "bg-slate-900 border-indigo-500 text-indigo-400 scale-100" : "bg-slate-950 border-white/5 text-slate-800"
            )}>
                {done ? <CheckCircle2 size={24} /> : icon}
            </div>
            <span className={cn("text-[9px] font-black uppercase tracking-widest", active ? "text-white" : "text-slate-800")}>{label}</span>
        </div>
    );
}

function SelectionGroup({ title, items, onSelect, render }: any) {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-3">
                <div className="w-1 h-3 bg-indigo-500 rounded-full" />
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">{title}</h4>
            </div>
            <div className="grid grid-cols-1 gap-3">
                {items.slice(0, 10).map((item: any, i: number) => (
                    <motion.button
                        key={i}
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        onClick={() => onSelect(item)}
                        className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl text-left hover:bg-white/10 hover:border-indigo-500/30 transition-all"
                    >
                        {render(item)}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}

function EntitySummary({ label, value }: any) {
    return (
        <div className="text-center">
            <p className="text-[8px] text-slate-500 font-black uppercase tracking-widest mb-1">{label}</p>
            <p className="text-sm font-bold text-white max-w-[120px] truncate">{value}</p>
        </div>
    );
}

