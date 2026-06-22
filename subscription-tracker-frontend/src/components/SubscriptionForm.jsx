import React, { useState } from 'react';
import { createSubscription } from '../services/api';
import { FaPlusCircle } from 'react-icons/fa';

const CATEGORIES = ['STREAMING', 'PRODUCTIVITY', 'CLOUD', 'EDUCATION', 'FITNESS', 'OTHER'];
const CYCLES = ['MONTHLY', 'YEARLY'];

const SubscriptionForm = ({ onAdded, currencyData }) => {
    const [formData, setFormData] = useState({
        serviceName: '',
        cost: '',
        billingCycle: 'MONTHLY',
        category: 'STREAMING',
        renewalDate: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const rate = currencyData?.rate || 1;
            const baseCost = parseFloat(formData.cost) / rate;

            await createSubscription({
                ...formData,
                cost: baseCost
            });
            setFormData({
                serviceName: '', cost: '', billingCycle: 'MONTHLY', category: 'STREAMING', renewalDate: ''
            });
            if (onAdded) onAdded();
        } catch (error) {
            console.error("Error creating subscription:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div>
                <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Service Name</label>
                <input 
                    required 
                    name="serviceName" 
                    value={formData.serviceName} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-indigo-100 dark:border-slate-600 rounded-xl dark:bg-slate-800/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition shadow-sm bg-white/50 text-sm font-medium backdrop-blur-sm"
                    placeholder="e.g. Netflix, AWS, Spotify" 
                />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Cost ({currencyData?.symbol || '₹'})</label>
                    <input 
                        required 
                        type="number" 
                        step="0.01" 
                        name="cost" 
                        value={formData.cost} 
                        onChange={handleChange} 
                        className="w-full px-4 py-2.5 border border-indigo-100 dark:border-slate-600 rounded-xl dark:bg-slate-800/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition shadow-sm bg-white/50 text-sm font-medium backdrop-blur-sm"
                        placeholder="0.00" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Billing Cycle</label>
                    <select 
                        name="billingCycle" 
                        value={formData.billingCycle} 
                        onChange={handleChange} 
                        className="w-full px-4 py-2.5 border border-indigo-100 dark:border-slate-600 rounded-xl dark:bg-slate-800/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition shadow-sm bg-white/50 text-sm font-medium backdrop-blur-sm"
                    >
                        {CYCLES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Category</label>
                <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-indigo-100 dark:border-slate-600 rounded-xl dark:bg-slate-800/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition shadow-sm bg-white/50 text-sm font-medium backdrop-blur-sm"
                >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            <div>
                <label className="block text-sm font-bold mb-1.5 text-slate-700 dark:text-slate-300">Next Renewal Date</label>
                <input 
                    required 
                    type="date" 
                    name="renewalDate" 
                    value={formData.renewalDate} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-indigo-100 dark:border-slate-600 rounded-xl dark:bg-slate-800/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition shadow-sm bg-white/50 text-sm font-medium backdrop-blur-sm"
                />
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-indigo-500/30 transform hover:-translate-y-0.5 transition-all disabled:opacity-50 flex justify-center items-center"
            >
                {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                    <>
                        <FaPlusCircle className="w-5 h-5 mr-2" /> Add Subscription
                    </>
                )}
            </button>
        </form>
    );
};

export default SubscriptionForm;
