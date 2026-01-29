'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CheckCircle, XCircle, Calendar, Eye, Search, Filter, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const BookingManagement = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const { data } = await axios.get(`${API_URL}/bookings`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookings(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.put(`${API_URL}/bookings/${id}/status`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            // Update local state immediately
            setBookings(prevBookings => prevBookings.map(b => b._id === id ? { ...b, status } : b));
            const message = status === 'Confirmed' ? 'Booking accepted!' : 'Booking rejected.';
            alert(message);
        } catch (error) {
            console.error('Error updating status:', error);
            alert('Failed to update status. Please try again.');
        }
    };

    const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter);

    return (
        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
            <div className="p-8 border-b border-border flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-[#0f172a]">Reservations & Bookings</h2>
                    <p className="text-muted-foreground text-sm">Review, approve, and manage all customer car rental requests.</p>
                </div>
                <div className="flex bg-secondary/50 p-1 rounded-2xl border border-border">
                    {['All', 'Pending', 'Confirmed', 'Cancelled'].map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${filter === f ? 'bg-white text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {f.toUpperCase()}
                        </button>
                    ))}
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-secondary/20 text-xs font-black uppercase tracking-widest text-[#64748b]">
                        <tr>
                            <th className="px-8 py-5">Order Info</th>
                            <th className="px-8 py-5">Customer</th>
                            <th className="px-8 py-5">Identity</th>
                            <th className="px-8 py-5">Car Booked</th>
                            <th className="px-8 py-5">Duration</th>
                            <th className="px-8 py-5 text-center">Status</th>
                            <th className="px-8 py-5 text-right">Invoice</th>
                            <th className="px-8 py-5 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                        {loading ? (
                            [1, 2, 3].map(n => <tr key={n}><td colSpan="8" className="px-8 py-10 animate-pulse bg-muted/5"></td></tr>)
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan="8" className="px-8 py-20 text-center text-muted-foreground font-bold">No data found in this category</td></tr>
                        ) : filtered.map((b, i) => (
                            <motion.tr
                                key={b._id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="hover:bg-blue-50/30 transition-colors"
                            >
                                <td className="px-8 py-6">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">ID: #{b._id.slice(-6)}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(b.createdAt).toLocaleDateString()}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="font-bold text-sm text-[#0f172a]">{b.user?.name || 'Deleted'}</p>
                                    <p className="text-[10px] uppercase font-bold text-muted-foreground">{b.user?.email}</p>
                                </td>
                                <td className="px-8 py-6">
                                    {b.identityDocument ? (
                                        <a
                                            href={`${API_URL.replace('/api', '')}${b.identityDocument}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors"
                                        >
                                            View ID <Eye className="h-3 w-3 ml-2" />
                                        </a>
                                    ) : (
                                        <span className="text-xs text-muted-foreground italic">Not provided</span>
                                    )}
                                </td>
                                <td className="px-8 py-6">
                                    <p className="font-bold text-sm text-primary">{b.car?.brand} {b.car?.model}</p>
                                    <p className="text-[10px] uppercase font-black text-muted-foreground">{b.car?.plateNumber}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="text-xs font-bold">{new Date(b.startDate).toLocaleDateString()}</p>
                                    <p className="text-[10px] text-muted-foreground font-medium">to {new Date(b.endDate).toLocaleDateString()}</p>
                                </td>
                                <td className="px-8 py-6 text-center">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${b.status === 'Confirmed' ? 'text-emerald-600 bg-emerald-50' :
                                        b.status === 'Pending' ? 'text-amber-600 bg-amber-50' : 'text-rose-600 bg-rose-50'
                                        }`}>
                                        <span className={`w-1 h-1 rounded-full mr-1.5 ${b.status === 'Confirmed' ? 'bg-emerald-500' :
                                            b.status === 'Pending' ? 'bg-amber-500' : 'bg-rose-500'
                                            } animate-pulse`}></span>
                                        {b.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 text-right font-black text-lg text-[#0f172a]">${b.totalCost}</td>
                                <td className="px-8 py-6 text-center">
                                    <div className="flex justify-center space-x-2">
                                        {b.status === 'Pending' && (
                                            <>
                                                <button onClick={() => updateStatus(b._id, 'Confirmed')} className="p-2 bg-emerald-500 text-white rounded-xl shadow-md shadow-emerald-500/10 hover:bg-emerald-600 transition-all">
                                                    <CheckCircle className="h-4 w-4" />
                                                </button>
                                                <button onClick={() => updateStatus(b._id, 'Cancelled')} className="p-2 bg-rose-500 text-white rounded-xl shadow-md shadow-rose-500/10 hover:bg-rose-600 transition-all">
                                                    <XCircle className="h-4 w-4" />
                                                </button>
                                            </>
                                        )}
                                        <button className="p-2 text-muted-foreground hover:bg-secondary rounded-lg transition-colors">
                                            <Eye className="h-4 w-4" />
                                        </button>
                                        {b.status === 'Confirmed' && (
                                            <button
                                                onClick={() => window.open(`/receipt/${b._id}`, '_blank')}
                                                className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                                            >
                                                <Printer className="h-4 w-4" />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BookingManagement;
