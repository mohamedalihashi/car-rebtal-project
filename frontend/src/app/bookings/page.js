'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Calendar, Car, CreditCard, Clock, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const BookingsPage = () => {
    const { t } = useLanguage();
    const { user } = useAuth();
    const router = useRouter();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            router.push('/login');
            return;
        }
        fetchMyBookings();
    }, [user]);

    const fetchMyBookings = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const { data } = await axios.get(`${API_URL}/bookings/mybookings`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBookings(data);
        } catch (error) {
            console.error('Error fetching bookings:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Confirmed': return 'text-green-600 bg-green-50 border-green-200';
            case 'Pending': return 'text-amber-600 bg-amber-50 border-amber-200';
            case 'Cancelled': return 'text-red-600 bg-red-50 border-red-200';
            case 'Completed': return 'text-blue-600 bg-blue-50 border-blue-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Confirmed': return <CheckCircle2 className="h-4 w-4" />;
            case 'Pending': return <Clock className="h-4 w-4" />;
            case 'Cancelled': return <XCircle className="h-4 w-4" />;
            case 'Completed': return <CheckCircle2 className="h-4 w-4" />;
            default: return <AlertCircle className="h-4 w-4" />;
        }
    };

    return (
        <div className="min-h-screen bg-secondary/5">
            <Navbar />

            <div className="pt-24 pb-12 px-4 max-w-5xl mx-auto">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold mb-2">{t('common.bookings')}</h1>
                    <p className="text-muted-foreground">Manage your reservations and rental history</p>
                </div>

                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(n => <div key={n} className="h-32 bg-card rounded-2xl animate-pulse border border-border" />)}
                    </div>
                ) : bookings.length === 0 ? (
                    <div className="text-center py-20 bg-card rounded-3xl border border-border shadow-sm">
                        <Calendar className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-xl font-bold mb-2">No bookings yet</h3>
                        <p className="text-muted-foreground mb-8">You haven't made any reservations. Explore our fleet to find your next car.</p>
                        <button
                            onClick={() => router.push('/cars')}
                            className="px-8 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-all"
                        >
                            Browse Cars
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((booking, idx) => (
                            <motion.div
                                key={booking._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-card rounded-2xl border border-border flex flex-col md:flex-row overflow-hidden shadow-sm hover:shadow-md transition-all group"
                            >
                                <div className="w-full md:w-64 h-48 md:h-auto bg-secondary relative">
                                    {booking.car?.images?.[0] ? (
                                        <img src={booking.car.images[0]} alt={booking.car?.model} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-muted-foreground/20">
                                            <Car className="h-12 w-12" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 p-6 flex flex-col justify-between">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">{booking.car?.brand} {booking.car?.model}</h3>
                                            <div className="flex items-center text-sm text-muted-foreground space-x-4">
                                                <span className="flex items-center"><Calendar className="h-3 w-3 mr-1" /> {format(new Date(booking.startDate), 'MMM d, yyyy')} - {format(new Date(booking.endDate), 'MMM d, yyyy')}</span>
                                            </div>
                                        </div>
                                        <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}>
                                            {getStatusIcon(booking.status)}
                                            <span className="uppercase">{booking.status}</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-4 border-t border-border">
                                        <div>
                                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Total Cost</p>
                                            <p className="text-lg font-bold text-primary">${booking.totalCost}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Payment</p>
                                            <p className="text-sm font-semibold">{booking.paymentStatus || 'Unpaid'}</p>
                                        </div>
                                        <div className="hidden sm:block">
                                            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mb-1">Type</p>
                                            <p className="text-sm font-semibold capitalize">{booking.rentalType || 'Daily'}</p>
                                        </div>
                                    </div>

                                    <div className="flex space-x-3 pt-4 border-t border-border mt-auto">
                                        <button
                                            onClick={() => router.push(`/cars/${booking.car?._id}`)}
                                            className="px-4 py-2 border border-border rounded-lg text-sm font-semibold hover:bg-secondary transition-colors"
                                        >
                                            View Car
                                        </button>
                                        {booking.status === 'Pending' && (
                                            <button className="px-4 py-2 bg-destructive/10 text-destructive rounded-lg text-sm font-semibold hover:bg-destructive/20 transition-colors">
                                                Cancel Booking
                                            </button>
                                        )}
                                        {booking.status === 'Confirmed' && (
                                            <button
                                                onClick={() => window.open(`/receipt/${booking._id}`, '_blank')}
                                                className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center"
                                            >
                                                Download Invoice
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingsPage;
