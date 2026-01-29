'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Car, Shield, Clock, CreditCard, ChevronRight, Star,
    ArrowRight, Fuel, Gauge, Users, CheckCircle2, Zap
} from 'lucide-react';
import Link from 'next/link';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function Home() {
    const { t, language } = useLanguage();
    const [featuredCars, setFeaturedCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/cars`);
                setFeaturedCars(data.slice(0, 3));
            } catch (error) {
                console.error('Error fetching cars:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    const features = [
        {
            icon: Shield,
            title: language === 'en' ? "Full Protection" : "Badbaado Buuxda",
            desc: language === 'en' ? "Comprehensive insurance for all our fleet vehicles." : "Caymis buuxa oo dhammaan baabuurteena ah.",
            color: "bg-blue-500"
        },
        {
            icon: Clock,
            title: language === 'en' ? "Instant Booking" : "Dalbasho Degdeg ah",
            desc: language === 'en' ? "Book your ride in less than 60 seconds." : "Ku dalbo baabuurkaaga in ka yar 60 ilbiriqsi.",
            color: "bg-purple-500"
        },
        {
            icon: Zap,
            title: language === 'en' ? "No Hidden Fees" : "Lacago Qarsoon Ma Jiraan",
            desc: language === 'en' ? "What you see is what you pay. Guaranteed." : "Waxa aad aragto waa waxa aad bixinayso.",
            color: "bg-amber-500"
        },
        {
            icon: Users,
            title: language === 'en' ? "Chauffeur Service" : "Adeeg Dareewal",
            desc: language === 'en' ? "Professional drivers available upon request." : "Wadayaal xirfad leh ayaa diyaar ah.",
            color: "bg-emerald-500"
        }
    ];

    const stats = [
        { label: "Active Users", value: "15k+" },
        { label: "Fleet Vehicles", value: "500+" },
        { label: "Cities Covered", value: "24" },
        { label: "Happy Returns", value: "98%" }
    ];

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section - Ultra Modern */}
            <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -mr-96 -mt-96" />
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl -ml-40 -mb-40" />

                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-8">
                            <Star className="h-4 w-4 text-primary fill-primary" />
                            <span className="text-sm font-black text-primary uppercase tracking-tighter">Husni Rental Car 2026</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-black text-[#0f172a] mb-8 leading-[0.9] uppercase tracking-tighter">
                            Drive your <span className="text-primary italic">Dreams</span> Today.
                        </h1>

                        <p className="text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed">
                            Discover the most exclusive car collection in the world. From luxury sedans to iconic SUVs, we redefine the way you travel.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                            <Link
                                href="/cars"
                                className="w-full sm:w-auto bg-[#0f172a] text-white px-10 py-5 rounded-3xl font-black text-lg shadow-2xl shadow-slate-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center uppercase tracking-tighter"
                            >
                                Get Started
                                <ChevronRight className="ml-2 h-6 w-6" />
                            </Link>
                            <Link
                                href="/cars"
                                className="w-full sm:w-auto bg-white border-2 border-[#0f172a]/5 px-10 py-5 rounded-3xl font-black text-lg hover:bg-[#0f172a]/5 transition-all flex items-center justify-center uppercase tracking-tighter"
                            >
                                View Fleet
                            </Link>
                        </div>

                        {/* Stats mini grid */}
                        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-100 pt-10">
                            {stats.map((s, i) => (
                                <div key={i}>
                                    <p className="text-3xl font-black text-[#0f172a]">{s.value}</p>
                                    <p className="text-xs font-bold text-muted-foreground uppercase opacity-60 tracking-widest">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1 }}
                        className="relative hidden lg:block"
                    >
                        {/* Floating elements for visual depth */}
                        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-3xl rotate-12 -z-10 animate-pulse" />
                        <div className="absolute top-1/2 -right-10 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl -z-10" />

                        <img
                            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1000&auto=format&fit=crop"
                            alt="Luxury Car"
                            className="rounded-[4rem] shadow-2xl border-[16px] border-white skew-y-2 hover:skew-y-0 transition-all duration-700"
                        />

                        <div className="absolute -bottom-10 right-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 max-w-xs transition-all hover:-translate-y-2">
                            <div className="flex items-center space-x-1 mb-2">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 text-amber-500 fill-amber-500" />)}
                            </div>
                            <p className="font-bold text-[#0f172a] mb-2 leading-tight">"The best rental experience I've ever had. Truly premium!"</p>
                            <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 bg-slate-100 rounded-full" />
                                <p className="text-xs font-black uppercase opacity-60">Mohamed Ali</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Brand Logo Slider (Implicit) */}
            <div className="py-20 border-y border-slate-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 opacity-30 flex justify-between items-center grayscale filter contrast-125">
                    {['BENTLEY', 'FERRARI', 'LAMBORGHINI', 'PORSCHE', 'MERCEDES', 'ROLLS ROYCE'].map(brand => (
                        <span key={brand} className="text-2xl font-black tracking-tighter">{brand}</span>
                    ))}
                </div>
            </div>

            {/* Features Section - Why Choose Us */}
            <section className="py-32 bg-slate-50/50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-24">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-primary font-black uppercase tracking-widest text-xs mb-4 block"
                        >
                            Excellence in Service
                        </motion.span>
                        <h2 className="text-5xl font-black text-[#0f172a] uppercase tracking-tighter mb-6">Why Trust Our Fleet?</h2>
                        <p className="text-muted-foreground text-xl max-w-2xl mx-auto">
                            We combine cutting-edge technology with world-class hospitality to deliver an unmatched driving experience.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -15 }}
                                className="bg-white p-10 rounded-[3rem] border border-slate-200/60 shadow-sm hover:shadow-2xl transition-all group"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${f.color} flex items-center justify-center mb-8 shadow-lg shadow-${f.color.split('-')[1]}-500/20 group-hover:scale-110 transition-transform`}>
                                    <f.icon className="h-8 w-8 text-white" />
                                </div>
                                <h3 className="text-2xl font-black text-[#0f172a] mb-4 uppercase tracking-tighter">{f.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Cars Grid */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div>
                            <span className="text-primary font-black uppercase tracking-widest text-xs mb-4 block">Hot Deals</span>
                            <h2 className="text-5xl font-black text-[#0f172a] uppercase tracking-tighter">Featured Collection</h2>
                        </div>
                        <Link href="/cars" className="group bg-[#0f172a] text-white px-8 py-4 rounded-2xl font-bold flex items-center hover:bg-primary transition-all shadow-xl">
                            Explore All Fleet
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {loading ? (
                            [1, 2, 3].map(n => <div key={n} className="h-[500px] bg-slate-50 rounded-[3rem] animate-pulse" />)
                        ) : featuredCars.map((car, i) => (
                            <motion.div
                                key={car._id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="group relative bg-white rounded-[3rem] border border-slate-100 overflow-hidden hover:shadow-2xl transition-all"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={car.images?.[0] || 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1000'}
                                        alt={car.model}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-6 left-6">
                                        <span className="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest text-[#0f172a] shadow-sm">
                                            {car.category}
                                        </span>
                                    </div>
                                    <div className="absolute bottom-4 right-6 bg-primary text-white px-5 py-2 rounded-2xl font-black shadow-lg">
                                        ${car.dailyPrice}/day
                                    </div>
                                </div>

                                <div className="p-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <p className="text-xs font-bold text-primary uppercase mb-1">{car.brand}</p>
                                            <h3 className="text-2xl font-black text-[#0f172a] uppercase tracking-tighter">{car.model}</h3>
                                        </div>
                                        <div className="p-3 bg-slate-50 rounded-2xl">
                                            <Gauge className="h-5 w-5 text-slate-400" />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 mb-8">
                                        <div className="text-center">
                                            <Fuel className="h-4 w-4 text-slate-300 mx-auto mb-2" />
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase">{car.fuelType}</span>
                                        </div>
                                        <div className="text-center border-x border-slate-100">
                                            <Zap className="h-4 w-4 text-slate-300 mx-auto mb-2" />
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase">{car.transmission}</span>
                                        </div>
                                        <div className="text-center">
                                            <Users className="h-4 w-4 text-slate-300 mx-auto mb-2" />
                                            <span className="text-[10px] font-bold text-muted-foreground uppercase">5 Seats</span>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/cars/${car._id}`}
                                        className="block w-full text-center py-5 rounded-2xl bg-slate-50 font-black text-[#0f172a] group-hover:bg-primary group-hover:text-white transition-all uppercase tracking-tighter"
                                    >
                                        Inspect Vehicle
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* App Promotion / CTA */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-[#0f172a] rounded-[4rem] p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center text-white">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -mr-48 -mt-48" />
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -ml-48 -mb-48" />

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="relative z-10 space-y-8"
                        >
                            <span className="bg-primary/20 text-primary px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest border border-primary/20">
                                Coming Soon to Mobile
                            </span>
                            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">
                                Ready for your <br /> next <span className="text-primary italic">Adventure?</span>
                            </h2>
                            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                                Join over 15,000+ satisfied clients who trust Husni Rental Car for their daily commute and luxury travel needs.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-6">
                                <button className="w-full sm:w-auto px-10 py-5 bg-white text-[#0f172a] rounded-[2rem] font-black uppercase tracking-tighter flex items-center justify-center hover:scale-105 transition-all">
                                    <Star className="mr-2 h-5 w-5 fill-primary text-primary" />
                                    Book Your Ride
                                </button>
                                <button className="w-full sm:w-auto px-10 py-5 bg-white/10 text-white rounded-[2rem] font-black uppercase tracking-tighter border border-white/10 hover:bg-white/20 transition-all">
                                    Learn More
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Customer Trust Section */}
            <section className="py-32 bg-slate-50/30 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-20">
                        <div className="space-y-12">
                            <h2 className="text-5xl font-black text-[#0f172a] uppercase tracking-tighter leading-tight">
                                Built for trust. <br /> Crafted for <span className="text-primary italic">speed.</span>
                            </h2>

                            <div className="space-y-8">
                                {[
                                    { title: "Smart Matching", desc: "Our AI finds the perfect car based on your trip purpose." },
                                    { title: "Paperless Checkout", desc: "Scan, Sign, and Drive. It's that simple." },
                                    { title: "24/7 Roadside Assistance", desc: "We are never more than 15 minutes away." }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start space-x-6 group">
                                        <div className="mt-1 w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                                            <CheckCircle2 className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-[#0f172a] uppercase tracking-tighter">{item.title}</h4>
                                            <p className="text-muted-foreground">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1617469767053-d3b508a0d822?q=80&w=1000&auto=format&fit=crop"
                                alt="Dashboard"
                                className="rounded-[4rem] shadow-2xl skew-x-3 hover:skew-x-0 transition-all duration-700"
                            />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center animate-bounce shadow-2xl">
                                <Zap className="h-10 w-10" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
