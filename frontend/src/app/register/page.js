'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Car, Mail, Lock, User, Phone, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const RegisterPage = () => {
    const { register } = useAuth();
    const { t } = useLanguage();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        phone: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await register(formData.name, formData.email, formData.password, formData.phone);
            router.push('/');
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            <div className="hidden lg:block relative overflow-hidden bg-primary">
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-900 opacity-90" />
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-white">
                    <Car className="h-24 w-24 mb-8" />
                    <h1 className="text-4xl font-bold mb-4 text-center">Join Our Community</h1>
                    <p className="text-xl text-white/80 text-center max-w-md">
                        Start your journey with us today and access a wide range of premium vehicles.
                    </p>
                </div>
            </div>

            <div className="flex items-center justify-center p-8 bg-background">
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold mb-2">{t('common.register')}</h2>
                        <p className="text-muted-foreground">Create your account to start booking</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-destructive/10 text-destructive p-4 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium mb-2">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="text"
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="+252 ..."
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all shadow-lg hover:shadow-primary/25 flex items-center justify-center"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : null}
                            {t('common.register')}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-muted-foreground">
                        Already have an account?{' '}
                        <Link href="/login" className="text-primary font-semibold hover:underline">
                            {t('common.login')}
                        </Link>
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default RegisterPage;
