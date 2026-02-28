"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Heart, PlusCircle, Maximize2, Repeat } from "lucide-react";
import { motion } from "framer-motion";

interface PropertyCardProps {
    id: string;
    title: string;
    price: number;
    district: string;
    location_text: string;
    property_type: string;
    listing_type: string;
    is_featured: boolean;
    is_urgent: boolean;
    images: Array<{ image_url: string }>;
    view_count: number;
}

export default function PropertyCard({
    id,
    title,
    price,
    district,
    location_text,
    property_type,
    listing_type,
    is_featured,
    is_urgent,
    images,
    view_count,
}: PropertyCardProps) {
    const mainImage = images.length > 0 ? images[0].image_url : "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="bg-[#0d0f14] border border-white/[0.07] rounded-[1.25rem] overflow-hidden group hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300"
        >
            <Link href={`/properties/${id}`}>
                <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                        src={mainImage}
                        alt={title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {is_featured && (
                            <span className="bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md">
                                Featured
                            </span>
                        )}
                        {is_urgent && (
                            <span className="bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md">
                                Urgent
                            </span>
                        )}
                    </div>

                    <div className="absolute top-4 right-4">
                        <button
                            onClick={(e) => {
                                e.preventDefault();
                                // Toggle favorite logic
                            }}
                            className="p-2.5 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full transition-colors text-white"
                        >
                            <Heart size={18} />
                        </button>
                    </div>

                    <div className="absolute bottom-4 left-4 text-white">
                        <div className="text-xl font-bold tracking-tight">
                            {price.toLocaleString()} <span className="text-xs font-normal opacity-90">RWF</span>
                        </div>
                        <div className="text-xs font-medium opacity-90 flex items-center gap-1 mt-0.5">
                            <MapPin size={12} className="text-accent" />
                            {district}, {location_text.split(',')[0]}
                        </div>
                    </div>

                    <div className="absolute bottom-4 right-4 bg-primary/90 text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg backdrop-blur-md shadow-lg">
                        {listing_type === 'rent' ? 'For Rent' : 'For Sale'}
                    </div>
                </div>
            </Link>

            <div className="p-5">
                <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                        {property_type}
                    </span>
                    <span className="text-[10px] font-medium text-muted-foreground">
                        {view_count} views
                    </span>
                </div>
                <Link href={`/properties/${id}`}>
                    <h3 className="font-bold text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
                        {title}
                    </h3>
                </Link>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.06]">
                    <div className="flex gap-4">
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Maximize2 size={16} />
                            <span className="text-xs">3 Beds</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                            <Repeat size={16} />
                            <span className="text-xs">2 Baths</span>
                        </div>
                    </div>
                    <Link
                        href={`/properties/${id}`}
                        className="text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all"
                    >
                        Details <PlusCircle size={14} />
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}
