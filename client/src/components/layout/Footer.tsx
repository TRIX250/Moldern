import Link from "next/link";
import { Home, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-card border-t border-border pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2 shrink-0">
                            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                                <Home size={24} />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-primary">InzuRwanda</span>
                        </Link>
                        <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                            The premier digital ecosystem for luxury and authentic real estate in Kigali, Rwanda. We turn property hunting into an art.
                        </p>
                        <div className="flex items-center space-x-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-colors">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-black text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
                            <li><Link href="/properties" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Explore Properties</Link></li>
                            <li><Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link href="/dashboard" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">My Dashboard</Link></li>
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-black text-lg mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Agent Guidelines</Link></li>
                            <li><Link href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Verification Process</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-black text-lg mb-6">Contact Info</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Headquarters</p>
                                    <p className="text-sm font-bold">KG 7 Ave, Kigali Heights<br />Kigali, Rwanda</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <Phone size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Call Us</p>
                                    <p className="text-sm font-bold">+250 788 123 456</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                    <Mail size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Email Us</p>
                                    <p className="text-sm font-bold">hello@inzurwanda.com</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm font-medium text-muted-foreground">
                        © {new Date().getFullYear()} InzuRwanda. All rights reserved.
                    </p>
                    <div className="flex gap-2">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-3 py-1 bg-muted rounded-full">Made in Kigali</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
