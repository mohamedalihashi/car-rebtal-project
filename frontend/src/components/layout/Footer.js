'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Car, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-[#0f172a] text-white pt-24 pb-12 overflow-hidden relative">
            {/* Abstract Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] -ml-48 -mb-48" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                                <Car className="text-white h-6 w-6" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter uppercase italic">
                                Husni<span className="text-primary italic-none not-italic">Rental Car</span>
                            </span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Experience the ultimate in luxury and convenience. From executive sedans to rugged off-roaders, we provide the perfect wheels for every journey.
                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 border border-white/10">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary/80">Navigation</h3>
                        <ul className="space-y-4">
                            {['Home', 'Fleet', 'Bookings', 'About Us', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-400 hover:text-white hover:translate-x-2 transition-all inline-block flex items-center">
                                        <div className="w-1.5 h-1.5 bg-primary/40 rounded-full mr-3 opacity-0 group-hover:opacity-100" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary/80">Get In Touch</h3>
                        <ul className="space-y-6">
                            <li className="flex items-start space-x-4">
                                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                                    <MapPin className="h-5 w-5 text-primary" />
                                </div>
                                <span className="text-gray-400">123 Luxury Drive, Mogadishu, Somalia</span>
                            </li>
                            <li className="flex items-start space-x-4">
                                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                                    <Phone className="h-5 w-5 text-primary" />
                                </div>
                                <span className="text-gray-400">+252 61 000 0000</span>
                            </li>
                            <li className="flex items-start space-x-4">
                                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <span className="text-gray-400">support@husniretnal.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary/80">Newsletter</h3>
                        <p className="text-gray-400 mb-6">Subscribe to get special offers and fleet updates.</p>
                        <form className="relative">
                            <input
                                type="email"
                                placeholder="Your email..."
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                            />
                            <button className="absolute right-2 top-2 bottom-2 bg-primary px-4 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-primary-dark transition-colors">
                                Join
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-gray-500 text-sm font-medium">
                        © 2026 Husni Rental Car. Inspired by Luxury. Built for Excellence.
                    </p>
                    <div className="flex space-x-8 text-gray-500 text-sm font-medium">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
