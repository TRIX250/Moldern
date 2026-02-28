"use client";

import { useState, useEffect } from "react";
import { Heart, MapPin, Bed, Bath, Maximize2, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const mockFavorites = [
    {
        id: "1",
        title: "Modern 5-Bedroom Villa",
        location: "Kibagabaga, Kigali",
        price: 350000000,
        beds: 5,
        baths: 4,
        area: 450,
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
        tag: "Premium"
    },
    {
        id: "2",
        title: "Executive Penthouse",
        location: "Nyarutarama, Kigali",
        price: 280000000,
        beds: 3,
        baths: 3,
        area: 280,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
        tag: "Luxury"
    }
];

export default function FavoritesPage() {
    const [favorites, setFavorites] = useState(mockFavorites);

    const removeFavorite = (id: string) => {
        setFavorites(favorites.filter(f => f.id !== id));
    };

    return (
        <div className="space-y-8 pb-20">
            <div>
                <h1 className="text-3xl font-black tracking-tight mb-2">My Favorites</h1>
                <p className="text-muted-foreground font-medium text-sm italic">Keep track of the properties you love.</p>
            </div>

            {favorites.length === 0 ? (
                <div className="bg-card border border-dashed border-border p-20 rounded-[3rem] text-center">
                    <div className="w-20 h-20 bg-muted/50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-muted-foreground">
                        <Heart size={40} className="stroke-[1.5]" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">No saved properties</h3>
                    <p className="text-muted-foreground mb-8 text-sm">You haven&apos;t hearted any properties yet.</p>
                    <Link href="/properties" className="text-primary font-black uppercase tracking-widest text-xs hover:underline flex items-center justify-center gap-2">
                        Start exploring now <ArrowRight size={14} />
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                    <AnimatePresence>
                        {favorites.map((prop, idx) => (
                            <motion.div
                                key={prop.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-card group rounded-[2.5rem] border border-border shadow-sm overflow-hidden flex flex-col hover:shadow-2xl hover:border-primary/50 transition-all"
                            >
                                <div className="relative aspect-video overflow-hidden">
                                    <Image
                                        src={prop.image}
                                        alt={prop.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute top-6 left-6 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-primary shadow-lg">
                                        {prop.tag}
                                    </div>
                                    <button
                                        onClick={() => removeFavorite(prop.id)}
                                        className="absolute top-6 right-6 p-3 rounded-2xl bg-white/90 backdrop-blur text-destructive shadow-lg hover:bg-destructive hover:text-white transition-all transform hover:rotate-12"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <div className="p-8">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">
                                        <MapPin size={12} className="text-primary" /> {prop.location}
                                    </div>
                                    <h3 className="text-2xl font-black leading-tight mb-2 group-hover:text-primary transition-colors">{prop.title}</h3>
                                    <p className="text-3xl font-black text-foreground mb-8">
                                        {prop.price.toLocaleString()} <span className="text-xs text-muted-foreground uppercase">RWF</span>
                                    </p>

                                    <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-center gap-2 text-primary">
                                                <Bed size={16} />
                                                <span className="font-black text-sm">{prop.beds}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Beds</span>
                                        </div>
                                        <div className="flex flex-col gap-1 border-x border-border px-4">
                                            <div className="flex items-center gap-2 text-primary">
                                                <Bath size={16} />
                                                <span className="font-black text-sm">{prop.baths}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Baths</span>
                                        </div>
                                        <div className="flex flex-col gap-1 items-end">
                                            <div className="flex items-center gap-2 text-primary">
                                                <Maximize2 size={16} />
                                                <span className="font-black text-sm">{prop.area}</span>
                                            </div>
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest text-right">Sq.m</span>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/properties/${prop.id}`}
                                        className="mt-10 w-full flex items-center justify-center gap-2 bg-muted hover:bg-primary hover:text-white text-muted-foreground p-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-sm"
                                    >
                                        View Property Details <ArrowRight size={14} />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
