"use client";

import { useState } from "react";
import { CheckCircle, XCircle, Search, Filter, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const mockAgents = [
    { id: 1, name: "Jean-Pierre Mugisha", status: "pending", joined: "Today, 10:30 AM", listings: 0, reviews: 0, contact: "+250 788 123 456" },
    { id: 2, name: "Divine Umutoni", status: "approved", joined: "Feb 24, 2024", listings: 12, reviews: 45, contact: "+250 789 987 654" },
    { id: 3, name: "Kagame Developments", status: "approved", joined: "Jan 12, 2024", listings: 34, reviews: 112, contact: "+250 783 222 111" },
    { id: 4, name: "Alice Iribagiza", status: "rejected", joined: "Feb 28, 2024", listings: 0, reviews: 0, contact: "+250 781 555 333" },
];

export default function AdminAgentsPage() {
    const [agents, setAgents] = useState(mockAgents);
    const [filter, setFilter] = useState("all");

    const filteredAgents = agents.filter(a => filter === "all" || a.status === filter);

    const handleAction = (id: number, newStatus: string) => {
        setAgents(agents.map(a => a.id === id ? { ...a, status: newStatus } : a));
    };

    return (
        <div className="space-y-12 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight mb-2">Agent Approvals</h1>
                    <p className="text-muted-foreground font-medium text-sm italic">Manage real estate agents operating on InzuRwanda.</p>
                </div>

                <div className="flex gap-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Search size={16} className="text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search agents..."
                            className="bg-muted/50 border-none rounded-2xl py-3 pl-12 pr-4 text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all w-64"
                        />
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Filter size={16} className="text-muted-foreground group-focus-within:text-primary transition-colors" />
                        </div>
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-muted/50 border-none rounded-2xl py-3 pl-12 pr-10 text-xs font-bold focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                        >
                            <option value="all">All Statuses</option>
                            <option value="pending">Pending</option>
                            <option value="approved">Approved</option>
                            <option value="rejected">Rejected</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="bg-card border border-border rounded-[2.5rem] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-muted/30 border-b border-border">
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Agent Profile</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Contact</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Stats</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground">Status</th>
                                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence>
                                {filteredAgents.map((agent) => (
                                    <motion.tr
                                        key={agent.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="border-b border-border hover:bg-muted/20 transition-colors"
                                    >
                                        <td className="p-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-muted overflow-hidden">
                                                    <Image src={`https://i.pravatar.cc/100?u=${agent.id}`} alt={agent.name} width={48} height={48} className="object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-black text-sm tracking-tight mb-1 flex items-center gap-2">
                                                        {agent.name}
                                                        {agent.status === 'approved' && <ShieldCheck size={14} className="text-emerald-500" />}
                                                    </p>
                                                    <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Joined: {agent.joined}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <p className="text-xs font-bold font-mono">{agent.contact}</p>
                                        </td>
                                        <td className="p-6">
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold text-muted-foreground"><span className="text-foreground">{agent.listings}</span> Listings</p>
                                                <p className="text-xs font-bold text-muted-foreground"><span className="text-foreground">{agent.reviews}</span> Reviews</p>
                                            </div>
                                        </td>
                                        <td className="p-6">
                                            <span className={`inline-block px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${agent.status === "approved" ? "bg-emerald-500/10 text-emerald-500" :
                                                    agent.status === "rejected" ? "bg-destructive/10 text-destructive" :
                                                        "bg-emerald-500/10 text-emerald-500"
                                                }`}>
                                                {agent.status}
                                            </span>
                                        </td>
                                        <td className="p-6 text-right">
                                            {agent.status === "pending" ? (
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => handleAction(agent.id, "approved")}
                                                        className="w-10 h-10 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl flex items-center justify-center transition-colors"
                                                        title="Approve"
                                                    >
                                                        <CheckCircle size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(agent.id, "rejected")}
                                                        className="w-10 h-10 bg-destructive/10 text-destructive hover:bg-destructive hover:text-white rounded-xl flex items-center justify-center transition-colors"
                                                        title="Reject"
                                                    >
                                                        <XCircle size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors underline decoration-muted-foreground/30 underline-offset-4">
                                                    View Profile
                                                </button>
                                            )}
                                        </td>
                                    </motion.tr>
                                ))}
                                {filteredAgents.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-16 text-center text-muted-foreground font-medium text-sm">
                                            No agents matched your criteria.
                                        </td>
                                    </tr>
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
