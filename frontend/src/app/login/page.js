'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Car, Mail, Lock, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const LoginPage = () => {
    const { login } = useAuth();
    const { t } = useLanguage();
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login(email, password);
            router.push('/');
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            <div className="flex items-center justify-center p-8 bg-background order-2 lg:order-1">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full max-w-md"
                >
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold mb-2">{t('common.login')}</h2>
                        <p className="text-muted-foreground">Welcome back! Please enter your details.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-destructive/10 text-destructive p-4 rounded-lg text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="john@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between mb-2">
                                <label className="text-sm font-medium">Password</label>
                                <Link href="/forgot-password" title="Coming soon" className="text-xs text-primary hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-border rounded-lg focus:ring-2 focus:ring-primary outline-none transition-all"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-primary-dark transition-all shadow-lg hover:shadow-primary/25 flex items-center justify-center"
                        >
                            {loading ? <Loader2 className="h-5 w-5 animate-spin mr-2" /> : null}
                            {t('common.login')}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-muted-foreground">
                        Don't have an account?{' '}
                        <Link href="/register" className="text-primary font-semibold hover:underline">
                            {t('common.register')}
                        </Link>
                    </p>
                </motion.div>
            </div>

            <div className="hidden lg:block relative overflow-hidden bg-primary order-1 lg:order-2">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-primary opacity-90" />
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-12 text-white text-center">
                    <motion.div
                        animate={{
                            y: [0, -10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    >
                        <Car className="h-24 w-24 mb-8" />
                    </motion.div>
                    <h1 className="text-4xl font-bold mb-4">Good to see you again!</h1>
                    <p className="text-xl text-white/80 max-w-md">
                        The road is waiting for you. Log in to manage your bookings and find your next ride.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
