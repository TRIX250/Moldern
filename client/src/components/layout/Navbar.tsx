"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, User, LogOut, Home, Compass, Heart, MessageSquare, PlusCircle, Info, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [user, setUser] = useState<any>(null);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        router.push("/");
    };

    const navLinks = [
        { name: "Home", href: "/", icon: Home },
        { name: "Explore", href: "/properties", icon: Compass },
        { name: "About", href: "/about", icon: Info },
        { name: "Contact", href: "/contact", icon: Phone },
        ...(user ? [
            { name: "Favorites", href: "/dashboard/favorites", icon: Heart },
            { name: "Messages", href: "/dashboard/messages", icon: MessageSquare },
        ] : []),
    ];

    return (
        <nav className="sticky top-0 z-50 bg-[#05070a]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2 shrink-0">
                            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                                <Home size={24} />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-primary">InzuRwanda</span>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-white/60 hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium hover:bg-white/5 px-3 py-2 rounded-xl"
                            >
                                <link.icon size={18} />
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    <div className="hidden md:flex items-center space-x-4">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                {user.role === "agent" && (
                                    <Link
                                        href="/dashboard/properties/new"
                                        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all shadow-md shadow-primary/20"
                                    >
                                        <PlusCircle size={18} />
                                        Post Property
                                    </Link>
                                )}
                                <div className="flex items-center gap-3">
                                    <div className="bg-white/10 p-2 rounded-full border border-white/10">
                                        <User size={20} className="text-white/70" />
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-muted-foreground hover:text-destructive transition-colors"
                                    >
                                        <LogOut size={20} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <Link href="/login" className="text-sm font-medium text-white/70 hover:text-primary transition-colors">
                                    Login
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all shadow-md shadow-primary/30 hover:shadow-primary/40 hover:scale-105"
                                >
                                    Join Us
                                </Link>
                            </>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-foreground focus:outline-none p-2"
                        >
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-[#05070a]/95 backdrop-blur-xl border-t border-white/[0.06]"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center space-x-3 px-3 py-3 rounded-xl text-base font-medium text-white/70 hover:bg-white/5 hover:text-primary transition-colors"
                                >
                                    <link.icon size={20} />
                                    <span>{link.name}</span>
                                </Link>
                            ))}
                            <div className="pt-4 mt-4 border-t border-border flex flex-col space-y-2">
                                {user ? (
                                    <>
                                        <Link
                                            href="/dashboard"
                                            onClick={() => setIsOpen(false)}
                                            className="px-3 py-3 rounded-xl bg-muted text-foreground flex items-center space-x-3"
                                        >
                                            <User size={20} />
                                            <span>{user.name} Dashboard</span>
                                        </Link>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setIsOpen(false);
                                            }}
                                            className="px-3 py-3 rounded-xl text-destructive font-medium flex items-center space-x-3"
                                        >
                                            <LogOut size={20} />
                                            <span>Logout</span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            onClick={() => setIsOpen(false)}
                                            className="px-3 py-3 rounded-xl bg-muted text-center font-medium"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            href="/register"
                                            onClick={() => setIsOpen(false)}
                                            className="px-3 py-3 rounded-xl bg-primary text-primary-foreground text-center font-medium"
                                        >
                                            Create Account
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
