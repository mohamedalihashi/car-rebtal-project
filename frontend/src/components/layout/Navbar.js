'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X, Car, User, Globe, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { language, changeLanguage, t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);

    const toggleLang = () => {
        changeLanguage(language === 'en' ? 'so' : 'en');
    };

    const navLinks = [
        { name: t('common.cars'), href: '/cars' },
        { name: t('common.bookings'), href: '/bookings' },
    ];

    if (user?.role === 'admin' || user?.role === 'staff') {
        navLinks.push({ name: t('common.dashboard'), href: '/admin' });
    }

    return (
        <nav className="fixed top-0 w-full z-50 glass shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <Car className="h-8 w-8 text-primary" />
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                                HUSNI
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-foreground/80 hover:text-primary transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <button
                            onClick={toggleLang}
                            className="flex items-center space-x-1 text-foreground/80 hover:text-primary"
                        >
                            <Globe className="h-4 w-4" />
                            <span>{language === 'en' ? 'EN' : 'SO'}</span>
                        </button>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/profile" className="flex items-center space-x-1 text-foreground/80 hover:text-primary">
                                    <User className="h-4 w-4" />
                                    <span>{user.name}</span>
                                </Link>
                                <button
                                    onClick={logout}
                                    className="bg-destructive/10 text-destructive px-4 py-2 rounded-lg hover:bg-destructive/20 transition-colors"
                                >
                                    <LogOut className="h-4 w-4 inline mr-2" />
                                    {t('common.logout')}
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <Link href="/login" className="text-foreground/80 hover:text-primary">
                                    {t('common.login')}
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-primary text-white px-5 py-2 rounded-lg hover:bg-primary-dark transition-all shadow-md hover:shadow-lg"
                                >
                                    {t('common.register')}
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <button
                            onClick={toggleLang}
                            className="text-foreground/80"
                        >
                            {language === 'en' ? 'EN' : 'SO'}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-foreground hover:text-primary"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-border overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-4 text-base font-medium text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-md"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            {user ? (
                                <>
                                    <Link
                                        href="/profile"
                                        onClick={() => setIsOpen(false)}
                                        className="block px-3 py-4 text-base font-medium text-foreground/80 hover:text-primary hover:bg-secondary/50 rounded-md"
                                    >
                                        {user.name}
                                    </Link>
                                    <button
                                        onClick={() => { logout(); setIsOpen(false); }}
                                        className="block w-full text-left px-3 py-4 text-base font-medium text-destructive hover:bg-destructive/10 rounded-md"
                                    >
                                        {t('common.logout')}
                                    </button>
                                </>
                            ) : (
                                <div className="pt-4 space-y-2">
                                    <Link
                                        href="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full text-center py-3 text-foreground/80 border border-border rounded-lg"
                                    >
                                        {t('common.login')}
                                    </Link>
                                    <Link
                                        href="/register"
                                        onClick={() => setIsOpen(false)}
                                        className="block w-full text-center py-3 bg-primary text-white rounded-lg"
                                    >
                                        {t('common.register')}
                                    </Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
