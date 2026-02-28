"use client";

import { useState } from "react";
import { Search, Filter, Trash2, Home, ExternalLink, ShieldAlert, Star } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const mockProperties = [
    { id: 1, title: "Modern 5-Bedroom Villa", location: "Kibagabaga", price: "350M", agent: "Divine Umutoni", status: "active", featured: false, image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=400&q=80" },
    { id: 2, title: "Executive Penthouse", location: "Nyarutarama", price: "280M", agent: "Kagame Devs", status: "active", featured: true, image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecde9d7?auto=format&fit=crop&w=400&q=80" },
    { id: 3, title: "Cozy 2-Bed Apartment", location: "Kimironko", price: "45M", agent: "Jean-Pierre", status: "flagged", featured: false, image: "https://images.unsplash.com/photo-1589410118598-a831e6c3848b?auto=format&fit=crop&w=400&q=80" },
    { id: 4, title: "Commercial Plot", location: "Kicukiro", price: "120M", agent: "System", status: "sold", featured: false, image: "https://images.unsplash.com/photo-1580587767303-9bbef3a12122?auto=format&fit=crop&w=400&q=80" },
];

export default function AdminPropertiesPage() {
    const [properties, setProperties] = useState(mockProperties);
    const [filter, setFilter] = useState("all");

    const filteredProps = properties.filter(p => filter === "all" || p.status === filter);

    const toggleFeatured = (id: number) => {
        setProperties(properties.map(p => p.id === id ? { ...p, featured: !p.featured } : p));
    };

    const deleteProperty = (id: number) => {
        setProperties(properties.filter(p => p.id !== id));
    };

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight mb-2">Manage Listings</h1>
                    <p className="text-muted-foreground font-medium text-sm italic">Oversight over all properties on the network.</p>
                </div>

                <div className="flex gap-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search size={16} className="text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by title, location..."
                            className="bg-muted/50 border-none rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all w-64"
                        />
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Filter size={16} className="text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-muted/50 border-none rounded-2xl py-3 pl-12 pr-10 text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="all">All Listings</option>
                            <option value="active">Active</option>
                            <option value="sold">Sold</option>
                            <option value="flagged">Flagged</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-[2.5rem] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30 border-b border-border">
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Property</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Listing Agent</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Price</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filteredProps.map((prop) => (
                                    <motion.tr
                                        key={prop.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="border-b border-border hover:bg-muted/20 transition-colors"
                                    >
                                        <td className="p-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-12 rounded-xl bg-muted overflow-hidden shrink-0 border border-border/50 shadow-sm relative">
                                                    <Image src={prop.image} alt={prop.title} fill className="object-cover" />
                                                </div>
                                                <div className="min-w-0 pr-4">
                                                    <p className="font-black text-sm tracking-tight mb-1 truncate flex items-center gap-2">
                                                        {prop.title}
                                                        {prop.featured && <Star size={14} className="fill-emerald-500 text-emerald-500" />}
                                                    </p>
                                                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest flex items-center gap-1">
                                                        <Home size={10} /> {prop.location}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6 text-sm font-bold text-muted-foreground">
                                            {prop.agent}
                                        </td>
                                        <td className="p-6">
                                            <p className="text-sm font-black text-foreground">
                                                {prop.price} <span className="text-[10px] font-bold text-muted-foreground tracking-widest uppercase">RWF</span>
                                            </p>
                                        </td>
                                        <td className="p-6">
                                            <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${prop.status === "active" ? "bg-emerald-500/10 text-emerald-500" :
                                                    prop.status === "flagged" ? "bg-destructive/10 text-destructive" :
                                                        "bg-muted text-muted-foreground"
                                                }`}>
                                                {prop.status === "flagged" && <ShieldAlert size={12} />}
                                                {prop.status}
                                            </span>
                                        </td>
                                        <td className="p-6 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => toggleFeatured(prop.id)}
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${prop.featured
                                                            ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                                                            : "bg-muted text-muted-foreground hover:bg-emerald-500 hover:text-white"
                                                        }`}
                                                    title={prop.featured ? "Unfeature" : "Feature"}
                                                >
                                                    <Star size={18} className={prop.featured ? "fill-white" : ""} />
                                                </button>
                                                <button
                                                    className="w-10 h-10 bg-muted text-muted-foreground hover:bg-primary hover:text-white rounded-xl flex items-center justify-center transition-colors"
                                                    title="View Public Link"
                                                >
                                                    <ExternalLink size={18} />
                                                </button>
                                                <button
                                                    onClick={() => deleteProperty(prop.id)}
                                                    className="w-10 h-10 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white rounded-xl flex items-center justify-center transition-colors"
                                                    title="Delete Listing"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                            {filteredProps.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-16 text-center text-muted-foreground font-medium text-sm">
                                        No properties matched your criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
