'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useLanguage } from '@/context/LanguageContext';
import { useAuth } from '@/context/AuthContext';
import { useParams, useRouter } from 'next/navigation';
import axios from 'axios';
import { ChevronLeft, Calendar, ShieldCheck, Info, CheckCircle2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const CarDetailsPage = () => {
    const { id } = useParams();
    const { t } = useLanguage();
    const { user } = useAuth();
    const router = useRouter();

    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [identityDoc, setIdentityDoc] = useState(null);

    useEffect(() => {
        fetchCar();
    }, [id]);

    const fetchCar = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/cars/${id}`);
            setCar(data);
        } catch (error) {
            console.error('Error fetching car:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!user) {
            router.push('/login');
            return;
        }

        if (!startDate || !endDate) {
            alert('Please select dates');
            return;
        }

        if (!identityDoc) {
            alert('Please upload your Identity Document (Passport or ID Card)');
            return;
        }

        setBookingLoading(true);
        try {
            // 1. Upload Identity Document
            const formData = new FormData();
            formData.append('image', identityDoc);

            const uploadRes = await axios.post(`${API_URL}/upload`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            const identityDocUrl = uploadRes.data;

            // 2. Create Booking
            const start = new Date(startDate);
            const end = new Date(endDate);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;
            const totalCost = days * car.dailyPrice;

            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;

            await axios.post(`${API_URL}/bookings`, {
                carId: id,
                startDate,
                endDate,
                totalCost,
                rentalType: 'daily',
                identityDocument: identityDocUrl,
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert('Booking request sent successfully!');
            router.push('/bookings');
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || 'Booking failed');
        } finally {
            setBookingLoading(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin h-10 w-10 text-primary" /></div>;
    if (!car) return <div className="min-h-screen flex items-center justify-center">Car not found</div>;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
                <Link href="/cars" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Back to cars
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left: Images & Info */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-3xl overflow-hidden bg-secondary aspect-video relative shadow-2xl"
                        >
                            {car.images?.[0] ? (
                                <img src={car.images[0]} alt={car.model} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <Info className="h-20 w-20 text-muted-foreground/20" />
                                </div>
                            )}
                        </motion.div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('cars.specifications')}</h2>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {[
                                    { label: 'Brand', value: car.brand },
                                    { label: 'Year', value: car.year },
                                    { label: 'Category', value: car.category },
                                    { label: 'Transmission', value: car.transmission || 'Automatic' },
                                    { label: 'Fuel', value: car.fuelType || 'Petrol' },
                                    { label: 'Mileage', value: `${car.mileage || 0} km` }
                                ].map((spec, i) => (
                                    <div key={i} className="p-4 bg-secondary/30 rounded-2xl border border-border">
                                        <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider font-bold">{spec.label}</p>
                                        <p className="font-semibold">{spec.value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold mb-4">{t('cars.features')}</h2>
                            <div className="flex flex-wrap gap-3">
                                {(car.features?.length > 0 ? car.features : ['GPS Navigation', 'Backup Camera', 'Bluetooth', 'Heated Seats', 'Child Seat Support']).map((feat, i) => (
                                    <span key={i} className="flex items-center px-4 py-2 bg-green-500/10 text-green-600 rounded-full text-sm font-medium border border-green-500/20">
                                        <CheckCircle2 className="h-4 w-4 mr-2" />
                                        {feat}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Booking Form */}
                    <div className="lg:sticky lg:top-24 h-fit">
                        <div className="bg-card border border-border rounded-3xl p-8 shadow-xl shadow-primary/5">
                            <div className="flex justify-between items-end mb-8">
                                <div>
                                    <h1 className="text-4xl font-extrabold">{car.model}</h1>
                                    <p className="text-lg text-muted-foreground">{car.brand} • {car.year}</p>
                                </div>
                                <div className="text-right">
                                    <span className="text-3xl font-bold text-primary">${car.dailyPrice}</span>
                                    <p className="text-sm text-muted-foreground">{t('cars.daily_rate')}</p>
                                </div>
                            </div>

                            <form onSubmit={handleBooking} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">{t('booking.start_date')}</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <input
                                                type="date"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                                value={startDate}
                                                onChange={(e) => setStartDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">{t('booking.end_date')}</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                            <input
                                                type="date"
                                                required
                                                className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary"
                                                value={endDate}
                                                onChange={(e) => setEndDate(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Identity Document Upload */}
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Identity Document (Passport/ID)</label>
                                    <div className="relative">
                                        <ShieldCheck className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                        <input
                                            type="file"
                                            required
                                            accept="image/*,application/pdf"
                                            className="w-full pl-10 pr-4 py-3 bg-secondary/50 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary file:text-white hover:file:bg-primary-dark cursor-pointer"
                                            onChange={(e) => setIdentityDoc(e.target.files[0])}
                                        />
                                    </div>
                                    <p className="text-[10px] text-muted-foreground mt-2 ml-1">Upload a clear photo or scan of your government-issued ID.</p>
                                </div>


                                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-muted-foreground">Rental Days</span>
                                        <span className="font-bold">
                                            {startDate && endDate ? Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) || 1 : 0} days
                                        </span>
                                    </div>
                                    <div className="flex justify-between pt-2 border-t border-primary/10">
                                        <span className="text-lg font-bold">{t('booking.total_cost')}</span>
                                        <span className="text-2xl font-black text-primary">
                                            ${startDate && endDate ? (Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) || 1) * car.dailyPrice : 0}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={bookingLoading || car.status !== 'available'}
                                    className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center ${car.status === 'available'
                                        ? 'bg-primary text-white hover:bg-primary-dark hover:shadow-primary/25'
                                        : 'bg-muted text-muted-foreground cursor-not-allowed'
                                        }`}
                                >
                                    {bookingLoading ? <Loader2 className="h-6 w-6 animate-spin mr-2" /> : null}
                                    {car.status === 'available' ? t('cars.book_this_car') : 'Currently Unavailable'}
                                </button>
                            </form>

                            <div className="mt-8 space-y-4">
                                <div className="flex items-start space-x-3 text-sm">
                                    <ShieldCheck className="h-5 w-5 text-green-500 shrink-0" />
                                    <p className="text-muted-foreground"><span className="font-bold text-foreground">Free Cancellation</span> - Up to 24 hours before pickup</p>
                                </div>
                                <div className="flex items-start space-x-3 text-sm">
                                    <Info className="h-5 w-5 text-blue-500 shrink-0" />
                                    <p className="text-muted-foreground"><span className="font-bold text-foreground">Premium Insurance</span> - Included in all daily rentals</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CarDetailsPage;
