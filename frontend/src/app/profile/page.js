'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Shield, Calendar, Edit2, Camera, Bell, Lock } from 'lucide-react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function ProfilePage() {
    const { user, login } = useAuth(); // use login to update user state if needed, but context handles it
    const { t, language } = useLanguage();
    const [stats, setStats] = useState({ bookings: 0, reviews: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        const fetchUserStats = async () => {
            try {
                const token = JSON.parse(localStorage.getItem('user')).token;
                const { data } = await axios.get(`${API_URL}/bookings/mybookings`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats({ bookings: data.length, reviews: 0 });
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchUserStats();
    }, [user]);

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-xl font-bold">Please log in to view your profile.</p>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#f8fafc]">
            <Navbar />

            <div className="pt-32 pb-20 max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column - Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1 space-y-6"
                    >
                        <div className="bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/5 border border-slate-100 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16" />

                            <div className="relative z-10 flex flex-col items-center">
                                <div className="relative mb-6">
                                    <div className="w-32 h-32 bg-primary/10 rounded-[2.5rem] flex items-center justify-center text-primary text-5xl font-black border-4 border-white shadow-xl">
                                        {user.name.charAt(0)}
                                    </div>
                                    <button className="absolute bottom-0 right-0 p-3 bg-white rounded-2xl shadow-lg border border-slate-100 text-primary hover:scale-110 transition-transform">
                                        <Camera className="h-5 w-5" />
                                    </button>
                                </div>

                                <h1 className="text-3xl font-black text-[#0f172a] uppercase tracking-tighter mb-1">{user.name}</h1>
                                <p className="text-primary font-bold uppercase tracking-widest text-xs mb-6 px-4 py-1 bg-primary/10 rounded-full">
                                    {user.role} Member
                                </p>

                                <div className="grid grid-cols-2 gap-4 w-full border-t border-slate-50 pt-8">
                                    <div className="text-center">
                                        <p className="text-2xl font-black text-[#0f172a]">{stats.bookings}</p>
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Rentals</p>
                                    </div>
                                    <div className="text-center border-l border-slate-100">
                                        <p className="text-2xl font-black text-[#0f172a]">{stats.reviews}</p>
                                        <p className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">Reviews</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg shadow-blue-900/5 border border-slate-100">
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-6">Quick Links</h3>
                            <div className="space-y-2">
                                {[
                                    { icon: Bell, label: 'Notifications', count: 3 },
                                    { icon: Shield, label: 'Security & Privacy' },
                                    { icon: Lock, label: 'Change Password' },
                                ].map((item, i) => (
                                    <button key={i} className="w-full flex items-center justify-between p-4 rounded-3xl hover:bg-slate-50 transition-colors group">
                                        <div className="flex items-center space-x-4">
                                            <item.icon className="h-5 w-5 text-slate-400 group-hover:text-primary transition-colors" />
                                            <span className="font-bold text-[#0f172a]">{item.label}</span>
                                        </div>
                                        {item.count && <span className="bg-primary text-white text-[10px] font-black px-2 py-1 rounded-full">{item.count}</span>}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Details & Settings */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 space-y-8"
                    >
                        <div className="bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/5 border border-slate-100">
                            <div className="flex justify-between items-center mb-10">
                                <h2 className="text-3xl font-black text-[#0f172a] uppercase tracking-tighter">Account Details</h2>
                                <button className="flex items-center space-x-2 bg-slate-50 px-6 py-3 rounded-2xl font-bold text-sm hover:bg-primary hover:text-white transition-all shadow-sm">
                                    <Edit2 className="h-4 w-4" />
                                    <span>Edit Profile</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Full Name</label>
                                    <div className="flex items-center space-x-4 bg-slate-50/50 p-5 rounded-[2rem] border border-slate-100">
                                        <User className="h-5 w-5 text-primary" />
                                        <span className="font-bold text-[#0f172a]">{user.name}</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Email Address</label>
                                    <div className="flex items-center space-x-4 bg-slate-50/50 p-5 rounded-[2rem] border border-slate-100">
                                        <Mail className="h-5 w-5 text-primary" />
                                        <span className="font-bold text-[#0f172a]">{user.email}</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Phone Number</label>
                                    <div className="flex items-center space-x-4 bg-slate-50/50 p-5 rounded-[2rem] border border-slate-100">
                                        <Phone className="h-5 w-5 text-primary" />
                                        <span className="font-bold text-[#0f172a]">{user.phone || 'Not provided'}</span>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-muted-foreground tracking-widest ml-1">Member Since</label>
                                    <div className="flex items-center space-x-4 bg-slate-50/50 p-5 rounded-[2rem] border border-slate-100">
                                        <Calendar className="h-5 w-5 text-primary" />
                                        <span className="font-bold text-[#0f172a]">{new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Recent Activity Mock */}
                        <div className="bg-white rounded-[3rem] p-10 shadow-xl shadow-blue-900/5 border border-slate-100">
                            <h2 className="text-2xl font-black text-[#0f172a] uppercase tracking-tighter mb-8">Recent Activity</h2>
                            <div className="space-y-6">
                                {[
                                    { title: 'New Rental Request', desc: 'Toyota Land Cruiser V8 - 2024', date: '2 hours ago', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
                                    { title: 'Payment Confirmed', desc: 'Transaction #TRX-992018274', date: 'Yesterday', icon: Shield, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                                ].map((activity, i) => (
                                    <div key={i} className="flex items-start space-x-6 p-6 rounded-[2rem] hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                                        <div className={`w-12 h-12 rounded-2xl ${activity.bg} ${activity.color} flex items-center justify-center shrink-0`}>
                                            <activity.icon className="h-6 w-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#0f172a]">{activity.title}</h4>
                                            <p className="text-sm text-muted-foreground">{activity.desc}</p>
                                        </div>
                                        <span className="text-xs font-bold text-slate-400">{activity.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
