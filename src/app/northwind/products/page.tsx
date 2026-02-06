'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Check, Loader2, Package, Tag, User } from 'lucide-react';

interface Category {
    categoryid: number;
    categoryname: string;
}

interface Supplier {
    supplierid: number;
    companyname: string;
}

interface Product {
    productid: number;
    productname: string;
    unitprice: number;
    unitsinstock: number;
    discontinued: string;
    categoryid?: number;
    supplierid?: number;
    category?: Category;
    supplier?: Supplier;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [formData, setFormData] = useState({
        productname: '',
        unitprice: 0,
        unitsinstock: 0,
        categoryid: '',
        supplierid: '',
        discontinued: '0'
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [pRes, cRes, sRes] = await Promise.all([
                fetch('/api/products'),
                fetch('/api/categories'),
                fetch('/api/suppliers')
            ]);
            const [pData, cData, sData] = await Promise.all([
                pRes.json(),
                cRes.json(),
                sRes.json()
            ]);
            setProducts(pData);
            setCategories(cData);
            setSuppliers(sData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (product: Product | null = null) => {
        if (product) {
            setEditingProduct(product);
            setFormData({
                productname: product.productname,
                unitprice: Number(product.unitprice),
                unitsinstock: product.unitsinstock || 0,
                categoryid: product.categoryid?.toString() || '',
                supplierid: product.supplierid?.toString() || '',
                discontinued: product.discontinued
            });
        } else {
            setEditingProduct(null);
            setFormData({
                productname: '',
                unitprice: 0,
                unitsinstock: 0,
                categoryid: categories[0]?.categoryid.toString() || '',
                supplierid: suppliers[0]?.supplierid.toString() || '',
                discontinued: '0'
            });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingProduct
            ? `/api/products/${editingProduct.productid}`
            : '/api/products';
        const method = editingProduct ? 'PUT' : 'POST';

        try {
            const response = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setIsModalOpen(false);
                fetchData();
            }
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
            if (response.ok) {
                fetchData();
            }
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-8">
            <header className="mb-12 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-sky-400">
                        Northwind Inventory
                    </h1>
                    <p className="text-slate-400 mt-2">Manage your warehouse products and sales strategy.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                    <Plus size={20} />
                    Add Product
                </button>
            </header>

            {loading ? (
                <div className="flex flex-col items-center justify-center h-64">
                    <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
                    <p className="text-slate-400">Syncing with Northwind Database...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <AnimatePresence>
                        {products.map((product) => (
                            <motion.div
                                key={product.productid}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="glass-panel p-6 rounded-2xl relative group overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 group-hover:bg-blue-400 transition-colors" />

                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-semibold group-hover:text-blue-400 transition-colors truncate pr-12">
                                        {product.productname}
                                    </h3>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleOpenModal(product)}
                                            className="p-2 text-slate-400 hover:text-blue-400 bg-white/5 rounded-lg transition-colors"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(product.productid)}
                                            className="p-2 text-slate-400 hover:text-red-400 bg-white/5 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-3 text-sm">
                                    <div className="flex items-center gap-2 text-slate-400">
                                        <Tag size={14} className="text-sky-400" />
                                        <span>{product.category?.categoryname || 'No Category'}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-400">
                                        <User size={14} className="text-blue-400" />
                                        <span className="truncate">{product.supplier?.companyname || 'No Supplier'}</span>
                                    </div>
                                    <div className="flex justify-between items-end mt-6 pt-4 border-t border-white/5">
                                        <div>
                                            <p className="text-slate-500 mb-1">Stock</p>
                                            <p className={`font-bold ${product.unitsinstock < 10 ? 'text-red-400' : 'text-emerald-400'}`}>
                                                {product.unitsinstock} units
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-slate-500 mb-1">Price</p>
                                            <p className="text-2xl font-bold text-white">
                                                ${Number(product.unitprice).toFixed(2)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
                            onClick={() => setIsModalOpen(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl shadow-2xl p-8 overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-sky-500" />

                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Package className="text-blue-500" />
                                    {editingProduct ? 'Edit Product' : 'New Product'}
                                </h2>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-2 hover:bg-white/5 rounded-full transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-2">Product Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.productname}
                                        onChange={(e) => setFormData({ ...formData, productname: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
                                        placeholder="e.g. Chai Mix"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Price ($)</label>
                                        <input
                                            required
                                            type="number"
                                            step="0.01"
                                            value={formData.unitprice}
                                            onChange={(e) => setFormData({ ...formData, unitprice: parseFloat(e.target.value) })}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Units in Stock</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.unitsinstock}
                                            onChange={(e) => setFormData({ ...formData, unitsinstock: parseInt(e.target.value) })}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Category</label>
                                        <select
                                            value={formData.categoryid}
                                            onChange={(e) => setFormData({ ...formData, categoryid: e.target.value })}
                                            className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white"
                                        >
                                            {categories.map(cat => (
                                                <option key={cat.categoryid} value={cat.categoryid}>
                                                    {cat.categoryname}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-2">Supplier</label>
                                        <select
                                            value={formData.supplierid}
                                            onChange={(e) => setFormData({ ...formData, supplierid: e.target.value })}
                                            className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all text-white"
                                        >
                                            {suppliers.map(sup => (
                                                <option key={sup.supplierid} value={sup.supplierid}>
                                                    {sup.companyname}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 pt-2">
                                    <input
                                        type="checkbox"
                                        id="discontinued"
                                        checked={formData.discontinued === '1'}
                                        onChange={(e) => setFormData({ ...formData, discontinued: e.target.checked ? '1' : '0' })}
                                        className="w-5 h-5 rounded border-white/10 bg-white/5 text-blue-500 focus:ring-blue-500/50"
                                    />
                                    <label htmlFor="discontinued" className="text-sm text-slate-400">Mark as Discontinued</label>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 px-6 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition-all text-slate-300"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-500 hover:to-sky-500 px-6 py-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-95 flex items-center justify-center gap-2"
                                    >
                                        <Check size={20} />
                                        {editingProduct ? 'Update Product' : 'Create Product'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <style jsx global>{`
                .glass-panel {
                    background: rgba(30, 41, 59, 0.5);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
                }
            `}</style>
        </div>
    );
}
