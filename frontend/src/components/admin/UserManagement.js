'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, Shield, User as UserIcon, Loader2, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            const { data } = await axios.get(`${API_URL}/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.delete(`${API_URL}/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.filter(u => u._id !== id));
        } catch (error) {
            alert('Failed to delete');
        }
    };

    const changeRole = async (id, newRole) => {
        try {
            const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
            await axios.put(`${API_URL}/users/${id}`, { role: newRole }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(users.map(u => u._id === id ? { ...u, role: newRole } : u));
        } catch (error) {
            alert('Failed to update role');
        }
    };

    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-white rounded-3xl border border-border shadow-sm overflow-hidden">
            <div className="p-8 border-b border-border flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter">User Management</h2>
                    <p className="text-muted-foreground text-sm">Review, delete, and manage user roles across the platform.</p>
                </div>
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="pl-10 pr-4 py-2 bg-secondary/30 border border-border rounded-xl outline-none focus:ring-2 focus:ring-primary w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-secondary/20 text-xs font-black uppercase tracking-widest text-[#64748b]">
                        <tr>
                            <th className="px-8 py-5">User Profile</th>
                            <th className="px-8 py-5">Phone</th>
                            <th className="px-8 py-5">Current Role</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40">
                        {loading ? (
                            [1, 2, 3].map(n => <tr key={n}><td colSpan="4" className="px-8 py-10 animate-pulse bg-muted/5"></td></tr>)
                        ) : filteredUsers.map((u, i) => (
                            <motion.tr
                                key={u._id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: i * 0.05 }}
                                className="hover:bg-blue-50/30 transition-colors"
                            >
                                <td className="px-8 py-6">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                                            {u.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-bold text-[#0f172a]">{u.name}</p>
                                            <p className="text-xs text-muted-foreground">{u.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-sm font-medium">{u.phone || 'N/A'}</td>
                                <td className="px-8 py-6">
                                    <select
                                        value={u.role}
                                        onChange={(e) => changeRole(u._id, e.target.value)}
                                        className={`text-xs font-bold px-3 py-1 rounded-full border border-border outline-none focus:ring-2 focus:ring-primary ${u.role === 'admin' ? 'bg-red-50 text-red-600' : u.role === 'staff' ? 'bg-amber-50 text-amber-600' : 'bg-green-50 text-green-600'
                                            }`}
                                    >
                                        <option value="customer">Customer</option>
                                        <option value="staff">Staff</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button
                                        onClick={() => deleteUser(u._id)}
                                        disabled={u.role === 'admin'}
                                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors disabled:opacity-20"
                                    >
                                        <Trash2 className="h-5 w-5" />
                                    </button>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
