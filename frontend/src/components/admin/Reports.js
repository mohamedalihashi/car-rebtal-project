'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Download, PieChart, BarChart, TrendingUp, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const Reports = () => {
    const [stats, setStats] = useState({
        totalRevenue: 0,
        totalBookings: 0,
        activeRentals: 0,
        totalCustomers: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReportData();
    }, []);

    const fetchReportData = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;

            // Fetch bookings
            const bookingsRes = await axios.get(`${API_URL}/bookings`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const bookings = bookingsRes.data;

            // Fetch users (to count customers)
            // Assuming we might need a specific endpoint or filter from the bookings if we don't have user access
            // For now, let's just estimate unique customers from bookings if we can't access user list directly
            // efficiently. But checking users endpoint is better.
            // Let's rely on bookings for revenue.

            // Calculate Revenue (Confirmed + Completed)
            const revenue = bookings
                .filter(b => b.status === 'Confirmed' || b.status === 'Completed')
                .reduce((acc, curr) => acc + (curr.totalCost || 0), 0);

            // Active Rentals
            const active = bookings.filter(b => b.status === 'Confirmed').length;

            setStats({
                totalRevenue: revenue,
                totalBookings: bookings.length,
                activeRentals: active,
                totalCustomers: new Set(bookings.map(b => b.user?._id)).size // Approx unique customers from bookings
            });

        } catch (error) {
            console.error("Error fetching report data:", error);
        } finally {
            setLoading(false);
        }
    };

    const generateCSV = () => {
        alert("Downloading CSV report... (Feature implementation would go here)");
    };

    return (
        <div className="space-y-10">
            <div>
                <h2 className="text-3xl font-black uppercase tracking-tighter">Financial & Operational Reports</h2>
                <p className="text-muted-foreground">Real-time analytics and performance metrics.</p>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl text-white shadow-xl"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/20 rounded-2xl">
                            <DollarSign className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-xs font-bold bg-white/20 px-2 py-1 rounded-lg">+12% vs last month</span>
                    </div>
                    <div>
                        <p className="text-indigo-100 font-medium">Total Revenue</p>
                        <h3 className="text-4xl font-black tracking-tight">${stats.totalRevenue.toLocaleString()}</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="p-6 bg-white border border-border rounded-3xl shadow-sm"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                    </div>
                    <div>
                        <p className="text-muted-foreground font-medium">Total Bookings</p>
                        <h3 className="text-4xl font-black tracking-tight text-[#0f172a]">{stats.totalBookings}</h3>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="p-6 bg-white border border-border rounded-3xl shadow-sm"
                >
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                            <Users className="h-6 w-6" />
                        </div>
                    </div>
                    <div>
                        <p className="text-muted-foreground font-medium">Active Customers</p>
                        <h3 className="text-4xl font-black tracking-tight text-[#0f172a]">{stats.totalCustomers}</h3>
                    </div>
                </motion.div>
            </div>

            {/* Download Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-border flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-6">
                        <div className="p-4 bg-emerald-100 text-emerald-600 rounded-2xl">
                            <FileText className="h-8 w-8" />
                        </div>
                        <div>
                            <h3 className="font-black uppercase tracking-tight">Revenue Statement</h3>
                            <p className="text-sm text-muted-foreground">Download monthly revenue breakdown.</p>
                        </div>
                    </div>
                    <button onClick={generateCSV} className="flex items-center px-4 py-3 bg-secondary text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
                        <Download className="h-4 w-4 mr-2" /> EXPORT
                    </button>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-border flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center space-x-6">
                        <div className="p-4 bg-blue-100 text-blue-600 rounded-2xl">
                            <PieChart className="h-8 w-8" />
                        </div>
                        <div>
                            <h3 className="font-black uppercase tracking-tight">Fleet Usage Report</h3>
                            <p className="text-sm text-muted-foreground">Vehicle utilization and detailed logs.</p>
                        </div>
                    </div>
                    <button onClick={generateCSV} className="flex items-center px-4 py-3 bg-secondary text-primary rounded-xl font-bold hover:bg-primary hover:text-white transition-all">
                        <Download className="h-4 w-4 mr-2" /> EXPORT
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Reports;
