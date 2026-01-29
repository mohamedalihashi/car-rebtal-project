'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Settings, CheckCircle, Clock, Hammer, DollarSign, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const MaintenanceManagement = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchRecords();
    }, []);

    const fetchRecords = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const { data } = await axios.get(`${API_URL}/maintenance`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRecords(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const markCompleted = async (id) => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.put(`${API_URL}/maintenance/${id}`, { status: 'Completed' }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setRecords(records.map(r => r._id === id ? { ...r, status: 'Completed' } : r));
        } catch (error) {
            alert('Update failed');
        }
    };

    return (
        <div className="space-y-10">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Maintenance & Service</h2>
                    <p className="text-muted-foreground">Monitor car health, schedule repairs, and track servicing costs.</p>
                </div>
                <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center">
                    <Clock className="h-5 w-5 text-amber-600 mr-3 animate-pulse" />
                    <span className="text-sm font-bold text-amber-700">3 Cars Waiting for Service</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    [1, 2, 3].map(n => <div key={n} className="h-64 bg-white rounded-3xl animate-pulse border border-border"></div>)
                ) : records.length === 0 ? (
                    <div className="col-span-full py-20 bg-white rounded-3xl border border-border text-center flex flex-col items-center">
                        <Hammer className="h-12 w-12 text-muted-foreground/30 mb-4" />
                        <p className="font-bold text-muted-foreground uppercase tracking-widest text-xs">No maintenance records found</p>
                    </div>
                ) : records.map((record, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        key={record._id}
                        className="bg-white rounded-3xl border border-border shadow-sm p-6 relative overflow-hidden"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-4 bg-primary/10 text-primary rounded-2xl">
                                <Hammer className="h-6 w-6" />
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${record.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-rose-100 text-rose-700'
                                }`}>
                                {record.status}
                            </span>
                        </div>

                        <div className="mb-6">
                            <h3 className="font-black text-[#0f172a] text-lg uppercase tracking-tight">{record.car?.brand} {record.car?.model}</h3>
                            <p className="text-sm text-muted-foreground line-clamp-2">{record.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-3 bg-secondary/20 rounded-xl">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-1">Total Cost</p>
                                <p className="text-lg font-black text-[#0f172a]">${record.cost}</p>
                            </div>
                            <div className="p-3 bg-secondary/20 rounded-xl">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider mb-1">Scheduled Date</p>
                                <p className="text-xs font-bold text-[#0f172a]">{new Date(record.date).toLocaleDateString()}</p>
                            </div>
                        </div>

                        {record.status !== 'Completed' && (
                            <button
                                onClick={() => markCompleted(record._id)}
                                className="w-full py-3 bg-primary text-white rounded-xl font-bold flex items-center justify-center hover:shadow-lg hover:shadow-primary/20 transition-all active:scale-95"
                            >
                                <CheckCircle className="h-4 w-4 mr-2" /> Mark as Fixed
                            </button>
                        )}
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MaintenanceManagement;
