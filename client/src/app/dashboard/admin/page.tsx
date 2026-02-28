"use client";

import { motion } from "framer-motion";
import { Users, UserCheck, Home, Activity, ArrowUpRight, ArrowDownRight, UserX } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";

const stats = [
    { label: "Total Users", value: "1,245", trend: "+12%", up: true, icon: Users },
    { label: "Pending Agents", value: "48", trend: "+5%", up: true, icon: UserCheck },
    { label: "Active Listings", value: "892", trend: "+24%", up: true, icon: Home },
    { label: "Total Revenue", value: "Frw 4.2M", trend: "-2%", up: false, icon: Activity },
];

const resentActivity = [
    { id: 1, type: "agent_approval", msg: "Jean-Pierre Mugisha requested agent verification.", time: "10 mins ago", avatar: "https://i.pravatar.cc/100?img=33" },
    { id: 2, type: "new_property", msg: "New villa listed in Kibagabaga by Divine Umutoni.", time: "45 mins ago", avatar: "https://i.pravatar.cc/100?img=44" },
    { id: 3, type: "user_delete", msg: "User account 'testuser' violated TOS and was suspended.", time: "3 hours ago", avatar: "https://i.pravatar.cc/100?img=11" },
];

export default function AdminDashboardPage() {
    return (
        <div className="space-y-12 pb-20">
            <div>
                <h1 className="text-3xl font-black tracking-tight mb-2">Platform Overview</h1>
                <p className="text-muted-foreground font-medium text-sm italic">High-level statistics and recent activity for the InzuRwanda network.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-card border border-border p-6 rounded-[2rem] shadow-sm relative overflow-hidden group hover:border-primary/30 transition-all"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-colors">
                                <stat.icon size={24} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${stat.up ? "bg-emerald-500/10 text-emerald-500" : "bg-destructive/10 text-destructive"}`}>
                                {stat.trend}
                                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                            </div>
                        </div>
                        <div>
                            <h3 className="text-3xl font-black tracking-tight mb-1">{stat.value}</h3>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                        </div>

                        {/* Decorative Background Icon */}
                        <stat.icon size={120} className="absolute -bottom-8 -right-8 text-primary/5 group-hover:text-primary/10 transition-colors pointer-events-none transform -rotate-12" />
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Recent Activity List */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-black tracking-tight">Recent Activity</h2>
                    <div className="bg-card border border-border rounded-[2.5rem] p-8 shadow-sm space-y-6 flex flex-col">
                        {resentActivity.map((activity, idx) => (
                            <div key={activity.id} className={`flex gap-6 ${idx !== resentActivity.length - 1 ? "pb-6 border-b border-border/50" : ""}`}>
                                <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0 border-2 border-background shadow-md">
                                    <Image src={activity.avatar} alt="User" width={48} height={48} className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm font-bold leading-relaxed mb-2">{activity.msg}</p>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{activity.time}</span>
                                </div>
                                <div className="shrink-0 flex items-center justify-center">
                                    {activity.type === "agent_approval" && <UserCheck size={20} className="text-emerald-500" />}
                                    {activity.type === "new_property" && <Home size={20} className="text-primary" />}
                                    {activity.type === "user_delete" && <UserX size={20} className="text-destructive" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <h2 className="text-xl font-black tracking-tight">Quick Actions</h2>
                    <div className="grid grid-cols-1 gap-4">
                        <button className="w-full text-left bg-card border border-border p-6 rounded-3xl group hover:border-primary/50 transition-all shadow-sm">
                            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <UserCheck size={20} />
                            </div>
                            <h4 className="font-black text-sm mb-1">Review Agents (12)</h4>
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Pending Verification</p>
                        </button>

                        <button className="w-full text-left bg-card border border-border p-6 rounded-3xl group hover:border-primary/50 transition-all shadow-sm">
                            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Activity size={20} />
                            </div>
                            <h4 className="font-black text-sm mb-1">Generate Monthly Report</h4>
                            <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Download PDF</p>
                        </button>

                        <div className="bg-primary text-white p-8 rounded-3xl shadow-xl shadow-primary/20 relative overflow-hidden mt-4">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2" />
                            <h4 className="font-black tracking-tight mb-2">Need Support?</h4>
                            <p className="text-xs font-medium text-white/80 leading-relaxed mb-6">Contact the technical team for platform modifications.</p>
                            <button className="bg-white text-primary text-[10px] font-black uppercase tracking-widest px-6 py-3 rounded-xl hover:bg-white/90 transition-colors">Open Ticket</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
