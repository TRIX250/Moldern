"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Home, Phone, Lock, User, UserPlus, ArrowRight, Loader, Mail } from "lucide-react";
import api from "@/lib/api";
import { motion } from "framer-motion";

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const onSubmit = async (data: any) => {
        setLoading(true);
        setError("");
        try {
            const res = await api.post("/auth/register", data);
            localStorage.setItem("token", res.data.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.data));
            router.push("/");
        } catch (err: any) {
            console.error("Registration Error:", err);
            if (!err.response) {
                setError("Unable to connect to the server. Please try again later.");
            } else {
                setError(err.response?.data?.message || "Registration failed");
            }
        } finally {
            setLoading(false);
        }
    };

    const selectedRole = watch("role", "buyer");

    const roles = [
        { value: "buyer", label: "I want to buy/rent", icon: User },
        { value: "agent", label: "I want to list properties", icon: UserPlus },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex flex-col justify-center items-center py-12 px-6 relative overflow-hidden">
            {/* Animated Ambient Background */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    rotate: [0, -90, 0],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-xl"
            >
                <Link href="/" className="flex items-center space-x-2 shrink-0 justify-center mb-10 group">
                    <div className="bg-primary text-primary-foreground p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                        <Home size={32} />
                    </div>
                    <span className="text-3xl font-black tracking-tight text-primary italic">InzuRwanda</span>
                </Link>

                <div className="bg-[#111111]/80 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-[#222] shadow-2xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 pointer-events-none" />

                    <div className="absolute top-0 right-0 p-4 z-10">
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center animate-pulse">
                            <UserPlus size={20} />
                        </div>
                    </div>

                    <h1 className="text-3xl font-black mb-2 tracking-tight text-white relative z-10">Join Our Marketplace</h1>
                    <p className="text-white/60 text-sm mb-8 font-medium relative z-10">Create your free account today.</p>

                    {error && (
                        <div className="bg-destructive/10 text-destructive text-sm p-4 rounded-2xl mb-6 border border-destructive/20 font-bold flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-ping" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                                    <User size={20} />
                                </div>
                                <input
                                    {...register("name", { required: "Full Name is required" })}
                                    type="text"
                                    placeholder="Full Name"
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/40 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                                />
                                {errors.name && <p className="text-destructive text-[10px] uppercase font-black tracking-widest mt-2">{errors.name.message as string}</p>}
                            </div>

                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                                    <Mail size={20} />
                                </div>
                                <input
                                    {...register("email")}
                                    type="email"
                                    placeholder="Email (Optional)"
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/40 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                                    <Phone size={20} />
                                </div>
                                <input
                                    {...register("phone", { required: "Phone number is required" })}
                                    type="text"
                                    placeholder="Phone Number"
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/40 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                                />
                                {errors.phone && <p className="text-destructive text-[10px] uppercase font-black tracking-widest mt-2">{errors.phone.message as string}</p>}
                            </div>

                            <div className="relative group">
                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                                    <Lock size={20} />
                                </div>
                                <input
                                    {...register("password", { required: "Password is required" })}
                                    type="password"
                                    placeholder="Password"
                                    className="w-full bg-white/5 border border-white/10 text-white placeholder-white/40 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-primary/50 text-sm font-bold transition-all"
                                />
                                {errors.password && <p className="text-destructive text-[10px] uppercase font-black tracking-widest mt-2">{errors.password.message as string}</p>}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Choose your profile type</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {roles.map((role) => (
                                    <label
                                        key={role.value}
                                        className={`relative cursor-pointer transition-all duration-300 border rounded-2xl p-4 flex items-center space-x-3 group ${selectedRole === role.value ? "bg-primary/20 text-white border-primary shadow-lg shadow-primary/20" : "bg-white/5 text-white/70 border-white/10 hover:border-white/30"
                                            }`}
                                    >
                                        <input
                                            {...register("role")}
                                            type="radio"
                                            value={role.value}
                                            className="hidden"
                                        />
                                        <div className={`p-2 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-110 ${selectedRole === role.value ? "bg-primary text-white" : "bg-white/10 text-white/50"}`}>
                                            <role.icon size={20} />
                                        </div>
                                        <span className="text-sm font-bold leading-tight">{role.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            disabled={loading}
                            type="submit"
                            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
                        >
                            {loading ? <Loader className="animate-spin" size={20} /> : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center mt-10 text-sm text-muted-foreground font-medium">
                        Already have an account?{" "}
                        <Link href="/login" className="text-primary font-black hover:underline underline-offset-4">
                            Login to InzuRwanda
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
