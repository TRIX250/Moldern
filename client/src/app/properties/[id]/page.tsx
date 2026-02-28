"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import api from "@/lib/api";
import { MapPin, Calendar, Heart, Share2, Info, User, Phone, MessageSquare, Instagram, ShieldCheck, Maximize2, Repeat, Layout, CheckCircle } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function PropertyDetailsPage() {
    const { id } = useParams();
    const [property, setProperty] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const res = await api.get(`/properties/${id}`);
                setProperty(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (id) fetchProperty();
    }, [id]);

    if (loading) return <div className="min-h-screen bg-background flex items-center justify-center animate-pulse"><div className="w-20 h-20 bg-primary/20 rounded-full" /></div>;
    if (!property) return <div className="min-h-screen bg-background flex flex-col items-center justify-center"><h1 className="text-3xl font-black mb-4">Property Not Found</h1><a href="/properties" className="text-primary font-bold">Back to Search</a></div>;

    const features = ["24/7 Security", "Paved Road", "Water & Electricity", "Backyard Garden", "Modern Kitchen"];

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                    {/* Main Gallery & Info */}
                    <div className="lg:col-span-8">
                        <div className="space-y-8">
                            {/* Header */}
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
                                <div>
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg">
                                            {property.property_type} For {property.listing_type}
                                        </span>
                                        <span className="text-muted-foreground text-xs font-bold flex items-center gap-1">
                                            <Calendar size={14} /> Added {new Date(property.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight leading-tight mb-2">
                                        {property.title}
                                    </h1>
                                    <div className="text-lg font-bold text-muted-foreground flex items-center gap-2">
                                        <MapPin size={22} className="text-accent" />
                                        {property.district}, {property.location_text}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-4xl font-black text-primary tracking-tight">
                                        {property.price.toLocaleString()} <span className="text-sm font-bold uppercase tracking-widest">RWF</span>
                                    </div>
                                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mt-1">
                                        Verified Listing
                                    </div>
                                </div>
                            </div>

                            {/* Gallery */}
                            <div className="space-y-4">
                                <div className="relative aspect-[16/9] bg-muted rounded-[3rem] overflow-hidden shadow-2xl border border-border group">
                                    <Image
                                        src={property.images[activeImage]?.image_url || "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80"}
                                        alt={property.title}
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />

                                    <div className="absolute top-6 right-6 flex gap-3">
                                        <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-colors shadow-lg">
                                            <Heart size={20} />
                                        </button>
                                        <button className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-colors shadow-lg">
                                            <Share2 size={20} />
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 px-2">
                                    {property.images.map((img: any, idx: number) => (
                                        <button
                                            key={img.id}
                                            onClick={() => setActiveImage(idx)}
                                            className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all ${activeImage === idx ? "border-primary scale-105 shadow-xl" : "border-transparent opacity-70 hover:opacity-100"
                                                }`}
                                        >
                                            <Image src={img.image_url} alt={`${property.title} ${idx}`} fill className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Key Features Bar */}
                            <div className="bg-muted/30 p-8 rounded-[2.5rem] grid grid-cols-2 md:grid-cols-4 gap-8 border border-border">
                                <div className="text-center group">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform">
                                        <Maximize2 size={24} className="text-primary" />
                                    </div>
                                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Area</div>
                                    <div className="text-lg font-black text-foreground">120m²</div>
                                </div>
                                <div className="text-center group">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform">
                                        <Repeat size={24} className="text-primary" />
                                    </div>
                                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Status</div>
                                    <div className="text-lg font-black text-foreground">Active</div>
                                </div>
                                <div className="text-center group">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform">
                                        <Layout size={24} className="text-primary" />
                                    </div>
                                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Beds</div>
                                    <div className="text-lg font-black text-foreground">3 Units</div>
                                </div>
                                <div className="text-center group">
                                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md group-hover:scale-110 transition-transform">
                                        <ShieldCheck size={24} className="text-primary" />
                                    </div>
                                    <div className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">Type</div>
                                    <div className="text-lg font-black text-foreground capitalize">{property.property_type}</div>
                                </div>
                            </div>

                            {/* Description & Features */}
                            <div className="space-y-12 py-10">
                                <div className="bg-card">
                                    <h3 className="text-2xl font-black mb-6 tracking-tight flex items-center gap-3">
                                        <Info size={24} className="text-primary" /> Description
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed font-medium whitespace-pre-wrap text-lg">
                                        {property.description}
                                    </p>
                                </div>

                                <div className="bg-card">
                                    <h3 className="text-2xl font-black mb-8 tracking-tight">Property Features</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center gap-3 text-muted-foreground font-bold">
                                                <CheckCircle size={20} className="text-primary shrink-0" />
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-muted p-4 rounded-[2.5rem] h-80 flex items-center justify-center border-2 border-dashed border-border overflow-hidden">
                                    <div className="text-center">
                                        <MapPin size={48} className="text-muted-foreground/30 mx-auto mb-4" />
                                        <p className="text-muted-foreground text-sm font-black uppercase tracking-widest italic">OSM Map Integration Area</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Contact Info */}
                    <div className="lg:col-span-4 space-y-8 sticky top-24 h-fit">
                        {/* Agent Highlight */}
                        <div className="bg-card p-8 rounded-[2.5rem] border border-border shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

                            <div className="flex items-center gap-6 mb-8 relative">
                                <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center shadow-inner relative overflow-hidden group">
                                    <User size={40} className="text-primary" />
                                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div>
                                    <h4 className="font-black text-xl mb-1 truncate">Official Agent</h4>
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-2 py-0.5 rounded-md">
                                        <ShieldCheck size={14} /> Verified Agent
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <button className="w-full bg-primary text-primary-foreground py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 mb-4">
                                    <Phone size={20} />
                                    <span>Call Now</span>
                                </button>

                                <div className="grid grid-cols-2 gap-4">
                                    <button className="bg-[#25D366] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                                        <MessageSquare size={16} /> WhatsApp
                                    </button>
                                    <button className="bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                                        <Instagram size={16} /> Instagram
                                    </button>
                                </div>

                                <div className="relative mt-8 group">
                                    <div className="absolute inset-0 bg-muted rounded-2xl p-4 flex flex-col justify-center gap-2 group-focus-within:bg-white border border-transparent group-focus-within:border-primary transition-all">
                                        <textarea
                                            placeholder="Inquire about this property..."
                                            className="w-full bg-transparent border-none focus:ring-0 text-sm font-medium resize-none min-h-[100px]"
                                        />
                                        <button className="bg-primary/10 text-primary py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                                            Send Message
                                        </button>
                                    </div>
                                    <div className="h-[180px]" /> {/* Spacer for the textarea absolute container */}
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-border/50 text-center">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">You are protected by</p>
                                <div className="flex justify-center items-center gap-2 text-primary font-black italic text-lg">
                                    Inzu<span className="text-secondary italic">Safe</span>
                                </div>
                            </div>
                        </div>

                        {/* Safety Tips */}
                        <div className="bg-muted/50 p-8 rounded-[2.5rem] border border-border">
                            <h4 className="font-black text-sm uppercase tracking-widest mb-4 flex items-center gap-2">
                                <ShieldCheck size={18} className="text-secondary" /> Safety Tips
                            </h4>
                            <ul className="space-y-3">
                                {[
                                    "Never pay without seeing the property",
                                    "Meet agents in public places",
                                    "Report any suspicious activity",
                                    "Verify legal documents with experts"
                                ].map((tip, i) => (
                                    <li key={i} className="text-xs font-medium text-muted-foreground flex gap-3">
                                        <span className="text-primary font-black">•</span> {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}
