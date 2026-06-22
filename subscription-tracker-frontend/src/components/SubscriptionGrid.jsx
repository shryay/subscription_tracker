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

const SubscriptionGrid = ({ subscriptions, onToggle, currencyData }) => {
    if (!subscriptions || subscriptions.length === 0) {
        return (
            <div className="text-center py-12 bg-white/40 dark:bg-slate-800/40 backdrop-blur-md rounded-xl border border-dashed border-indigo-200 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400 font-bold">No subscriptions found.</p>
                <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">Add your first subscription to see it here.</p>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto rounded-xl border border-white/20 dark:border-slate-700/50 shadow-sm backdrop-blur-md">
            <table className="w-full min-w-[800px] text-left border-collapse bg-white/50 dark:bg-slate-800/50">
                <thead>
                    <tr className="bg-indigo-50/50 dark:bg-slate-900/50 border-b border-indigo-100/50 dark:border-slate-700/50 text-xs uppercase tracking-widest font-extrabold text-slate-500 dark:text-slate-400">
                        <th className="p-4">Service</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Cost / Cycle</th>
                        <th className="p-4">Renewal Date</th>
                        <th className="p-4 text-center">Status</th>
                        <th className="p-4 text-right">Active (Toggle)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-indigo-50 dark:divide-slate-700/50">
                    {subscriptions.map(sub => {
                        const isPaused = sub.status === 'PAUSED';
                        return (
                            <tr key={sub.id} className={`transition-all duration-300 hover:bg-white/80 dark:hover:bg-slate-700/80 ${isPaused ? 'opacity-50 grayscale bg-white/30 dark:bg-slate-800/30' : 'bg-transparent'}`}>
                                <td className="p-4 font-bold text-slate-800 dark:text-slate-100">
                                    <div className="flex items-center space-x-3">
                                        <span>{sub.serviceName}</span>
                                        {sub.renewingSoon && !isPaused && (
                                            <span className="px-2 py-0.5 text-[10px] uppercase font-bold bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded shadow-sm animate-pulse">Renewing Soon</span>
                                        )}
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className="px-2.5 py-1 text-xs font-bold bg-indigo-100/50 dark:bg-slate-700 text-indigo-700 dark:text-indigo-300 rounded-lg border border-indigo-200/50 dark:border-slate-600">
                                        {sub.category}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="font-extrabold text-slate-800 dark:text-slate-100">{currencyData?.symbol || '₹'}{(sub.cost * (currencyData?.rate || 1)).toFixed(2)}</div>
                                    <div className="text-[11px] text-slate-500 uppercase tracking-widest font-bold mt-0.5">{sub.billingCycle}</div>
                                </td>
                                <td className="p-4">
                                    <div className="font-semibold text-slate-700 dark:text-slate-300">{format(new Date(sub.renewalDate), 'MMM dd, yyyy')}</div>
                                    {!isPaused && <div className="mt-1.5"><RiskBadge risk={sub.renewalRisk} /></div>}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`px-3 py-1 text-xs font-extrabold rounded-xl shadow-sm tracking-wide ${isPaused ? 'bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-400' : 'bg-gradient-to-r from-blue-100 to-indigo-100 text-indigo-700 dark:from-indigo-900/50 dark:to-blue-900/50 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800'}`}>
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
                                        <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all after:shadow-sm dark:border-slate-600 peer-checked:bg-gradient-to-r peer-checked:from-violet-500 peer-checked:to-indigo-500"></div>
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
