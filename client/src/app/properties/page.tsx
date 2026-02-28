"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import PropertyCard from "@/components/property/PropertyCard";
import api from "@/lib/api";
import { Search, SlidersHorizontal, MapPin, X, ChevronDown, Filter, Compass } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function PropertiesPage() {
    const [properties, setProperties] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        district: "",
        property_type: "",
        listing_type: "",
        min_price: "",
        max_price: "",
    });

    const fetchProperties = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters as any).toString();
            const res = await api.get(`/properties?${query}`);
            setProperties(res.data.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProperties();
    }, [filters]);

    const districts = ["Gasabo", "Kicukiro", "Nyarugenge", "Musanze", "Rubavu", "Gicumbi", "Rwamagana"];
    const propertyTypes = ["house", "land", "apartment", "commercial"];
    const listingTypes = ["rent", "sale"];

    return (
        <div className="min-h-screen bg-transparent">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col gap-8">
                    {/* Header & Main Search */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Explore Properties</h1>
                            <p className="text-white/50 font-medium text-sm mt-1">Found {properties.length} matches for your search</p>
                        </div>

                        <div className="w-full md:w-auto flex items-center gap-3">
                            <div className="relative flex-1 md:w-80">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                                <input
                                    type="text"
                                    placeholder="Search Kigali, apartments..."
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-2xl py-3.5 pl-11 pr-4 focus:ring-2 focus:ring-primary/30 text-sm font-bold shadow-sm"
                                />
                            </div>
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className={`p-3.5 rounded-2xl border transition-all flex items-center gap-2 ${showFilters ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/50"
                                    }`}
                            >
                                <SlidersHorizontal size={20} />
                                <span className="hidden sm:inline text-sm font-bold">Filters</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Desktop Sidebar Filters */}
                        <aside className="hidden lg:block w-72 shrink-0 space-y-8 sticky top-24 h-fit">
                            <div className="info-card">
                                <div className="flex items-center gap-2 mb-6">
                                    <Filter size={18} className="text-primary" />
                                    <h3 className="font-black text-sm uppercase tracking-widest text-white">Refine Search</h3>
                                </div>

                                <div className="space-y-6">
                                    {/* District Filter */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-white/50 ml-1">District</label>
                                        <select
                                            value={filters.district}
                                            onChange={(e) => setFilters({ ...filters, district: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 text-white rounded-xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-primary/30 appearance-none"
                                        >
                                            <option value="">All Regions</option>
                                            {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>

                                    {/* Property Type Filter */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-white/50 ml-1">Property Type</label>
                                        <div className="flex flex-wrap gap-2">
                                            {propertyTypes.map(type => (
                                                <button
                                                    key={type}
                                                    onClick={() => setFilters({ ...filters, property_type: filters.property_type === type ? "" : type })}
                                                    className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all border ${filters.property_type === type ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30" : "bg-white/5 border-white/10 text-white/70 hover:border-primary/50"
                                                        }`}
                                                >
                                                    {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Listing Type Filter */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-white/50 ml-1">Listing Type</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {listingTypes.map(type => (
                                                <button
                                                    key={type}
                                                    onClick={() => setFilters({ ...filters, listing_type: filters.listing_type === type ? "" : type })}
                                                    className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all border ${filters.listing_type === type ? "bg-[#00ffcc]/20 text-[#00ffcc] border-[#00ffcc]/50 shadow-lg shadow-[#00ffcc]/10" : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                                                        }`}
                                                >
                                                    For {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Price range */}
                                    <div className="space-y-3">
                                        <label className="text-xs font-bold text-white/50 ml-1">Price Range (RWF)</label>
                                        <div className="flex items-center gap-2">
                                            <input
                                                type="number"
                                                placeholder="Min"
                                                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-primary/30"
                                                onChange={(e) => setFilters({ ...filters, min_price: e.target.value })}
                                            />
                                            <span className="text-muted-foreground">-</span>
                                            <input
                                                type="number"
                                                placeholder="Max"
                                                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl py-3 px-4 text-sm font-bold focus:ring-2 focus:ring-primary/30"
                                                onChange={(e) => setFilters({ ...filters, max_price: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    onClick={() => setFilters({ district: "", property_type: "", listing_type: "", min_price: "", max_price: "" })}
                                    className="w-full mt-8 text-xs font-black uppercase text-muted-foreground hover:text-destructive transition-colors flex items-center justify-center gap-2"
                                >
                                    <X size={14} /> Reset All
                                </button>
                            </div>

                            {/* Promo Card */}
                            <div className="bg-primary p-6 rounded-3xl overflow-hidden relative group">
                                <div className="relative z-10">
                                    <h4 className="text-primary-foreground font-black text-lg leading-tight mb-2">Need Help Finding a Place?</h4>
                                    <p className="text-primary-foreground/70 text-xs font-medium mb-6">Our experts can help you find the best deals in Kigali.</p>
                                    <button className="bg-white text-primary px-6 py-3.5 rounded-xl text-xs font-bold shadow-lg shadow-black/20 hover:scale-105 transition-all">Get Advice</button>
                                </div>
                                <div className="absolute -bottom-10 -right-10 text-white/10 group-hover:rotate-12 transition-transform duration-500">
                                    <Compass size={120} />
                                </div>
                            </div>
                        </aside>

                        {/* Mobile Filters Modal */}
                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ opacity: 0, y: "100%" }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: "100%" }}
                                    className="fixed inset-0 z-[100] lg:hidden bg-background p-6 overflow-y-auto"
                                >
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-2xl font-black tracking-tight">Filters</h2>
                                        <button onClick={() => setShowFilters(false)} className="bg-muted p-2 rounded-full">
                                            <X size={24} />
                                        </button>
                                    </div>
                                    {/* Re-use sidebar filters content here for mobile */}
                                    <div className="space-y-8 pb-10">
                                        <div className="space-y-4">
                                            <label className="text-sm font-black uppercase tracking-widest text-muted-foreground">District</label>
                                            <div className="grid grid-cols-2 gap-3">
                                                {districts.map(d => (
                                                    <button
                                                        key={d}
                                                        onClick={() => setFilters({ ...filters, district: d })}
                                                        className={`p-4 rounded-2xl text-sm font-bold border-2 transition-all ${filters.district === d ? "bg-primary border-primary text-white" : "bg-muted border-transparent"}`}
                                                    >
                                                        {d}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        {/* ... more mobile-optimized filters */}
                                        <button
                                            onClick={() => setShowFilters(false)}
                                            className="w-full bg-primary text-white py-5 rounded-2xl font-black text-sm uppercase tracking-widest mt-12 shadow-xl shadow-primary/20"
                                        >
                                            Show Results
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Main Content Grid */}
                        <div className="flex-1">
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {loading ? (
                                    [1, 2, 3, 4, 5, 6].map((i) => (
                                        <div key={i} className="bg-card rounded-[2rem] aspect-[4/5] animate-pulse border border-border" />
                                    ))
                                ) : properties.length > 0 ? (
                                    properties.map((prop) => (
                                        <PropertyCard key={prop.id} {...prop} />
                                    ))
                                ) : (
                                    <div className="col-span-full py-32 text-center bg-muted/20 rounded-[3rem] border-2 border-dashed border-border">
                                        <div className="bg-muted w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Search size={32} className="text-muted-foreground" />
                                        </div>
                                        <h2 className="text-xl font-black mb-2 tracking-tight">No properties found</h2>
                                        <p className="text-muted-foreground text-sm font-medium">Try adjusting your filters or search area</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
