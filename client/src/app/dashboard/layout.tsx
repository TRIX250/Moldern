"use client";

import React, { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Home, PlusCircle, Heart, MessageSquare, User, Settings, LogOut, ChevronRight, Menu, X, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (!storedUser) {
            router.push("/login");
        } else {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        router.push("/login");
    };

    const agentLinks = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "My Listings", href: "/dashboard/properties", icon: Landmark },
        { name: "Add Property", href: "/dashboard/properties/new", icon: PlusCircle },
        { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
    ];

    const buyerLinks = [
        { name: "Favorites", href: "/dashboard/favorites", icon: Heart },
        { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
        { name: "Profile", href: "/dashboard/profile", icon: User },
    ];

    const adminLinks = [
        { name: "Admin Stats", href: "/dashboard/admin", icon: Settings },
        { name: "Agents Appr.", href: "/dashboard/admin/agents", icon: LayoutDashboard },
        { name: "Manage Listings", href: "/dashboard/admin/properties", icon: Home },
    ];

    const links = user?.role === "admin" ? adminLinks : user?.role === "agent" ? agentLinks : buyerLinks;

    if (loading) return <div className="min-h-screen bg-background flex items-center justify-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent animate-spin rounded-full" /></div>;

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col md:flex-row relative overflow-hidden">
            {/* Animated Ambient Background for Dashboard */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, 90, 0],
                    opacity: [0.15, 0.3, 0.15]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute top-[0%] left-[-10%] w-[50vw] h-[50vw] bg-primary/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0"
            />
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, -90, 0],
                    opacity: [0.1, 0.25, 0.1]
                }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-emerald-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0"
            />

            {/* Mobile Header */}
            <header className="md:hidden flex items-center justify-between p-4 bg-[#111111]/80 backdrop-blur-3xl border-b border-[#222] relative z-10 shadow-lg">
                <Link href="/" className="flex items-center space-x-2">
                    <div className="bg-primary text-primary-foreground p-1 rounded-lg">
                        <Home size={20} />
                    </div>
                    <span className="text-xl font-black text-primary">InzuRwanda</span>
                </Link>
                <button onClick={() => setSidebarOpen(true)} className="p-2 bg-muted rounded-xl">
                    <Menu size={24} />
                </button>
            </header>

            {/* Sidebar (Desktop & Mobile) */}
            <AnimatePresence>
                {(sidebarOpen || true) && (
                    <motion.aside
                        initial={sidebarOpen ? { x: "-100%" } : { x: 0 }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        className={`fixed md:sticky top-0 left-0 z-50 w-72 h-screen bg-[#111111]/80 backdrop-blur-2xl border-r border-[#222] p-6 flex flex-col shadow-2xl ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
                            } transition-transform duration-300`}
                    >
                        {/* Mobile Close Button */}
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="md:hidden absolute top-6 right-6 p-2 bg-muted rounded-xl"
                        >
                            <X size={24} />
                        </button>

                        <Link href="/" className="flex items-center space-x-3 mb-12 group">
                            <div className="bg-primary text-primary-foreground p-2 rounded-2xl group-hover:scale-110 transition-transform">
                                <Home size={28} />
                            </div>
                            <span className="text-2xl font-black text-primary italic">InzuRwanda</span>
                        </Link>

                        <nav className="space-y-2 flex-grow">
                            <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-3 mb-4">Dashboard</div>
                            {links.map((link) => {
                                const isActive = pathname === link.href;
                                return (
                                    <Link
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center justify-between p-4 rounded-2xl text-sm font-bold transition-all group ${isActive ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <link.icon size={20} />
                                            {link.name}
                                        </div>
                                        {isActive && <ChevronRight size={16} />}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="pt-6 mt-6 border-t border-border">
                            <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50 mb-4 overflow-hidden">
                                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                                    <User size={20} className="text-primary" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-xs font-black truncate">{user?.name || "Anonymous"}</p>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground italic shrink-1 truncate">{user?.role}</p>
                                </div>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="w-full flex items-center gap-4 p-4 rounded-2xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-colors"
                            >
                                <LogOut size={20} />
                                Logout
                            </button>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            <main className="flex-1 min-w-0 p-4 md:p-8 lg:p-12 overflow-y-auto relative z-10">
                <div className="max-w-6xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
