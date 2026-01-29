'use client';

import React from 'react';
import {
    LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { Car, Users, Calendar, DollarSign, TrendingUp } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Overview = ({ stats, bookings, notifications = [] }) => {
    // Generate chart data from bookings
    const dailyData = bookings.reduce((acc, curr) => {
        const date = new Date(curr.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const existing = acc.find(d => d.name === date);
        if (existing) {
            existing.rentals += 1;
            existing.revenue += curr.totalCost || 0;
        } else {
            acc.push({ name: date, rentals: 1, revenue: curr.totalCost || 0 });
        }
        return acc;
    }, []).slice(-7);

    const categoryData = stats.totalCars > 0 ? [
        { name: 'SUV', value: 40 },
        { name: 'Sedan', value: 30 },
        { name: 'Luxury', value: 20 },
        { name: 'Truck', value: 10 },
    ] : [];

    return (
        <div className="space-y-10">
            {/* ... stats grid remains same ... */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                {[
                    { label: 'Total Fleet', value: stats.totalCars, icon: Car, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Total Customers', value: stats.totalUsers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Active Rentals', value: stats.totalBookings, icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Revenue (MTD)', value: `$${stats.revenue}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Growth', value: '+12.5%', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white p-6 rounded-3xl border border-border shadow-sm hover:shadow-lg transition-all"
                    >
                        <div className={`w-12 h-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center mb-4`}>
                            <stat.icon className="h-6 w-6" />
                        </div>
                        <p className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className="text-2xl font-black text-[#0f172a]">{stat.value}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* ... other charts remain same ... */}
                <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tighter">Rentals Performance</h3>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                                <Line type="monotone" dataKey="rentals" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tighter">Revenue Analysis ($)</h3>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} />
                                <Bar dataKey="revenue" fill="#10b981" radius={[8, 8, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tighter">Usage by Category</h3>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* System Notifications */}
                <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tighter">System Notifications</h3>
                    <div className="space-y-6">
                        {notifications.length === 0 ? (
                            <div className="py-10 text-center text-muted-foreground italic text-sm">No new alerts</div>
                        ) : notifications.slice(0, 4).map((notif, i) => (
                            <div key={i} className={`flex items-start space-x-4 p-4 rounded-2xl ${!notif.isRead ? 'bg-primary/5 border border-primary/10' : 'bg-secondary/20'}`}>
                                <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${notif.type === 'danger' ? 'bg-red-500' : notif.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
                                    } ${!notif.isRead ? 'animate-pulse' : ''}`} />
                                <div>
                                    <p className="font-bold text-sm tracking-tight">{notif.title}</p>
                                    <p className="text-xs text-muted-foreground">{notif.message}</p>
                                    <p className="text-[10px] text-muted-foreground mt-1 opacity-60">
                                        {new Date(notif.createdAt).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Overview;
