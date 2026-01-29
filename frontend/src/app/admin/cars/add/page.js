'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Car, ArrowLeft, Loader2, Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const AddCarPage = () => {
    const { user } = useAuth();
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        brand: '',
        model: '',
        year: new Date().getFullYear(),
        plateNumber: '',
        category: 'Sedan',
        dailyPrice: '',
        hourlyPrice: '',
        description: '',
        fuelType: 'Petrol',
        transmission: 'Automatic',
    });

    const [images, setImages] = useState(['']);
    const [features, setFeatures] = useState(['']);

    React.useEffect(() => {
        if (!user || (user.role !== 'admin' && user.role !== 'staff')) {
            router.push('/');
        }
    }, [user]);

    const handleInput = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const addImageField = () => setImages([...images, '']);
    const updateImage = (index, value) => {
        const newImages = [...images];
        newImages[index] = value;
        setImages(newImages);
    };
    const removeImage = (index) => setImages(images.filter((_, i) => i !== index));

    const addFeatureField = () => setFeatures([...features, '']);
    const updateFeature = (index, value) => {
        const newFeatures = [...features];
        newFeatures[index] = value;
        setFeatures(newFeatures);
    };
    const removeFeature = (index) => setFeatures(features.filter((_, i) => i !== index));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.post(`${API_URL}/cars`, {
                ...formData,
                images: images.filter(img => img !== ''),
                features: features.filter(f => f !== ''),
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            alert('Car added successfully!');
            router.push('/admin');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add car');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-secondary/10">
            <Navbar />
            <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto">
                <button
                    onClick={() => router.back()}
                    className="flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors"
                >
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-card rounded-3xl border border-border shadow-xl p-8"
                >
                    <div className="flex items-center space-x-4 mb-8">
                        <div className="p-3 bg-primary/10 text-primary rounded-xl">
                            <Car className="h-6 w-6" />
                        </div>
                        <h1 className="text-3xl font-bold">Add New Fleet Vehicle</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Brand</label>
                                <input name="brand" required className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" placeholder="e.g., Toyota" value={formData.brand} onChange={handleInput} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Model</label>
                                <input name="model" required className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" placeholder="e.g., Camry" value={formData.model} onChange={handleInput} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Year</label>
                                <input name="year" type="number" required className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" value={formData.year} onChange={handleInput} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Plate Number</label>
                                <input name="plateNumber" required className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" placeholder="ABC-123" value={formData.plateNumber} onChange={handleInput} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Category</label>
                                <select name="category" className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" value={formData.category} onChange={handleInput}>
                                    <option value="Sedan">Sedan</option>
                                    <option value="SUV">SUV</option>
                                    <option value="Truck">Truck</option>
                                    <option value="Luxury">Luxury</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Fuel Type</label>
                                <select name="fuelType" className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary" value={formData.fuelType} onChange={handleInput}>
                                    <option value="Petrol">Petrol</option>
                                    <option value="Diesel">Diesel</option>
                                    <option value="Hybrid">Hybrid</option>
                                    <option value="Electric">Electric</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-primary/5 rounded-2xl border border-primary/10">
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-primary">Daily Price ($)</label>
                                <input name="dailyPrice" type="number" required className="w-full px-4 py-3 bg-white border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary font-bold" value={formData.dailyPrice} onChange={handleInput} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-primary">Hourly Price ($)</label>
                                <input name="hourlyPrice" type="number" required className="w-full px-4 py-3 bg-white border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary font-bold" value={formData.hourlyPrice} onChange={handleInput} />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="block text-sm font-bold uppercase tracking-tight text-muted-foreground">Vehicle Images (URLs)</label>
                                <button type="button" onClick={addImageField} className="text-primary text-xs font-bold flex items-center hover:underline"><Plus className="h-3 w-3 mr-1" /> Add Image</button>
                            </div>
                            <div className="space-y-3">
                                {images.map((img, i) => (
                                    <div key={i} className="flex space-x-2">
                                        <input className="flex-1 px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary text-sm" placeholder="https://..." value={img} onChange={(e) => updateImage(i, e.target.value)} />
                                        {images.length > 1 && <button type="button" onClick={() => removeImage(i)} className="p-3 text-rose-500 bg-rose-50 rounded-xl hover:bg-rose-100 transition-colors"><Trash2 className="h-4 w-4" /></button>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-4">
                                <label className="block text-sm font-bold uppercase tracking-tight text-muted-foreground">Features / Specs</label>
                                <button type="button" onClick={addFeatureField} className="text-primary text-xs font-bold flex items-center hover:underline"><Plus className="h-3 w-3 mr-1" /> Add Feature</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {features.map((feat, i) => (
                                    <div key={i} className="flex space-x-2">
                                        <input className="flex-1 px-4 py-2 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary text-sm" placeholder="e.g. Sunroof" value={feat} onChange={(e) => updateFeature(i, e.target.value)} />
                                        {features.length > 1 && <button type="button" onClick={() => removeFeature(i)} className="p-2 text-rose-500 bg-rose-50 rounded-xl hover:bg-rose-100"><Trash2 className="h-4 w-4" /></button>}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2 uppercase tracking-tight text-muted-foreground">Description</label>
                            <textarea name="description" rows="4" className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary resize-none" placeholder="Provide a detailed description of the vehicle condition and accessories..." value={formData.description} onChange={handleInput}></textarea>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-primary text-white rounded-2xl font-bold text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-[0.98] transition-all flex items-center justify-center"
                            >
                                {loading ? <Loader2 className="h-6 w-6 animate-spin mr-2" /> : <Plus className="h-6 w-6 mr-2" />}
                                Add Vehicle to Fleet
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default AddCarPage;
