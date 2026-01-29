'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Car as CarIcon, Loader2, DollarSign, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const CarManagement = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchCars();
    }, []);

    const fetchCars = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/cars`);
            setCars(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteCar = async (id) => {
        if (!window.confirm('Remove this car from fleet?')) return;
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.delete(`${API_URL}/cars/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCars(cars.filter(c => c._id !== id));
        } catch (error) {
            alert('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-3xl font-black uppercase tracking-tighter">Fleet Management</h2>
                    <p className="text-muted-foreground">Manage your vehicle inventory, pricing and availability.</p>
                </div>
                <button
                    onClick={() => router.push('/admin/cars/add')}
                    className="flex items-center px-6 py-4 bg-primary text-white rounded-2xl font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
                >
                    <Plus className="h-5 w-5 mr-2" /> ADD NEW VEHICLE
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    [1, 2, 3].map(n => <div key={n} className="h-64 bg-white rounded-3xl animate-pulse border border-border"></div>)
                ) : cars.map((car, i) => (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.05 }}
                        key={car._id}
                        className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden group"
                    >
                        <div className="relative h-48 bg-secondary/20">
                            {car.images?.[0] ? (
                                <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center"><CarIcon className="h-12 w-12 text-muted-foreground/20" /></div>
                            )}
                            <div className="absolute top-4 left-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${car.status === 'available' ? 'bg-green-100 text-green-700' :
                                        car.status === 'rented' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {car.status}
                                </span>
                            </div>
                            <div className="absolute top-4 right-4 flex space-x-2">
                                <button className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-blue-600 hover:bg-blue-600 hover:text-white shadow-sm transition-all">
                                    <Edit className="h-4 w-4" />
                                </button>
                                <button onClick={() => deleteCar(car._id)} className="p-2 bg-white/90 backdrop-blur-md rounded-xl text-rose-600 hover:bg-rose-600 hover:text-white shadow-sm transition-all">
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <p className="text-xs font-bold text-primary uppercase">{car.brand}</p>
                                    <h3 className="text-lg font-black text-[#0f172a]">{car.model}</h3>
                                </div>
                                <div className="text-right">
                                    <p className="text-xl font-black text-primary">${car.dailyPrice}</p>
                                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Daily Rate</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="flex items-center text-xs text-muted-foreground bg-secondary/30 p-2 rounded-lg">
                                    <Tag className="h-3 w-3 mr-2" /> {car.category}
                                </div>
                                <div className="flex items-center text-xs text-muted-foreground bg-secondary/30 p-2 rounded-lg">
                                    <DollarSign className="h-3 w-3 mr-2" /> ${car.hourlyPrice}/hr
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default CarManagement;
