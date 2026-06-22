import React, { useState } from 'react';
import { createSubscription } from '../services/api';
import { FaPlusCircle } from 'react-icons/fa';

const CATEGORIES = ['STREAMING', 'PRODUCTIVITY', 'CLOUD', 'EDUCATION', 'FITNESS', 'OTHER'];
const CYCLES = ['MONTHLY', 'YEARLY'];

const SubscriptionForm = ({ onAdded }) => {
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
            await createSubscription({
                ...formData,
                cost: parseFloat(formData.cost)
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
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">Service Name</label>
                <input 
                    required 
                    name="serviceName" 
                    value={formData.serviceName} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm bg-gray-50 dark:bg-gray-800 text-sm"
                    placeholder="e.g. Netflix, AWS, Spotify" 
                />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">Cost (₹)</label>
                    <input 
                        required 
                        type="number" 
                        step="0.01" 
                        name="cost" 
                        value={formData.cost} 
                        onChange={handleChange} 
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm bg-gray-50 dark:bg-gray-800 text-sm"
                        placeholder="0.00" 
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">Billing Cycle</label>
                    <select 
                        name="billingCycle" 
                        value={formData.billingCycle} 
                        onChange={handleChange} 
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm bg-gray-50 dark:bg-gray-800 text-sm"
                    >
                        {CYCLES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">Category</label>
                <select 
                    name="category" 
                    value={formData.category} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm bg-gray-50 dark:bg-gray-800 text-sm"
                >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
            </div>

            <div>
                <label className="block text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">Next Renewal Date</label>
                <input 
                    required 
                    type="date" 
                    name="renewalDate" 
                    value={formData.renewalDate} 
                    onChange={handleChange} 
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm bg-gray-50 dark:bg-gray-800 text-sm"
                />
            </div>

            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 flex justify-center items-center"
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
