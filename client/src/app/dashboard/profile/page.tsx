"use client";

import { useState, useEffect } from "react";
import { User, Mail, Shield, Camera, Save, Bell, Lock, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
    const [user, setUser] = useState<any>(null);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);

    return (
        <div className="space-y-12 pb-20">
            <div>
                <h1 className="text-3xl font-black tracking-tight mb-2">Account Settings</h1>
                <p className="text-muted-foreground font-medium text-sm italic">Manage your personal information and preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Profile Overview Card */}
                <div className="lg:col-span-1">
                    <div className="bg-card border border-border rounded-[3rem] p-10 text-center shadow-lg sticky top-8">
                        <div className="relative inline-block mb-6 group">
                            <div className="w-32 h-32 rounded-[2.5rem] bg-muted flex items-center justify-center overflow-hidden border-4 border-background shadow-2xl transition-transform group-hover:scale-105">
                                <User size={60} className="text-primary opacity-50" />
                            </div>
                            <button className="absolute -bottom-2 -right-2 p-3 bg-primary text-white rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all">
                                <Camera size={18} />
                            </button>
                        </div>
                        <h2 className="text-2xl font-black tracking-tight mb-1">{user?.name || "User Name"}</h2>
                        <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-6">{user?.role || "Member"}</p>

                        <div className="space-y-3 pt-6 border-t border-border">
                            <div className="flex items-center justify-between text-xs font-bold px-4 py-3 bg-muted/50 rounded-2xl">
                                <span className="text-muted-foreground">Status</span>
                                <span className="text-emerald-400 flex items-center gap-1.5 underline decoration-emerald-400/30 decoration-2 underline-offset-4 font-black">
                                    <Shield size={12} /> Active
                                </span>
                            </div>
                            <div className="flex items-center justify-between text-xs font-bold px-4 py-3 bg-muted/50 rounded-2xl">
                                <span className="text-muted-foreground">Joined</span>
                                <span className="font-black italic shrink-1 truncate">Feb 2024</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Settings Form */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Basic Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-card border border-border rounded-[3rem] p-10 shadow-sm"
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <div className="w-12 h-12 bg-emerald-100/10 text-emerald-400 rounded-2xl flex items-center justify-center">
                                <User size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black">Personal Information</h3>
                                <p className="text-sm font-medium text-muted-foreground italic">Your formal details used across the platform.</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue={user?.name}
                                    placeholder="Enter your full name"
                                    className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 font-bold text-sm focus:ring-0 transition-all"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Email Address</label>
                                <div className="relative">
                                    <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="email"
                                        defaultValue={user?.email}
                                        placeholder="yourname@example.com"
                                        className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/20 rounded-2xl py-4 pl-14 px-6 font-bold text-sm focus:ring-0 transition-all opacity-70"
                                        disabled
                                    />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Phone Number</label>
                                <input
                                    type="tel"
                                    placeholder="+250 78x xxx xxx"
                                    className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 font-bold text-sm focus:ring-0 transition-all"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">Location</label>
                                <div className="relative">
                                    <Globe size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Kigali, Rwanda"
                                        className="w-full bg-muted/30 border-2 border-transparent focus:border-primary/20 rounded-2xl py-4 pl-14 px-6 font-bold text-sm focus:ring-0 transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Preferences & Security */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                                    <Bell size={20} />
                                </div>
                                <h4 className="font-black text-lg italic">Notifications</h4>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { label: "New Message Alerts", enabled: true },
                                    { label: "Price Drop Notifications", enabled: true },
                                    { label: "Weekly Real Estate Tips", enabled: false }
                                ].map((choice, i) => (
                                    <label key={i} className="flex items-center justify-between cursor-pointer group">
                                        <span className="text-sm font-bold text-muted-foreground group-hover:text-foreground transition-colors">{choice.label}</span>
                                        <div className={`w-12 h-6 rounded-full p-1 transition-colors ${choice.enabled ? "bg-primary" : "bg-muted"}`}>
                                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${choice.enabled ? "translate-x-6" : "translate-x-0"}`} />
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-10 h-10 bg-orange-100/10 text-orange-400 rounded-xl flex items-center justify-center">
                                    <Lock size={20} />
                                </div>
                                <h4 className="font-black text-lg italic">Privacy</h4>
                            </div>
                            <div className="space-y-6">
                                <p className="text-xs text-muted-foreground font-medium italic underline decoration-muted-foreground/30 underline-offset-4">Your data is stored securely and never shared with 3rd parties without consent.</p>
                                <button className="w-full py-3 bg-muted text-foreground rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all">Change Password</button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-4 pt-4">
                        <button className="px-8 py-4 rounded-2xl bg-muted text-muted-foreground font-black text-sm uppercase tracking-widest hover:bg-muted/70 transition-all">Cancel</button>
                        <button
                            disabled={isSaving}
                            className="px-10 py-4 rounded-2xl bg-primary text-white font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/30 flex items-center gap-3 hover:scale-105 active:scale-95 transition-all"
                        >
                            <Save size={18} />
                            {isSaving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
