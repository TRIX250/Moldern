"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 5000);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <main className="pt-16">
                {/* Hero / Header */}
                <section className="bg-card border-b border-border py-20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                        <span className="inline-block bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-6">
                            Let&apos;s connect
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
                            We&apos;re here to help you <br />
                            find your <span className="text-primary italic">dream property.</span>
                        </h1>
                        <p className="text-muted-foreground font-medium max-w-2xl mx-auto text-lg">
                            Whether you&apos;re looking to buy, sell, or rent, our team of local experts in Kigali is ready to assist you every step of the way.
                        </p>
                    </div>
                </section>

                <section className="py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                            {/* Contact Info & Map */}
                            <div className="space-y-12">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                    <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/30 transition-colors">
                                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                                            <MapPin size={24} />
                                        </div>
                                        <h3 className="font-black text-xl mb-3">Visit Us</h3>
                                        <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                                            InzuRwanda Headquarters<br />
                                            KG 7 Ave, Kigali Heights<br />
                                            Kigali, Rwanda
                                        </p>
                                    </div>

                                    <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/30 transition-colors">
                                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                                            <Phone size={24} />
                                        </div>
                                        <h3 className="font-black text-xl mb-3">Call Us</h3>
                                        <p className="text-sm font-medium text-muted-foreground leading-relaxed mb-4">
                                            Mon-Fri from 8am to 5pm.
                                        </p>
                                        <p className="font-black text-primary">
                                            +250 788 123 456
                                        </p>
                                    </div>

                                    <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/30 transition-colors">
                                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                                            <Mail size={24} />
                                        </div>
                                        <h3 className="font-black text-xl mb-3">Email Us</h3>
                                        <p className="text-sm font-medium text-muted-foreground leading-relaxed mb-4">
                                            We&apos;ll respond within 24 hours.
                                        </p>
                                        <p className="font-black text-primary">
                                            hello@inzurwanda.com
                                        </p>
                                    </div>

                                    <div className="bg-card border border-border p-8 rounded-3xl hover:border-primary/30 transition-colors">
                                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                                            <MessageSquare size={24} />
                                        </div>
                                        <h3 className="font-black text-xl mb-3">Live Chat</h3>
                                        <p className="text-sm font-medium text-muted-foreground leading-relaxed mb-4">
                                            Available on WhatsApp.
                                        </p>
                                        <p className="font-black text-primary">
                                            Chat with Support
                                        </p>
                                    </div>
                                </div>

                                {/* Minimal Map Placeholder */}
                                <div className="aspect-video bg-muted rounded-3xl border border-border overflow-hidden relative group">
                                    <div className="absolute inset-0 bg-[url('https://maps.wikimedia.org/osm-intl/14/9712/8254.png')] bg-cover bg-center mix-blend-luminosity opacity-40 group-hover:opacity-60 transition-opacity duration-500" />
                                    <div className="absolute inset-0 bg-background/20" />
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <div className="relative">
                                            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-xl animate-bounce">
                                                <MapPin size={24} />
                                            </div>
                                            <div className="w-4 h-2 bg-black/20 rounded-full mx-auto mt-2 blur-[2px]" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-card border border-border p-10 md:p-12 rounded-[3rem] shadow-xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px]" />

                                <h2 className="text-3xl font-black tracking-tight mb-2">Send us a message</h2>
                                <p className="text-muted-foreground font-medium text-sm mb-10">Fill out the form below and our team will get back to you shortly.</p>

                                {submitted ? (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-8 text-center"
                                    >
                                        <div className="w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
                                            <Send size={28} className="translate-x-0.5 -translate-y-0.5" />
                                        </div>
                                        <h3 className="text-xl font-black text-emerald-500 mb-2">Message Sent!</h3>
                                        <p className="text-sm font-medium text-muted-foreground">Thank you for reaching out. We will verify your inquiry and coordinate with our agents.</p>
                                    </motion.div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">First Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 font-bold text-sm transition-all"
                                                    placeholder="Jean"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Last Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 font-bold text-sm transition-all"
                                                    placeholder="Bosco"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 font-bold text-sm transition-all"
                                                placeholder="jean.bosco@example.com"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Subject</label>
                                            <select
                                                className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 font-bold text-sm transition-all appearance-none cursor-pointer"
                                            >
                                                <option>General Inquiry</option>
                                                <option>Schedule a Property Viewing</option>
                                                <option>List My Property</option>
                                                <option>Report an Issue</option>
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Message</label>
                                            <textarea
                                                required
                                                rows={5}
                                                className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/30 rounded-2xl py-4 px-6 font-bold text-sm transition-all resize-none"
                                                placeholder="How can we help you today?"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="w-full bg-primary text-white font-black text-sm uppercase tracking-widest py-5 rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center gap-3"
                                        >
                                            {isSubmitting ? (
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            ) : (
                                                <>Send Message <Send size={18} className="translate-x-1" /></>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </motion.div>
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
