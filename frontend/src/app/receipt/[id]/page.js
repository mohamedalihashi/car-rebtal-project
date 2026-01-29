'use client';

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { Loader2, Printer } from 'lucide-react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const ReceiptPage = () => {
    const { id } = useParams();
    const [booking, setBooking] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBooking = async () => {
            try {
                // We use a specific public or protected endpoint. 
                // For simplicity, assuming the user viewing this is logged in (admin or the customer).
                // Or we can fetch details if it's their booking.
                // Since this is opened in a new tab, we rely on the token in localStorage if needed,
                // BUT better to rely on server session or just fetch if we have a robust AUTH.
                // Debugging: let's try to fetch with local storage token.
                const token = typeof window !== 'undefined' ?
                    (JSON.parse(localStorage.getItem('user'))?.token) : null;

                const { data } = await axios.get(`${API_URL}/bookings/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setBooking(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchBooking();
    }, [id]);

    if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>;
    if (!booking) return <div className="h-screen flex items-center justify-center font-bold text-red-500">Receipt not found</div>;

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-white min-h-screen p-8 flex flex-col items-center">
            {/* Print Hiding Controls */}
            <div className="w-full max-w-2xl mb-8 flex justify-end print:hidden">
                <button
                    onClick={handlePrint}
                    className="flex items-center bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary-dark transition-colors"
                >
                    <Printer className="mr-2 h-5 w-5" />
                    Print Receipt
                </button>
            </div>

            {/* Receipt Container */}
            <div className="w-full max-w-2xl border border-border p-12 shadow-sm rounded-3xl bg-white print:border-none print:shadow-none print:p-0">
                {/* Header */}
                <div className="flex justify-between items-start mb-12 border-b border-border pb-8">
                    <div>
                        <h1 className="text-3xl font-black uppercase tracking-tighter text-primary">Husni Rental Car</h1>
                        <p className="text-sm text-muted-foreground mt-1">Premium Car Services</p>
                    </div>
                    <div className="text-right">
                        <h2 className="text-xl font-bold text-[#0f172a]">INVOICE / RECEIPT</h2>
                        <p className="text-sm text-muted-foreground mt-1">#{booking._id.slice(-8).toUpperCase()}</p>
                        <p className="text-sm text-muted-foreground">{new Date().toLocaleDateString()}</p>
                    </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-12 mb-12">
                    <div>
                        <h3 className="text-xs font-black uppercase text-muted-foreground tracking-widest mb-4">Billed To</h3>
                        <p className="font-bold text-lg text-[#0f172a]">{booking.user.name}</p>
                        <p className="text-sm text-muted-foreground">{booking.user.email}</p>
                    </div>
                    <div>
                        <h3 className="text-xs font-black uppercase text-muted-foreground tracking-widest mb-4">Rental Details</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Pick-up:</span>
                                <span className="font-bold">{new Date(booking.startDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Return:</span>
                                <span className="font-bold">{new Date(booking.endDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Rental Type:</span>
                                <span className="capitalize font-bold">{booking.rentalType}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Table */}
                <div className="mb-12">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b-2 border-primary/10">
                                <th className="py-4 text-xs font-black uppercase tracking-widest text-muted-foreground">Vehicle</th>
                                <th className="py-4 text-right text-xs font-black uppercase tracking-widest text-muted-foreground">Rate</th>
                                <th className="py-4 text-right text-xs font-black uppercase tracking-widest text-muted-foreground">Duration</th>
                                <th className="py-4 text-right text-xs font-black uppercase tracking-widest text-muted-foreground">Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-border/50">
                                <td className="py-6">
                                    <p className="font-bold text-[#0f172a]">{booking.car.brand} {booking.car.model}</p>
                                    <p className="text-xs text-muted-foreground">{booking.car.year} • {booking.car.plateNumber}</p>
                                </td>
                                <td className="py-6 text-right font-medium">${booking.car.dailyPrice}/day</td>
                                <td className="py-6 text-right font-medium">
                                    {Math.ceil((new Date(booking.endDate) - new Date(booking.startDate)) / (1000 * 60 * 60 * 24))} days
                                </td>
                                <td className="py-6 text-right font-bold text-[#0f172a]">${booking.totalCost}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Total */}
                <div className="flex justify-end mb-12">
                    <div className="w-1/2 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Subtotal</span>
                            <span className="font-bold">${booking.totalCost}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Tax (0%)</span>
                            <span className="font-bold">$0.00</span>
                        </div>
                        <div className="flex justify-between text-xl font-black text-primary pt-4 border-t border-border">
                            <span>Total</span>
                            <span>${booking.totalCost}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="text-center pt-8 border-t border-border text-sm text-muted-foreground">
                    <p className="font-bold text-[#0f172a] mb-2">Thank you for successful business</p>
                    <p>Contact us: support@carrental.com | +252 61 7480521</p>
                </div>
            </div>
        </div>
    );
};

export default ReceiptPage;
