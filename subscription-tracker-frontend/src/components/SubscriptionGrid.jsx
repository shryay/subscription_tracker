import React from 'react';
import { format } from 'date-fns';
import { FaExclamationTriangle, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

const RiskBadge = ({ risk }) => {
    const styles = {
        CRITICAL: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-200 dark:border-red-800",
        WARNING: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-800",
        SAFE: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800"
    };
    
    const labels = {
        CRITICAL: <><FaExclamationTriangle className="inline w-3 h-3 mr-1 mb-0.5" /> Critical</>,
        WARNING: <><FaExclamationCircle className="inline w-3 h-3 mr-1 mb-0.5" /> Warning</>,
        SAFE: <><FaCheckCircle className="inline w-3 h-3 mr-1 mb-0.5" /> Safe</>
    };

    return (
        <span className={`px-2.5 py-1 text-[11px] font-bold rounded-full border shadow-sm tracking-wide uppercase ${styles[risk] || styles.SAFE}`}>
            {labels[risk] || labels.SAFE}
        </span>
    );
};

const SubscriptionGrid = ({ subscriptions, onToggle }) => {
    if (!subscriptions || subscriptions.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
                <p className="text-gray-500 dark:text-gray-400 font-medium">No subscriptions found.</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Add your first subscription to see it here.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
            <table className="w-full min-w-[800px] text-left border-collapse bg-white dark:bg-gray-800">
                <thead>
                    <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400">
                        <th className="p-4">Service</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Cost / Cycle</th>
                        <th className="p-4">Renewal Date</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-right">Active (Toggle)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {subscriptions.map(sub => {
                        const isPaused = sub.status === 'PAUSED';
                        return (
                            <tr key={sub.id} className={`transition-all duration-200 hover:bg-blue-50/50 dark:hover:bg-gray-700/50 ${isPaused ? 'opacity-50 grayscale bg-gray-50 dark:bg-gray-800/80' : 'bg-white dark:bg-gray-800'}`}>
                                <td className="p-4 font-semibold text-gray-900 dark:text-white">
                                    <div className="flex items-center space-x-3">
                                        <span>{sub.serviceName}</span>
                                        {sub.renewingSoon && !isPaused && (
                                            <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-amber-500 text-white rounded shadow-sm animate-pulse">Renewing Soon</span>
                                        )}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-md">
                                        {sub.category}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="font-bold text-gray-900 dark:text-white">₹{sub.cost.toFixed(2)}</div>
                                    <div className="text-[11px] text-gray-500 uppercase tracking-wide font-medium mt-0.5">{sub.billingCycle}</div>
                                </td>
                                <td className="p-4">
                                    <div className="font-medium text-gray-700 dark:text-gray-300">{format(new Date(sub.renewalDate), 'MMM dd, yyyy')}</div>
                                    {!isPaused && <div className="mt-1.5"><RiskBadge risk={sub.renewalRisk} /></div>}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`px-3 py-1 text-xs font-bold rounded-full shadow-sm ${isPaused ? 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800'}`}>
                                        {sub.status}
                                    </span>
                                </td>
                                <td className="p-4 text-right">
                                    <label className="relative inline-flex items-center cursor-pointer justify-end">
                                        <input 
                                            type="checkbox" 
                                            className="sr-only peer" 
                                            checked={!isPaused}
                                            onChange={() => onToggle(sub.id)}
                                        />
                                        <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm dark:border-gray-600 peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-teal-400"></div>
                                    </label>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default SubscriptionGrid;
