"use client";

import { useEffect, useState } from "react";
import { Landmark, PlusCircle, Edit, Trash2, ExternalLink, Eye, MapPin } from "lucide-react";
import Link from "next/link";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function MyPropertiesPage() {
    const [properties, setProperties] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyProperties = async () => {
            try {
                // In a real app, this would be /properties/mine or similar
                const res = await api.get("/properties");
                // Filter locally for now or assume the user only sees theirs if the API is restricted
                setProperties(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchMyProperties();
    }, []);

    return (
        <div className="space-y-8 pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black tracking-tight mb-2">My Listings</h1>
                    <p className="text-muted-foreground font-medium text-sm">Manage and track your active property postings.</p>
                </div>
                <Link
                    href="/dashboard/properties/new"
                    className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                >
                    <PlusCircle size={20} />
                    Add New Property
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="h-64 bg-muted animate-pulse rounded-[2.5rem]" />
                    ))}
                </div>
            ) : properties.length === 0 ? (
                <div className="bg-card border border-dashed border-border p-20 rounded-[3rem] text-center">
                    <div className="w-20 h-20 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-6 text-muted-foreground">
                        <Landmark size={40} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No listings found</h3>
                    <p className="text-muted-foreground mb-8 text-sm">You haven&apos;t posted any properties yet.</p>
                    <Link href="/dashboard/properties/new" className="text-primary font-black uppercase tracking-widest text-xs hover:underline">
                        Create your first listing now
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <AnimatePresence>
                        {properties.map((prop, idx) => (
                            <motion.div
                                key={prop.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-card group rounded-[2.5rem] border border-border shadow-sm overflow-hidden flex flex-col sm:flex-row hover:shadow-2xl hover:border-primary/50 transition-all"
                            >
                                <div className="w-full sm:w-48 h-48 sm:h-auto relative shrink-0">
                                    <Image
                                        src={prop.images?.[0]?.image_url || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"}
                                        alt={prop.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-primary">
                                        {prop.listing_type}
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col justify-between flex-grow">
                                    <div>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">
                                            <MapPin size={12} className="text-primary" /> {prop.district}, Rwanda
                                        </div>
                                        <h3 className="text-lg font-black leading-tight mb-2 group-hover:text-primary transition-colors">{prop.title}</h3>
                                        <p className="text-2xl font-black text-foreground mb-6">
                                            {prop.price.toLocaleString()} <span className="text-xs text-muted-foreground uppercase">RWF</span>
                                        </p>
                                    </div>

                                    <div className="flex items-center gap-3 pt-6 border-t border-border">
                                        <Link
                                            href={`/properties/${prop.id}`}
                                            className="p-3 rounded-xl bg-muted text-muted-foreground hover:bg-primary hover:text-white transition-all shadow-sm"
                                            title="View Public Listing"
                                        >
                                            <ExternalLink size={18} />
                                        </Link>
                                        <button
                                            className="p-3 rounded-xl bg-muted text-muted-foreground hover:bg-sky-500 hover:text-white transition-all shadow-sm"
                                            title="Edit Property"
                                        >
                                            <Edit size={18} />
                                        </button>
                                        <button
                                            className="p-3 rounded-xl bg-muted text-muted-foreground hover:bg-destructive hover:text-white transition-all shadow-sm"
                                            title="Delete Property"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                        <div className="ml-auto flex items-center gap-2 text-[10px] font-black uppercase text-muted-foreground bg-muted/50 px-3 py-1.5 rounded-lg">
                                            <Eye size={12} /> {prop.view_count || 0}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
