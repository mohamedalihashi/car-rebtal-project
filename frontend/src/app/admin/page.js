'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';
import {
    Users, Car, Calendar, DollarSign, TrendingUp, Plus,
    Settings as SettingsIcon, CheckCircle, XCircle, Clock, LayoutDashboard,
    LogOut, Globe, Menu, X, ChevronRight, BarChart3, Search,
    MoreVertical, Hammer, FileText, Bell, Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Subcomponents
import Overview from '@/components/admin/Overview';
import CarManagement from '@/components/admin/CarManagement';
import BookingManagement from '@/components/admin/BookingManagement';
import MaintenanceManagement from '@/components/admin/MaintenanceManagement';
import Reports from '@/components/admin/Reports';
import Settings from '@/components/admin/Settings';



const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const AdminPage = () => {
    const { user, logout } = useAuth();
    const { language, changeLanguage, t } = useLanguage();
    const router = useRouter();

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({
        totalCars: 0,
        totalUsers: 0,
        totalBookings: 0,
        revenue: 0,
    });
    const [bookings, setBookings] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [showNotifPanel, setShowNotifPanel] = useState(false);
    const [loading, setLoading] = useState(true);
    const notifRef = useRef(null);

    useEffect(() => {
        if (!user || (user.role !== 'admin' && user.role !== 'staff')) {
            router.push('/');
            return;
        }
        fetchDashboardData();
        fetchNotifications();

        // Refresh notifications every 60 seconds
        const timer = setInterval(fetchNotifications, 60000);
        return () => clearInterval(timer);
    }, [user]);

    // Close notifications on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notifRef.current && !notifRef.current.contains(event.target)) {
                setShowNotifPanel(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const fetchDashboardData = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const headers = { Authorization: `Bearer ${token}` };

            const [carsRes, usersRes, bookingsRes] = await Promise.all([
                axios.get(`${API_URL}/cars`, { headers }),
                axios.get(`${API_URL}/users`, { headers }),
                axios.get(`${API_URL}/bookings`, { headers }),
            ]);

            const allBookings = bookingsRes.data || [];
            const revenue = allBookings.reduce((acc, curr) =>
                (curr.status === 'Confirmed' || curr.status === 'Completed' ? acc + (curr.totalCost || 0) : acc), 0
            );

            setStats({
                totalCars: carsRes.data?.length || 0,
                totalUsers: usersRes.data?.length || 0,
                totalBookings: allBookings.filter(b => b.status === 'Pending' || b.status === 'Confirmed').length,
                revenue,
            });
            setBookings(allBookings);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchNotifications = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const { data } = await axios.get(`${API_URL}/notifications`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(data);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const markNotificationAsRead = async (id) => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.put(`${API_URL}/notifications/${id}/read`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
        } catch (error) {
            console.error(error);
        }
    };

    const markAllAsRead = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.put(`${API_URL}/notifications/readall`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotifications(notifications.map(n => ({ ...n, isRead: true })));
        } catch (error) {
            console.error(error);
        }
    };

    const unreadCount = notifications.filter(n => !n.isRead).length;

    const navItems = [
        { id: 'overview', label: t('admin.overview'), icon: LayoutDashboard },
        { id: 'fleet', label: t('admin.fleet'), icon: Car },
        { id: 'bookings', label: t('admin.bookings'), icon: Calendar },
        { id: 'maintenance', label: t('admin.maintenance'), icon: Hammer },
        { id: 'reports', label: t('admin.reports'), icon: FileText },
        { id: 'settings', label: t('admin.settings'), icon: SettingsIcon },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'overview': return <Overview stats={stats} bookings={bookings} notifications={notifications} />;

            case 'fleet': return <CarManagement />;
            case 'bookings': return <BookingManagement />;
            case 'maintenance': return <MaintenanceManagement />;
            case 'reports': return <Reports />;
            case 'settings': return <Settings />;
            default: return <div className="text-center py-20 font-bold uppercase tracking-widest text-muted-foreground">Section coming soon</div>;
        }
    };

    if (loading) return (
        <div className="h-screen w-full flex items-center justify-center bg-[#f8fafc]">
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
                <Plus className="h-12 w-12 text-primary" />
            </motion.div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Sidebar */}
            <motion.aside
                initial={false}
                animate={{ width: isSidebarOpen ? 280 : 80 }}
                className="fixed left-0 top-0 h-full bg-[#0f172a] text-white z-50 overflow-hidden hidden lg:flex flex-col border-r border-white/5"
            >
                <div className="p-6 flex items-center space-x-3 mb-8">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                        <Car className="text-white h-6 w-6" />
                    </div>
                    {isSidebarOpen && (
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-primary">
                            ControlCenter
                        </span>
                    )}
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center p-3 rounded-xl transition-all group ${activeTab === item.id
                                ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            <item.icon className={`h-5 w-5 ${activeTab === item.id ? 'text-white' : 'group-hover:text-primary transition-colors'}`} />
                            {isSidebarOpen && <span className="ml-3 font-medium">{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 mt-auto space-y-2">
                    <button
                        onClick={() => changeLanguage(language === 'en' ? 'so' : 'en')}
                        className="w-full flex items-center p-3 text-white/60 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                    >
                        <Globe className="h-5 w-5" />
                        {isSidebarOpen && <span className="ml-3 font-medium">{t('admin.lang_toggle')}</span>}
                    </button>
                    <button
                        onClick={logout}
                        className="w-full flex items-center p-3 text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-xl transition-all"
                    >
                        <LogOut className="h-5 w-5" />
                        {isSidebarOpen && <span className="ml-3 font-medium">{t('admin.logout')}</span>}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <main className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'}`}>
                {/* Header */}
                <header className="h-20 bg-white border-b border-border sticky top-0 z-40 px-8 flex items-center justify-between shadow-sm">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 hover:bg-secondary rounded-lg hidden lg:block"
                        >
                            {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                        <h2 className="text-xl font-black text-[#0f172a] uppercase tracking-tighter">{activeTab}</h2>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="relative" ref={notifRef}>
                            <button
                                onClick={() => setShowNotifPanel(!showNotifPanel)}
                                className="relative p-2 text-muted-foreground hover:bg-secondary rounded-xl transition-all"
                            >
                                <Bell className="h-6 w-6" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-2 right-2 w-4 h-4 bg-rose-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                                        {unreadCount}
                                    </span>
                                )}
                            </button>

                            <AnimatePresence>
                                {showNotifPanel && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        className="absolute right-0 mt-4 w-96 bg-white rounded-3xl shadow-2xl border border-border overflow-hidden z-[100]"
                                    >
                                        <div className="p-6 border-b border-border flex justify-between items-center">
                                            <h3 className="font-black text-lg uppercase tracking-tighter">Notifications</h3>
                                            {unreadCount > 0 && (
                                                <button
                                                    onClick={markAllAsRead}
                                                    className="text-xs font-bold text-primary hover:underline"
                                                >
                                                    Mark all as read
                                                </button>
                                            )}
                                        </div>
                                        <div className="max-h-[400px] overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-10 text-center text-muted-foreground">
                                                    <Bell className="h-8 w-8 mx-auto mb-4 opacity-20" />
                                                    <p className="text-sm font-bold">No notifications yet</p>
                                                </div>
                                            ) : (
                                                notifications.map((n) => (
                                                    <div
                                                        key={n._id}
                                                        onClick={() => {
                                                            markNotificationAsRead(n._id);
                                                            if (n.link) {
                                                                const tab = n.link.split('/').pop();
                                                                if (['bookings', 'maintenance'].includes(tab)) setActiveTab(tab);
                                                            }
                                                        }}
                                                        className={`p-6 border-b border-border cursor-pointer transition-colors hover:bg-secondary/20 flex gap-4 ${!n.isRead ? 'bg-blue-50/30' : ''}`}
                                                    >
                                                        <div className={`w-2 h-2 rounded-full shrink-0 mt-2 ${n.type === 'danger' ? 'bg-red-500' : n.type === 'warning' ? 'bg-amber-500' : 'bg-primary'
                                                            } ${n.isRead ? 'opacity-0' : 'animate-pulse'}`} />
                                                        <div className="flex-1">
                                                            <div className="flex justify-between items-start">
                                                                <p className="font-bold text-sm text-[#0f172a] mb-1">{n.title}</p>
                                                                <span className="text-[10px] text-muted-foreground whitespace-nowrap ml-2">
                                                                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                                </span>
                                                            </div>
                                                            <p className="text-xs text-muted-foreground leading-relaxed">{n.message}</p>
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                        <div className="p-4 bg-secondary/10 text-center">
                                            <button className="text-[10px] font-black uppercase text-muted-foreground tracking-widest hover:text-primary transition-colors">
                                                View all system alerts
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link href="/profile" className="flex items-center space-x-3 border-l border-border pl-6 group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-black uppercase text-[#0f172a] group-hover:text-primary transition-colors">{user?.name}</p>
                                <p className="text-[10px] font-bold text-primary uppercase">{user?.role}</p>
                            </div>
                            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-black border border-primary/20 group-hover:bg-primary group-hover:text-white transition-all">
                                {user?.name?.charAt(0)}
                            </div>
                        </Link>
                    </div>
                </header>

                <div className="p-8 max-w-[1600px] mx-auto min-h-[calc(100vh-80px)]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            {renderContent()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default AdminPage;
