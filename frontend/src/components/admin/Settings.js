'use client';

import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { Save, Lock, Wallet, Bell, Shield, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const Settings = () => {
    const { user, login } = useAuth(); // We can use login to update the user in context if needed
    const { language, changeLanguage, t } = useLanguage();

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        password: '',
        confirmPassword: ''
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage(null);

        if (formData.password && formData.password !== formData.confirmPassword) {
            setMessage({ type: 'error', text: 'Passwords do not match' });
            setLoading(false);
            return;
        }

        try {
            const token = JSON.parse(localStorage.getItem('user')).token;
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            const { data } = await axios.put(`${API_URL}/users/profile`, {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password || undefined // Only send if set
            }, config);

            // Update local storage and context
            const userData = JSON.parse(localStorage.getItem('user'));
            userData.name = data.name;
            userData.email = data.email;
            userData.phone = data.phone;
            localStorage.setItem('user', JSON.stringify(userData));

            // Force reload to update context (simple way) or trigger context update if possible
            // For now, simple success message
            setMessage({ type: 'success', text: 'Profile updated successfully' });
            setFormData({ ...formData, password: '', confirmPassword: '' });
        } catch (error) {
            setMessage({ type: 'error', text: error.response?.data?.message || 'Update failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter">System Settings</h2>
                    <p className="text-muted-foreground">Configure your preferences and account security.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Settings */}
                <div className="lg:col-span-2 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-8 rounded-[2.5rem] border border-border shadow-sm"
                    >
                        <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center">
                            <Shield className="h-5 w-5 mr-2 text-primary" />
                            Security & Account
                        </h3>

                        {message && (
                            <div className={`p-4 rounded-xl mb-6 text-sm font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                {message.text}
                            </div>
                        )}

                        <form onSubmit={handleUpdateProfile} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-muted-foreground ml-1">Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold text-[#0f172a]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-muted-foreground ml-1">Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold text-[#0f172a]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase text-muted-foreground ml-1">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold text-[#0f172a]"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-border pt-6 mt-6">
                                <p className="text-sm font-bold text-muted-foreground mb-4 uppercase tracking-widest">Change Password</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase text-muted-foreground ml-1">New Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Leave blank to keep current"
                                            className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold text-[#0f172a]"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black uppercase text-muted-foreground ml-1">Confirm Password</label>
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            placeholder="Repeat new password"
                                            className="w-full bg-secondary/30 border border-border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary font-bold text-[#0f172a]"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center"
                                >
                                    {loading ? 'Saving...' : (
                                        <>
                                            <Save className="h-5 w-5 mr-2" />
                                            SAVE CHANGES
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>

                {/* Side Settings */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-white p-8 rounded-[2.5rem] border border-border shadow-sm"
                    >
                        <h3 className="text-xl font-black uppercase tracking-tighter mb-6 flex items-center">
                            <Globe className="h-5 w-5 mr-2 text-primary" />
                            Preferences
                        </h3>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-2xl">
                                <div>
                                    <p className="font-bold text-[#0f172a]">Language</p>
                                    <p className="text-xs text-muted-foreground">System display language</p>
                                </div>
                                <button
                                    onClick={() => changeLanguage(language === 'en' ? 'so' : 'en')}
                                    className="px-4 py-2 bg-white border border-border rounded-xl text-xs font-bold uppercase tracking-widest hover:border-primary transition-colors"
                                >
                                    {language === 'en' ? 'English' : 'Somali'}
                                </button>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-2xl">
                                <div>
                                    <p className="font-bold text-[#0f172a]">Notifications</p>
                                    <p className="text-xs text-muted-foreground">Email alerts</p>
                                </div>
                                <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                                    <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-secondary/20 rounded-2xl">
                                <div>
                                    <p className="font-bold text-[#0f172a]">Currency</p>
                                    <p className="text-xs text-muted-foreground">Default: USD ($)</p>
                                </div>
                                <Lock className="h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
