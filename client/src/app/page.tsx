"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import PropertyCard from "@/components/property/PropertyCard";
import { Search, MapPin, Building, LandPlot, Home as HomeIcon, ArrowRight, Star, ShieldCheck, Zap } from "lucide-react";
import api from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function Home() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentBg, setCurrentBg] = useState(0);
  const [currentLandmarkBg, setCurrentLandmarkBg] = useState(0);

  const heroImages = [
    "/luxury_kigali_villa.png", // Custom AI Generated Villa
    "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?q=80&w=2048&auto=format&fit=crop", // Kigali Skyline
    "https://images.unsplash.com/photo-1598605272254-16f0c0ecdfa5?q=80&w=2048&auto=format&fit=crop", // Modern Architecture
    "https://images.unsplash.com/photo-1648708511872-5426c0f29c27?q=80&w=2048&auto=format&fit=crop", // Kigali Arena/Convention
    "https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?q=80&w=2048&auto=format&fit=crop", // Luxury Villa at Dusk
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length);
    }, 10000); // 10 seconds
    return () => clearInterval(timer);
  }, [heroImages.length]);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await api.get("/properties?limit=6");
        setProperties(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  let slideShowItems = properties
    .filter((p) => p.images && p.images.length > 0)
    .map((p) => ({
      img: p.images[0].image_url,
      title: p.title,
      location: `${p.district}, ${p.location_text.split(',')[0]}`,
    }));

  if (slideShowItems.length === 0) {
    slideShowItems = [
      {
        img: "/luxury_kigali_villa.png",
        title: "Modern Kigali Villa",
        location: "Nyarutarama, Kigali",
      },
      {
        img: "https://images.unsplash.com/photo-1565349479047-d6211d4efc90?q=80&w=2048&auto=format&fit=crop",
        title: "Kigali Heights Area",
        location: "Gasabo District, Kigali",
      },
      {
        img: "https://images.unsplash.com/photo-1687986261123-b17f08f2796c?q=80&w=2048&auto=format&fit=crop",
        title: "Kigali Downtown",
        location: "Nyarugenge, Kigali",
      },
      {
        img: "https://images.unsplash.com/photo-1767950470198-c9cd97f8ed87?q=80&w=2048&auto=format&fit=crop",
        title: "Luxury Estate",
        location: "Kaciru, Kigali",
      },
    ];
  }

  useEffect(() => {
    if (slideShowItems.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentLandmarkBg((prev) => (prev + 1) % slideShowItems.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slideShowItems.length]);

  const categories = [
    { name: "Houses", icon: HomeIcon, color: "bg-emerald-100/10 text-emerald-400" },
    { name: "Apartments", icon: Building, color: "bg-emerald-100/10 text-emerald-400" },
    { name: "Land", icon: LandPlot, color: "bg-emerald-100/10 text-emerald-500" },
    { name: "Commercial", icon: Building, color: "bg-emerald-100/10 text-emerald-500" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-black">
        {/* Background Slideshow with Dark Live Animation */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentBg}
              initial={{ opacity: 0, scale: 1.2 }}
              animate={{ opacity: 0.6, scale: 1.05 }}
              exit={{ opacity: 0, scale: 1 }}
              transition={{
                opacity: { duration: 2, ease: "easeInOut" },
                scale: { duration: 12, ease: "linear" } // Slow Ken Burns effect
              }}
              className="absolute inset-0 bg-black"
            >
              <Image
                src={heroImages[currentBg]}
                alt={`Kigali Real Estate ${currentBg}`}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </AnimatePresence>
          {/* Enhanced Dark Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-left max-w-2xl"
          >
            <span className="inline-block bg-[#011611] text-[#1fb182]/90 border border-[#1fb182]/20 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-8 shadow-xl shadow-black/50 backdrop-blur-md">
              verified listings only • rwanda
            </span>
            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              className="text-5xl sm:text-7xl font-black text-white mb-8 tracking-tight leading-[0.95] min-h-[3em] cursor-default select-none"
            >
              {"Modern\u00A0Living\u00A0".split("").map((c, i) => (
                <motion.span key={`m-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
              ))}
              <br className="hidden sm:block" />
              <span className="text-primary italic">
                {"Perfected\u00A0".split("").map((c, i) => (
                  <motion.span key={`p-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: (14 + i) * 0.044 }}>{c}</motion.span>
                ))}
              </span>
              {"In\u00A0".split("").map((c, i) => (
                <motion.span key={`i-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: (24 + i) * 0.044 }}>{c}</motion.span>
              ))}
              <br />
              {"Kigali.".split("").map((c, i) => (
                <motion.span key={`k-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: (27 + i) * 0.044 }}>{c}</motion.span>
              ))}
            </motion.h1>
            <p className="text-lg text-white/70 mb-12 font-medium max-w-lg leading-relaxed">
              Experience the future of real estate in the heart of Africa. Discover premium houses, luxury apartments, and prime land across the Land of a Thousand Hills.
            </p>

            {/* Sticky Search Bar (Mobile Optimization) */}
            <div className="relative max-w-xl group">
              <div className="search-container relative flex flex-col md:flex-row items-stretch md:items-center">
                <div className="flex-1 flex items-center px-4 py-3 md:border-r border-white/20">
                  <Search size={20} className="text-primary" />
                  <input
                    type="text"
                    placeholder="Where would you like to live?"
                    className="search-input-field w-full px-3 text-sm font-bold"
                  />
                </div>
                <button className="btn-search text-white ml-2 px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest flex items-center justify-center space-x-2 mt-2 md:mt-0 md:mr-2 md:mb-0 mb-2 mr-2">
                  <span>Search</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden">
                    <Image src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="user" width={40} height={40} />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-background bg-primary text-[10px] font-black text-white flex items-center justify-center">
                  +2k
                </div>
              </div>
              <p className="text-xs font-bold text-muted-foreground">
                Trusted by <span className="text-foreground">2,000+</span> happy clients in Rwanda
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-24 featured-properties-section hot-listings featured-properties">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-0.5 w-8 bg-primary rounded-full" />
                <span className="text-primary text-xs font-black uppercase tracking-widest">
                  Hot Listings
                </span>
              </div>
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                className="text-3xl font-black tracking-tight text-foreground featured-title cursor-default select-none min-h-[1.5em]"
              >
                {"Featured\u00A0Properties".split("").map((c, i) => (
                  <motion.span key={`f-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
                ))}
              </motion.h2>
            </div>
            <button className="group text-sm font-bold text-primary flex items-center gap-2 hover:translate-x-1 transition-transform">
              View All Properties <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
              [1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-card rounded-[1.25rem] h-[400px] animate-pulse" />
              ))
            ) : properties.length > 0 ? (
              properties.map((prop: any) => (
                <PropertyCard key={prop.id} {...prop} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-muted-foreground font-medium">No properties found. Be the first to post!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.5 }}
            className="text-3xl font-black text-center mb-16 tracking-tight cursor-default select-none min-h-[1.5em]"
          >
            {"Browse\u00A0by\u00A0Category".split("").map((c, i) => (
              <motion.span key={`b-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
            ))}
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8 }}
                className="info-card text-center cursor-pointer group flex flex-col justify-center items-center"
              >
                <div className={`w-16 h-16 rounded-2xl ${cat.color} mx-auto flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner border border-white/5`}>
                  <cat.icon size={32} />
                </div>
                <h3 className="font-bold text-lg text-white">{cat.name}</h3>
                <p className="text-xs text-white/50 mt-2 font-medium">150+ Listings</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Landmark Highlight Section */}
      <section className="py-24 bg-card border-y border-border overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentLandmarkBg}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={slideShowItems[currentLandmarkBg]?.img || "https://images.unsplash.com/photo-1565349479047-d6211d4efc90?q=80&w=2048&auto=format&fit=crop"}
                      alt="Property Highlight"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-8 left-8 pointer-events-none z-10 w-full pr-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={"text-" + currentLandmarkBg}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                    >
                      <h4 className="text-white font-black text-2xl tracking-tight line-clamp-1">{slideShowItems[currentLandmarkBg]?.title}</h4>
                      <p className="text-white/80 text-sm font-medium line-clamp-1">{slideShowItems[currentLandmarkBg]?.location}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              {/* Floating Landmark card */}
              <div className="absolute -bottom-10 -right-10 bg-[#022c22]/80 backdrop-blur-xl p-8 rounded-[2rem] text-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] max-w-xs hidden md:block">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-[#1fb182] text-white rounded-xl flex items-center justify-center shadow-lg shadow-[#1fb182]/20">
                    <MapPin size={24} />
                  </div>
                  <span className="font-black text-xs uppercase tracking-widest text-white/90">Iconic Landmarks</span>
                </div>
                <p className="text-sm font-medium leading-relaxed opacity-90 text-white/80">
                  Find properties within walking distance of the Kigali Convention Center and premium shopping malls.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-primary font-black text-xs uppercase tracking-[0.3em] mb-4 block">Neighborhood spotlight</span>
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
                className="text-4xl sm:text-5xl font-black tracking-tight mb-8 leading-[1.1] min-h-[1.5em] sm:min-h-[1.1em] cursor-default select-none"
              >
                {"Live\u00A0Near\u00A0the\u00A0".split("").map((c, i) => (
                  <motion.span key={`l-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
                ))}
                <span className="text-primary italic">
                  {"Pulse\u00A0".split("").map((c, i) => (
                    <motion.span key={`p-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: (14 + i) * 0.044 }}>{c}</motion.span>
                  ))}
                </span>
                {"of\u00A0Rwanda.".split("").map((c, i) => (
                  <motion.span key={`r-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: (20 + i) * 0.044 }}>{c}</motion.span>
                ))}
              </motion.h2>
              <p className="text-lg text-muted-foreground mb-12 font-medium leading-relaxed">
                Kigali is rapidly transforming into a world-class hub. From the stunning architecture of the Convention Center to the bustling business district of Nyarugenge, we help you find the best spots in town.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <h5 className="text-3xl font-black text-foreground mb-1">500+</h5>
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Properties in Gasabo</p>
                </div>
                <div>
                  <h5 className="text-3xl font-black text-foreground mb-1">200+</h5>
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Luxury Penthouses</p>
                </div>
              </div>
              <button className="mt-12 group flex items-center gap-3 font-black text-sm uppercase tracking-widest text-primary border-b-2 border-primary/20 pb-2 hover:border-primary transition-all">
                Explore Local Landmarks <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 why-trust-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.5 }}
              className="text-3xl font-black tracking-tight mb-4 text-white cursor-default select-none min-h-[1.5em]"
            >
              {"Why\u00A0Trust\u00A0InzuRwanda?".split("").map((c, i) => (
                <motion.span key={`w-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
              ))}
            </motion.h2>
            <p className="text-white/80">We are committed to making your real estate journey in Rwanda as smooth and safe as possible.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: ShieldCheck, title: "Verified Listings", desc: "All our agents undergo a background check to ensure listing authenticity." },
              { icon: Zap, title: "Fast Communication", desc: "Contact agents instantly via WhatsApp, Instagram or In-app chat." },
              { icon: Star, title: "Premium Experience", desc: "High-quality images and clear details to help you decide faster." }
            ].map((feature, idx) => (
              <div key={idx} className="info-card">
                <div className="w-12 h-12 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6 shadow-lg transition-transform hover:scale-110">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed font-medium">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.01] rounded-full translate-x-1/2 -translate-y-1/2" />
      </section>

      {/* CTA section */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] p-px bg-gradient-to-br from-[#1fb182]/40 via-[#34d399]/20 to-[#1fb182]/10">
            <div className="relative bg-[#020617]/90 backdrop-blur-2xl p-12  rounded-[calc(2.5rem-1px)] text-center">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(31,177,130,0.05)_0%,transparent_70%)] rounded-[inherit]" />
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className="text-3xl font-black text-white mb-6 tracking-tight relative z-10 cursor-default select-none min-h-[1.5em]"
              >
                {"Ready\u00A0to\u00A0Find\u00A0Your\u00A0Home?".split("").map((c, i) => (
                  <motion.span key={`r2-${i}`} variants={{ hidden: { opacity: 0, display: 'none' }, visible: { opacity: 1, display: 'inline' } }} transition={{ delay: i * 0.044 }}>{c}</motion.span>
                ))}
              </motion.h2>
              <p className="text-white/60 mb-10 max-w-lg mx-auto font-medium leading-relaxed relative z-10">Join thousands of people finding their dream homes in Rwanda today. Sign up for free!</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
                <button className="bg-primary text-black px-10 py-4 rounded-full font-bold shadow-lg shadow-primary/30 hover:scale-105 hover:shadow-primary/50 transition-all">Get Started</button>
                <button className="bg-white/5 text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all border border-white/10 hover:border-white/20">Contact Support</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/[0.06] bg-[#05070a]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 shrink-0 mb-6">
            <div className="bg-primary text-primary-foreground p-1 rounded-lg">
              <HomeIcon size={20} />
            </div>
            <span className="text-lg font-bold tracking-tight text-primary">InzuRwanda</span>
          </div>
          <p className="text-xs text-white/30 font-medium">© 2026 InzuRwanda. All rights reserved. Built for Rwanda with ❤️</p>
        </div>
      </footer>
    </div>
  );
}
