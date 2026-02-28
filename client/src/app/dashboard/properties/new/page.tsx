"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Landmark, MapPin, DollarSign, Camera, Info, CheckCircle, Loader, ArrowRight, X, ChevronLeft, PlusCircle } from "lucide-react";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function CreatePropertyPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [loading, setLoading] = useState(false);
    const [images, setImages] = useState<string[]>([]);
    const [uploading, setUploading] = useState(false);
    const [step, setStep] = useState(1);
    const router = useRouter();

    const onSubmit = async (data: any) => {
        setLoading(true);
        try {
            const payload = {
                ...data,
                price: parseInt(data.price),
                images,
                latitude: -1.9441, // Default Kigali coords for now
                longitude: 30.0619,
            };
            await api.post("/properties", payload);
            router.push("/dashboard/properties");
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleImageUpload = async (e: any) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        // Mock upload for now - In production, this would call Cloudinary
        setTimeout(() => {
            const mockUrls = Array.from(files).map((_, i) => `https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80&idx=${i}`);
            setImages([...images, ...mockUrls]);
            setUploading(false);
        }, 1500);
    };

    const removeImage = (idx: number) => {
        setImages(images.filter((_, i) => i !== idx));
    };

    const districts = ["Gasabo", "Kicukiro", "Nyarugenge", "Musanze", "Rubavu", "Gicumbi", "Rwamagana"];

    return (
        <div className="max-w-4xl mx-auto pb-20">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-16 px-4">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center relative flex-1 last:flex-none">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black transition-all ${step >= s ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 rotate-3" : "bg-muted text-muted-foreground"
                            }`}>
                            {step > s ? <CheckCircle size={20} /> : s}
                        </div>
                        {s < 3 && <div className={`h-1.5 flex-1 mx-4 rounded-full ${step > s ? "bg-primary" : "bg-muted"} `} />}
                        {step === s && (
                            <div className="absolute top-16 left-0 text-[10px] font-black uppercase tracking-widest text-primary italic whitespace-nowrap">
                                {s === 1 ? "Basic Details" : s === 2 ? "Location & Price" : "Media & Features"}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-card p-8 md:p-12 rounded-[2.5rem] border border-border shadow-2xl relative"
            >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">

                    {step === 1 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <Info size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black tracking-tight">Tell us about the property</h2>
                                    <p className="text-muted-foreground text-sm font-medium">Use a descriptive title to attract buyers.</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Property Title</label>
                                    <input
                                        {...register("title", { required: "Title is required" })}
                                        placeholder="e.g. Modern Double Story House in Gasabo"
                                        className="w-full bg-muted/50 border-none rounded-2xl py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner"
                                    />
                                    {errors.title && <p className="text-destructive text-[10px] font-black uppercase tracking-widest mt-2">{errors.title.message as string}</p>}
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Description</label>
                                    <textarea
                                        {...register("description", { required: "Description is required" })}
                                        placeholder="Describe the number of rooms, features, and neighborhood..."
                                        rows={6}
                                        className="w-full bg-muted/50 border-none rounded-[2rem] py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner resize-none"
                                    />
                                    {errors.description && <p className="text-destructive text-[10px] font-black uppercase tracking-widest mt-2">{errors.description.message as string}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Property Type</label>
                                        <select
                                            {...register("property_type")}
                                            className="w-full bg-muted/50 border-none rounded-2xl py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner appearance-none"
                                        >
                                            <option value="house">House</option>
                                            <option value="apartment">Apartment</option>
                                            <option value="land">Land</option>
                                            <option value="commercial">Commercial</option>
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Listing Type</label>
                                        <select
                                            {...register("listing_type")}
                                            className="w-full bg-muted/50 border-none rounded-2xl py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner appearance-none"
                                        >
                                            <option value="sale">For Sale</option>
                                            <option value="rent">For Rent</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black tracking-tight">Location & Pricing</h2>
                                    <p className="text-muted-foreground text-sm font-medium">Be precise with the location to get more inquiries.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">District</label>
                                    <select
                                        {...register("district")}
                                        className="w-full bg-muted/50 border-none rounded-2xl py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner appearance-none"
                                    >
                                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-3 relative">
                                    <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Asking Price (RWF)</label>
                                    <div className="relative">
                                        <DollarSign size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-primary" />
                                        <input
                                            {...register("price", { required: "Price is required" })}
                                            type="number"
                                            placeholder="e.g. 50000000"
                                            className="w-full bg-muted/50 border-none rounded-2xl py-5 pl-14 pr-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-2">Physical Location / Landmark</label>
                                <input
                                    {...register("location_text", { required: "Location is required" })}
                                    placeholder="Near Kimironko Market, Bus stop etc."
                                    className="w-full bg-muted/50 border-none rounded-2xl py-5 px-6 text-sm font-bold focus:ring-2 focus:ring-primary/20 shadow-inner"
                                />
                            </div>

                            <div className="bg-muted p-4 rounded-[2.5rem] h-60 flex items-center justify-center border-2 border-dashed border-border overflow-hidden relative group">
                                <div className="text-center group-hover:scale-110 transition-transform">
                                    <MapPin size={48} className="text-primary/30 mx-auto mb-4" />
                                    <p className="text-muted-foreground text-xs font-black uppercase tracking-widest italic">Place a Pin on the Map (Coming Soon)</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-sky-100/10 rounded-2xl flex items-center justify-center text-sky-400">
                                    <Camera size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black tracking-tight">Photos & media</h2>
                                    <p className="text-muted-foreground text-sm font-medium">At least 3 high-quality photos increase response rates by 80%.</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <AnimatePresence>
                                        {images.map((img, idx) => (
                                            <motion.div
                                                key={idx}
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                exit={{ scale: 0.8, opacity: 0 }}
                                                className="relative aspect-square rounded-2xl overflow-hidden border-2 border-primary group"
                                            >
                                                <Image src={img} alt="Property" fill className="object-cover" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(idx)}
                                                    className="absolute top-2 right-2 bg-destructive text-white p-1 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </motion.div>
                                        ))}
                                    </AnimatePresence>

                                    <label className="aspect-square cursor-pointer bg-muted border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center hover:bg-muted/70 transition-all group">
                                        {uploading ? <Loader className="animate-spin text-primary" size={32} /> : (
                                            <>
                                                <div className="bg-white p-3 rounded-xl shadow-md mb-2 group-hover:scale-110 transition-transform">
                                                    <PlusCircle size={24} className="text-primary" />
                                                </div>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Add Photo</span>
                                            </>
                                        )}
                                        <input type="file" multiple className="hidden" onChange={handleImageUpload} accept="image/*" />
                                    </label>
                                </div>

                                <div className="bg-muted/30 p-8 rounded-[2rem] border border-border">
                                    <h4 className="text-sm font-black uppercase tracking-widest mb-4">Quick Features Check</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        {["Water", "Electricity", "Paved Road", "Fenced", "Security", "Garden"].map(f => (
                                            <div key={f} className="flex items-center gap-3">
                                                <input type="checkbox" className="w-5 h-5 rounded-lg border-muted text-primary focus:ring-primary shadow-inner" />
                                                <span className="text-sm font-bold opacity-80">{f}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between pt-12 border-t border-border mt-12">
                        {step > 1 ? (
                            <button
                                type="button"
                                onClick={() => setStep(step - 1)}
                                className="flex items-center gap-2 text-muted-foreground hover:text-foreground font-black uppercase tracking-widest text-xs transition-colors p-4"
                            >
                                <ChevronLeft size={20} /> Back
                            </button>
                        ) : <div />}

                        {step < 3 ? (
                            <button
                                type="button"
                                onClick={() => setStep(step + 1)}
                                className="bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center gap-3"
                            >
                                Next Step <ArrowRight size={20} />
                            </button>
                        ) : (
                            <button
                                disabled={loading}
                                type="submit"
                                className="bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 transition-all flex items-center gap-3 disabled:opacity-50"
                            >
                                {loading ? <Loader className="animate-spin" /> : (
                                    <>Publish Listing <CheckCircle size={20} /></>
                                )}
                            </button>
                        )}
                    </div>
                </form>
            </motion.div>
        </div>
    );
}
