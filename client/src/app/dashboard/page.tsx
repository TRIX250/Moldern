"use client";

import { useEffect, useState } from "react";
import { Landmark, TrendingUp, Users, Eye, PlusCircle, ArrowUpRight, Clock, ShieldCheck, Zap, MessageSquare } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
    const [user, setUser] = useState<any>(null);
    const [stats, setStats] = useState({
        totalListings: 12,
        totalViews: 840,
        activeMessages: 3,
        growth: "+14.5%",
    });

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);

    const agentStats = [
        { label: "My Listings", value: stats.totalListings, icon: Landmark, color: "bg-emerald-100/10 text-emerald-400" },
        { label: "Total Views", value: stats.totalViews, icon: Eye, color: "bg-orange-100/10 text-orange-400" },
        { label: "Messages", value: stats.activeMessages, icon: TrendingUp, color: "bg-emerald-100/10 text-emerald-400" },
        { label: "Weekly Growth", value: stats.growth, icon: Zap, color: "bg-emerald-100/10 text-emerald-500" },
    ];

    return (
        <div className="space-y-12 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground mb-2">Welcome Back, {user?.name || "User"}! 👋</h1>
                    <p className="text-muted-foreground font-medium text-sm">Here is what&apos;s happening with your real estate account today.</p>
                </div>
                {user?.role === "agent" && (
                    <Link
                        href="/dashboard/properties/new"
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all"
                    >
                        <PlusCircle size={20} />
                        Post New Listing
                    </Link>
                )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {agentStats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-card p-8 rounded-3xl border border-border shadow-sm group hover:shadow-xl hover:border-primary/50 transition-all cursor-default"
                    >
                        <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                            <stat.icon size={24} />
                        </div>
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">{stat.label}</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-black text-foreground">{stat.value}</h3>
                            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                <ArrowUpRight size={10} /> 8%
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-card p-8 rounded-[2.5rem] border border-border shadow-sm">
                        <h2 className="text-xl font-black mb-8 flex items-center gap-3">
                            <Clock size={20} className="text-primary" /> Recent Activity
                        </h2>
                        <div className="space-y-6">
                            {[
                                { title: "New inquiry for Modern Villa in Gasabo", time: "2 hours ago", type: "message" },
                                { title: "Listing approved: Land in Musanze", time: "5 hours ago", type: "approval" },
                                { title: "Property viewed 40 times: Apartment in Kicukiro", time: "1 day ago", type: "view" },
                            ].map((activity, idx) => (
                                <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors group">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${activity.type === 'message' ? 'bg-emerald-100/10 text-emerald-400' :
                                        activity.type === 'approval' ? 'bg-orange-100/10 text-orange-400' : 'bg-emerald-100/10 text-emerald-500'
                                        }`}>
                                        {activity.type === 'message' ? <MessageSquare size={18} /> :
                                            activity.type === 'approval' ? <ShieldCheck size={18} /> : <Eye size={18} />}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">{activity.title}</h4>
                                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{activity.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-8 py-4 rounded-2xl bg-muted text-foreground text-xs font-black uppercase tracking-widest hover:bg-muted/70 transition-all">
                            View Full Activity Log
                        </button>
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-primary p-8 rounded-[2.5rem] text-primary-foreground relative overflow-hidden group">
                        <h3 className="font-black text-xl mb-3 relative z-10 transition-transform group-hover:translate-x-1">Become a Verified Agent</h3>
                        <p className="text-sm opacity-80 mb-8 font-medium relative z-10">Get a verification badge and increase your visibility by 40%.</p>
                        <button className="bg-white text-primary px-6 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-black/20 hover:scale-105 transition-all relative z-10">Upgrade Now</button>
                        <ShieldCheck size={120} className="absolute -bottom-6 -right-6 text-white/10 group-hover:rotate-12 transition-transform duration-500" />
                    </div>

                    <div className="bg-card p-8 rounded-[2.5rem] border border-border">
                        <h4 className="font-black text-sm uppercase tracking-widest mb-6">Support Center</h4>
                        <div className="space-y-4">
                            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-muted/30 text-xs font-bold hover:bg-muted transition-all">
                                <span>Frequently Asked Questions</span>
                                <ArrowUpRight size={14} />
                            </button>
                            <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-muted/30 text-xs font-bold hover:bg-muted transition-all text-primary">
                                <span>Contact Live Support</span>
                                <ArrowUpRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
