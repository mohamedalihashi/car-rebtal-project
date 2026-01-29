'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useLanguage } from '@/context/LanguageContext';
import axios from 'axios';
import { Search, Filter, Car as CarIcon, Battery, Fuel, Settings, User } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const CarsPage = () => {
    const { t } = useLanguage();
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        category: '',
        brand: '',
    });

    useEffect(() => {
        fetchCars();
    }, [filters]);

    const fetchCars = async () => {
        setLoading(true);
        try {
            const query = new URLSearchParams(filters).toString();
            const { data } = await axios.get(`${API_URL}/cars?${query}`);
            setCars(data);
        } catch (error) {
            console.error('Error fetching cars:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-secondary/10">
            <Navbar />

            <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{t('common.cars')}</h1>
                        <p className="text-muted-foreground">Browse our wide range of premium vehicles</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder={t('common.search')}
                                className="pl-10 pr-4 py-2 bg-card border border-border rounded-lg outline-none focus:ring-2 focus:ring-primary w-full md:w-64"
                            />
                        </div>

                        <select
                            className="bg-card border border-border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-primary"
                            value={filters.category}
                            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                        >
                            <option value="">All Categories</option>
                            <option value="SUV">SUV</option>
                            <option value="Sedan">Sedan</option>
                            <option value="Truck">Truck</option>
                            <option value="Luxury">Luxury</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                            <div key={n} className="h-[400px] bg-card/50 rounded-2xl animate-pulse border border-border" />
                        ))}
                    </div>
                ) : cars.length === 0 ? (
                    <div className="text-center py-20 bg-card rounded-2xl border border-border">
                        <CarIcon className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-semibold">No cars found</h3>
                        <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {cars.map((car, idx) => (
                            <motion.div
                                key={car._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all group"
                            >
                                <div className="relative h-56 bg-secondary/50 overflow-hidden">
                                    {car.images?.[0] ? (
                                        <img
                                            src={car.images[0]}
                                            alt={car.model}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <CarIcon className="h-12 w-12 text-muted-foreground/30" />
                                        </div>
                                    )}
                                    <div className="absolute top-4 left-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${car.status === 'available' ? 'bg-green-100 text-green-700' :
                                                car.status === 'rented' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {car.status}
                                        </span>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="text-sm font-medium text-primary uppercase">{car.brand}</span>
                                            <h3 className="text-xl font-bold">{car.model}</h3>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-2xl font-bold text-primary">${car.dailyPrice}</span>
                                            <p className="text-xs text-muted-foreground">{t('cars.daily_rate')}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 py-4 border-y border-border my-4">
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <User className="h-4 w-4 mr-2" />
                                            4 Seats
                                        </div>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <Settings className="h-4 w-4 mr-2" />
                                            {car.transmission || 'Auto'}
                                        </div>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <Fuel className="h-4 w-4 mr-2" />
                                            {car.fuelType || 'Petrol'}
                                        </div>
                                        <div className="flex items-center text-sm text-muted-foreground">
                                            <Battery className="h-4 w-4 mr-2" />
                                            Hybrid
                                        </div>
                                    </div>

                                    <Link
                                        href={`/cars/${car._id}`}
                                        className="block w-full text-center py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-colors shadow-md hover:shadow-primary/20"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CarsPage;
