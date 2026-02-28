"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Landmark, Users, Briefcase, Award, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stats = [
    { label: "Properties Listed", value: "2,500+", icon: Landmark },
    { label: "Happy Clients", value: "10k+", icon: Users },
    { label: "Real Estate Agents", value: "150+", icon: Briefcase },
    { label: "Years Experience", value: "12+", icon: Award },
];

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-20">
                {/* Hero Section */}
                <section className="relative h-[60vh] flex items-center overflow-hidden bg-black">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="https://images.unsplash.com/photo-1549488344-1f9b012fe1f8?q=80&w=2048&auto=format&fit=crop"
                            alt="Kigali Horizon"
                            fill
                            className="object-cover opacity-60 scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
                    </div>

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="max-w-3xl"
                        >
                            <span className="inline-block bg-primary text-primary-foreground text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8">
                                Built for Rwanda • Since 2012
                            </span>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight">
                                Changing the way <br />
                                you find your <span className="text-primary italic">Inzu.</span>
                            </h1>
                            <p className="text-lg text-white/70 font-medium max-w-xl leading-relaxed">
                                InzuRwanda is the leading real estate ecosystem in East Africa. We bridge the gap between dreamers and developers, making property hunting as beautiful as the Land of a Thousand Hills.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-24 bg-card border-b border-border">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="text-center group"
                                >
                                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                        <stat.icon size={32} />
                                    </div>
                                    <h3 className="text-4xl font-black mb-2 tracking-tight">{stat.value}</h3>
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground italic">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Story Section */}
                <section className="py-32">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div className="relative">
                                <div className="aspect-[4/5] rounded-[4rem] overflow-hidden shadow-2xl relative z-10">
                                    <Image
                                        src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1200&auto=format&fit=crop"
                                        alt="Modern Architecture"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/5 rounded-[4rem] -z-1" />
                                <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary rounded-full blur-[100px] opacity-20" />

                                <div className="absolute -bottom-4 -left-4 bg-white p-8 rounded-[2.5rem] shadow-2xl z-20 max-w-xs border border-border">
                                    <p className="text-sm font-bold italic leading-relaxed text-foreground">
                                        "Our mission is to ensure every Rwandan has access to transparent, digital, and premium real estate listings."
                                    </p>
                                    <div className="mt-4 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-primary/20" />
                                        <div>
                                            <p className="text-xs font-black">Fabrice Nshuti</p>
                                            <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">Founder & CEO</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-10">
                                <div>
                                    <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-6">Our Journey</h2>
                                    <h3 className="text-5xl font-black tracking-tighter leading-none mb-10">
                                        A Tradition of <br />
                                        <span className="text-primary italic">Trust</span> and Local <br />
                                        Excellence.
                                    </h3>
                                    <div className="space-y-6 text-muted-foreground font-medium leading-relaxed">
                                        <p>
                                            Founded in the heart of Kigali in 2012, InzuRwanda started as a small digital bulletin board for house rentals in Kimironko. Over the decade, we've transformed into a full-scale property tech ecosystem.
                                        </p>
                                        <p>
                                            We believe that real estate isn't just about buildings; it's about the people who live in them. That's why we emphasize verified listings, transparent pricing, and professional agent matching.
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="p-6 bg-card border border-border rounded-3xl hover:border-primary/50 transition-colors group">
                                        <h4 className="font-black text-lg mb-4 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">✔</div>
                                            Verified Lists
                                        </h4>
                                        <p className="text-xs text-muted-foreground font-medium leading-relaxed">Every property on our platform undergoes a strict verification process to prevent fraud.</p>
                                    </div>
                                    <div className="p-6 bg-card border border-border rounded-3xl hover:border-primary/50 transition-colors group">
                                        <h4 className="font-black text-lg mb-4 flex items-center gap-3">
                                            <div className="w-8 h-8 bg-primary/10 text-primary rounded-lg flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">✔</div>
                                            Local Experts
                                        </h4>
                                        <p className="text-xs text-muted-foreground font-medium leading-relaxed">We work only with licensed Rwandan agents who know Kigali's neighborhoods inside out.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Call to Action */}
                <section className="py-24 bg-primary relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-10 tracking-tighter">
                            Ready to find your <br />
                            next masterpiece?
                        </h2>
                        <Link
                            href="/properties"
                            className="inline-flex items-center gap-4 bg-white text-primary px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 active:scale-95 transition-all shadow-2xl"
                        >
                            Explore Properties <ArrowRight size={20} />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
